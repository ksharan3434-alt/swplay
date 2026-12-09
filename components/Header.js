import Link from "next/link";
import Icon from "@/lib/icons";
import { auth } from "@/auth";
import { logout } from "@/lib/actions";
import ToggleSidebar from "./ToggleSidebar";

export default async function Header() {
  const session = await auth();
  const u = session?.user;
  return (
    <header className="header">
      <div className="hl">
        <ToggleSidebar />
        <Link href="/" className="logo">
          <svg width="30" height="22" viewBox="0 0 30 22" aria-hidden="true"><rect width="30" height="22" rx="6" fill="var(--accent)" /><path d="M12 6l8 5-8 5z" fill="#fff" /></svg>
          <span>Science World <b>Play</b></span>
        </Link>
      </div>
      <div className="hc">
        <form action="/search" className="search" role="search">
          <input name="q" placeholder="Search" aria-label="Search" />
          <button aria-label="Search"><Icon n="search" /></button>
        </form>
        <button className="ibtn grey" aria-label="Voice search"><Icon n="mic" /></button>
      </div>
      <div className="hr">
        <Link href="/upload" className="pill grey create"><Icon n="plus" /><span>Create</span></Link>
        {u ? (
          <>
            <Link href={`/channel/${u.handle}`} className="avatar" title={u.name}>{u.name?.[0]?.toUpperCase()}</Link>
            <form action={logout}><button className="pill grey">Sign out</button></form>
          </>
        ) : (
          <Link href="/login" className="pill dark">Sign in</Link>
        )}
      </div>
    </header>
  );
}
