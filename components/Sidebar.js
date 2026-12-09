import Link from "next/link";
const items = ["Home", "Live", "Subscriptions", "History", "Playlists", "Watch later", "Liked videos"];
export default function Sidebar() {
  return (
    <aside className="sidebar">
      {items.map((t, i) => (
        <Link key={t} href="/" className={i === 0 ? "side active" : "side"}>{t}</Link>
      ))}
    </aside>
  );
}
