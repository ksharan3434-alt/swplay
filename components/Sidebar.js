import Link from "next/link";
import Icon from "@/lib/icons";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { moreFrom } from "@/lib/static";

const Item = ({ n, t, href = "/", active }) => (
  <Link href={href} className={active ? "side active" : "side"}><Icon n={n} /><span>{t}</span></Link>
);
const Head = ({ t }) => <h4 className="sh">{t}<Icon n="right" s={16} /></h4>;

export default async function Sidebar() {
  const session = await auth();
  const u = session?.user;
  const subs = u ? await db.subscription.findMany({
    where: { subscriberId: u.id }, take: 8, orderBy: { createdAt: "desc" },
    select: { channel: { select: { name: true, handle: true } } }
  }) : [];
  return (
    <aside className="sidebar">
      <Item n="home" t="Home" active />
      <Item n="live" t="Live" />
      <div className="sec">
        {u && (<>
          <hr /><Head t="Subscriptions" />
          {subs.length === 0 && <p className="flinks">Abhi koi subscription nahi.</p>}
          {subs.map(({ channel: c }) => (
            <Link key={c.handle} href={`/channel/${c.handle}`} className="side"><i className="sav">{c.name[0]}</i><span>{c.name}</span></Link>
          ))}
        </>)}
        <hr /><Head t="You" />
        <Item n="user" t="Your channel" href={u ? `/channel/${u.handle}` : "/login"} />
        <Item n="history" t="History" /><Item n="list" t="Playlists" />
        <Item n="clock" t="Watch later" /><Item n="like" t="Liked videos" />
        <Item n="download" t="Upload video" href="/upload" />
        <hr /><h4 className="sh">More from Science World</h4>
        {moreFrom.map(([t, n]) => <Item key={t} n={n} t={t} />)}
        <hr /><Item n="flag" t="Report history" />
        <hr />
        <p className="flinks">About Contact us Creators Terms Privacy Policy &amp; Safety</p>
        <p className="flinks small">© 2026 Science World. Powered by RK Physics</p>
      </div>
    </aside>
  );
}
