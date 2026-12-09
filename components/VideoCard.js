import Link from "next/link";

export default function VideoCard({ video: v }) {
  return (
    <Link href={`/watch/${v.id}`} className="card">
      <div className="thumb" style={{ "--h": v.hue }}>
        <span className="dur">{v.duration}</span>
      </div>
      <div className="meta">
        <div className="avatar">{v.channel[0]}</div>
        <div>
          <h3>{v.title}</h3>
          <p>{v.channel}</p>
          <p>{v.views} • {v.ago}</p>
        </div>
      </div>
    </Link>
  );
}
