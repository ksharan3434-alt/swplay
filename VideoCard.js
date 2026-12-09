import Link from "next/link";
import Icon from "@/lib/icons";
import { thumbUrl } from "@/lib/bunny";
import { timeAgo, views, duration } from "@/lib/format";

export default function VideoCard({ video: v }) {
  const ready = v.status === "READY";
  return (
    <div className="card">
      <Link href={`/watch/${v.id}`}>
        <div className="thumb">
          {ready && <img src={thumbUrl(v.guid)} alt="" loading="lazy" decoding="async" width="640" height="360" />}
          {ready ? <span className="dur">{duration(v.duration)}</span> : <span className="dur live">{v.status === "FAILED" ? "Failed" : "Processing"}</span>}
        </div>
      </Link>
      <div className="meta">
        <Link href={`/channel/${v.author.handle}`} className="avatar">{v.author.name[0]}</Link>
        <div className="mt">
          <Link href={`/watch/${v.id}`}><h3>{v.title}</h3></Link>
          <p><Link href={`/channel/${v.author.handle}`}>{v.author.name}</Link></p>
          <p>{views(v.views)} • {timeAgo(v.createdAt)}</p>
        </div>
        <button className="ibtn sm" aria-label="More"><Icon n="more" s={20} /></button>
      </div>
    </div>
  );
}
