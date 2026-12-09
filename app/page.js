import { categories, videos } from "../lib/videos";
import VideoCard from "../components/VideoCard";

export default function Home() {
  return (
    <>
      <div className="chips">
        {categories.map((c, i) => (
          <button key={c} className={i === 0 ? "chip active" : "chip"}>{c}</button>
        ))}
      </div>
      <div className="grid">
        {videos.map((v) => <VideoCard key={v.id} video={v} />)}
      </div>
    </>
  );
}
