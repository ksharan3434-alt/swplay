import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { syncVideo } from "@/lib/bunny";
import VideoCard from "@/components/VideoCard";
import SubscribeButton from "@/components/SubscribeButton";
import Link from "next/link";

export async function generateMetadata({ params }) {
  const { handle } = await params;
  return { title: `@${handle} | Science World Play` };
}

export default async function Channel({ params }) {
  const { handle } = await params;
  const session = await auth();
  const me = session?.user?.id;
  const ch = await db.user.findUnique({
    where: { handle },
    select: { id: true, name: true, handle: true, bio: true, _count: { select: { subscribers: true, videos: true } } }
  });
  if (!ch) notFound();
  const own = me === ch.id;
  let videos = await db.video.findMany({
    where: { authorId: ch.id, ...(own ? {} : { status: "READY" }) },
    orderBy: { createdAt: "desc" }, take: 48, include: { author: { select: { name: true, handle: true } } }
  });
  if (own) videos = await Promise.all(videos.map(syncVideo));
  const subscribed = me && !own ? !!(await db.subscription.findUnique({ where: { subscriberId_channelId: { subscriberId: me, channelId: ch.id } } })) : false;
  return (
    <>
      <div className="banner" />
      <div className="chead2">
        <div className="avatar xl">{ch.name[0]}</div>
        <div className="cinfo">
          <h1>{ch.name}</h1>
          <p className="muted">@{ch.handle} • {ch._count.subscribers} subscribers • {ch._count.videos} videos</p>
          {ch.bio && <p className="muted">{ch.bio}</p>}
          {own ? <Link href="/upload" className="pill dark">Upload video</Link>
               : <SubscribeButton channelId={ch.id} subscribed={subscribed} loggedIn={!!me} path={`/channel/${ch.handle}`} />}
        </div>
      </div>
      <hr />
      {videos.length === 0 ? <div className="empty"><p>Is channel par abhi koi video nahi.</p></div>
        : <div className="grid">{videos.map((v) => <VideoCard key={v.id} video={v} />)}</div>}
    </>
  );
}
