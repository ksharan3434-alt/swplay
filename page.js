import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { hlsUrl, thumbUrl, syncVideo } from "@/lib/bunny";
import { addComment } from "@/lib/actions";
import { timeAgo, views, duration } from "@/lib/format";
import Player from "@/components/Player";
import WatchActions from "@/components/WatchActions";
import SubscribeButton from "@/components/SubscribeButton";
import Icon from "@/lib/icons";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const v = await db.video.findUnique({ where: { id }, select: { title: true } });
  return { title: v ? `${v.title} | Science World Play` : "Science World Play" };
}

const authorSel = { select: { id: true, name: true, handle: true } };

export default async function Watch({ params }) {
  const { id } = await params;
  const me = (await auth())?.user?.id;
  let v = await db.video.findUnique({ where: { id }, include: { author: authorSel } });
  if (!v) notFound();
  v = await syncVideo(v);
  const ready = v.status === "READY";
  if (ready) db.video.update({ where: { id }, data: { views: { increment: 1 } } }).catch(() => {});

  const [likes, mine, subs, subscribed, commentCount, comments, rel] = await Promise.all([
    db.reaction.count({ where: { videoId: id, value: 1 } }),
    me ? db.reaction.findUnique({ where: { userId_videoId: { userId: me, videoId: id } } }) : null,
    db.subscription.count({ where: { channelId: v.author.id } }),
    me ? db.subscription.findUnique({ where: { subscriberId_channelId: { subscriberId: me, channelId: v.author.id } } }) : null,
    db.comment.count({ where: { videoId: id } }),
    db.comment.findMany({
      where: { videoId: id, parentId: null }, orderBy: [{ pinned: "desc" }, { createdAt: "desc" }], take: 50,
      include: { author: authorSel, replies: { orderBy: { createdAt: "asc" }, include: { author: authorSel } } }
    }),
    db.video.findMany({
      where: { status: "READY", id: { not: id } }, orderBy: { createdAt: "desc" }, take: 12,
      include: { author: { select: { name: true } } }
    })
  ]);
  const own = me === v.author.id;
  const path = `/watch/${id}`;

  return (
    <div className="watch">
      <section className="wl">
        {ready ? <Player src={hlsUrl(v.guid)} poster={thumbUrl(v.guid, 720)} />
          : <div className="player pending"><p>{v.status === "FAILED" ? "Is video ki processing fail ho gayi." : "Video process ho rahi hai. Thodi der baad page refresh karo."}</p></div>}
        <h1 className="wtitle">{v.title}</h1>
        <div className="wrow">
          <div className="chan">
            <Link href={`/channel/${v.author.handle}`} className="avatar">{v.author.name[0]}</Link>
            <div><b><Link href={`/channel/${v.author.handle}`}>{v.author.name}</Link></b><p className="muted">{subs} subscribers</p></div>
            {!own && <SubscribeButton channelId={v.author.id} subscribed={!!subscribed} loggedIn={!!me} path={path} />}
          </div>
          <WatchActions videoId={id} likes={likes} mine={mine?.value || 0} loggedIn={!!me} />
        </div>
        <details className="desc">
          <summary><b>{views(v.views)} • {timeAgo(v.createdAt)}</b> <span className="tag">#{v.category.replace(/\s/g, "")}</span>
            <p className="clamp2">{v.description || "Koi description nahi."}</p>{v.description && <span className="more">...more</span>}</summary>
          <p>{v.description}</p>
        </details>
        <div className="chead"><h2 className="ctitle">{commentCount} Comments</h2></div>
        <form className="cform" action={addComment}>
          <div className="avatar">{me ? "•" : "?"}</div>
          <input type="hidden" name="videoId" value={id} />
          <input name="text" placeholder={me ? "Add a comment..." : "Comment karne ke liye sign in karo"} aria-label="Add a comment" maxLength={1000} required />
          <button className="pill dark">Comment</button>
        </form>
        {comments.map((c) => (
          <div key={c.id} className="cmt">
            <div className="avatar">{c.author.name[0]}</div>
            <div className="cb">
              {c.pinned && <p className="muted"><Icon n="pin" s={14} /> Pinned</p>}
              <p><b className={c.author.id === v.author.id ? "own" : ""}>@{c.author.handle}</b> <span className="muted">{timeAgo(c.createdAt)}</span></p>
              <p className="ctext">{c.text}</p>
              <details className="rep"><summary>Reply</summary>
                <form className="cform" action={addComment}>
                  <input type="hidden" name="videoId" value={id} /><input type="hidden" name="parentId" value={c.id} />
                  <input name="text" placeholder="Add a reply..." maxLength={1000} required /><button className="pill grey sm">Reply</button>
                </form>
              </details>
              {c.replies.length > 0 && (
                <details className="rep"><summary>{c.replies.length} replies</summary>
                  {c.replies.map((r) => <p key={r.id} className="ctext"><b>@{r.author.handle}</b> {r.text}</p>)}</details>
              )}
            </div>
          </div>
        ))}
      </section>
      <aside className="rel">
        {rel.map((r) => (
          <Link key={r.id} href={`/watch/${r.id}`} className="rcard">
            <div className="thumb"><img src={thumbUrl(r.guid, 240)} alt="" loading="lazy" decoding="async" width="320" height="180" /><span className="dur">{duration(r.duration)}</span></div>
            <div><h3>{r.title}</h3><p>{r.author.name}</p><p>{views(r.views)} • {timeAgo(r.createdAt)}</p></div>
          </Link>
        ))}
      </aside>
    </div>
  );
}
