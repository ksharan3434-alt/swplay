import Link from "next/link";
import { db } from "@/lib/db";
import { thumbUrl } from "@/lib/bunny";
import { timeAgo, views, duration } from "@/lib/format";

export async function generateMetadata({ searchParams }) {
  const { q } = await searchParams;
  return { title: q ? `${q} | Science World Play` : "Search | Science World Play" };
}

export default async function Search({ searchParams }) {
  const q = String((await searchParams).q || "").trim().slice(0, 80);
  if (!q) return <div className="empty"><h2>Kuch search karo</h2></div>;
  const has = (f) => ({ [f]: { contains: q, mode: "insensitive" } });
  const [videos, channels] = await Promise.all([
    db.video.findMany({
      where: { status: "READY", OR: [has("title"), has("description"), has("category"), { author: has("name") }] },
      orderBy: [{ views: "desc" }, { createdAt: "desc" }], take: 30,
      include: { author: { select: { name: true, handle: true } } }
    }),
    db.user.findMany({
      where: { OR: [has("name"), has("handle")] }, take: 3,
      select: { name: true, handle: true, _count: { select: { subscribers: true } } }
    })
  ]);
  if (!videos.length && !channels.length) return <div className="empty"><h2>"{q}" ke liye kuch nahi mila</h2><p>Dusre shabd try karo.</p></div>;
  return (
    <div className="results">
      {channels.map((c) => (
        <Link key={c.handle} href={`/channel/${c.handle}`} className="srow chrow">
          <div className="avatar big">{c.name[0]}</div>
          <div><h3>{c.name}</h3><p className="muted">@{c.handle} • {c._count.subscribers} subscribers</p></div>
        </Link>
      ))}
      {videos.map((v) => (
        <Link key={v.id} href={`/watch/${v.id}`} className="srow">
          <div className="thumb"><img src={thumbUrl(v.guid)} alt="" loading="lazy" decoding="async" width="640" height="360" /><span className="dur">{duration(v.duration)}</span></div>
          <div className="mt">
            <h3>{v.title}</h3>
            <p className="muted">{views(v.views)} • {timeAgo(v.createdAt)}</p>
            <p className="muted">{v.author.name}</p>
            <p className="muted clamp">{v.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
