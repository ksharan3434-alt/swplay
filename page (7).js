import Link from "next/link";
import { db } from "@/lib/db";
import { categories } from "@/lib/static";
import VideoCard from "@/components/VideoCard";

export default async function Home({ searchParams }) {
  const { c } = await searchParams;
  const cat = categories.includes(c) && c !== "All" ? c : null;
  const videos = await db.video.findMany({
    where: { status: "READY", ...(cat ? { category: cat } : {}) },
    orderBy: { createdAt: "desc" }, take: 24,
    include: { author: { select: { name: true, handle: true } } }
  });
  return (
    <>
      <div className="chips">
        {categories.map((x) => (
          <Link key={x} href={x === "All" ? "/" : `/?c=${encodeURIComponent(x)}`} className={(cat || "All") === x ? "chip active" : "chip"}>{x}</Link>
        ))}
      </div>
      {videos.length === 0 ? (
        <div className="empty"><h2>Abhi koi video nahi</h2><p>Pehli video upload karke shuru karo.</p><Link href="/upload" className="pill dark">Upload video</Link></div>
      ) : (
        <div className="grid">{videos.map((v) => <VideoCard key={v.id} video={v} />)}</div>
      )}
    </>
  );
}
