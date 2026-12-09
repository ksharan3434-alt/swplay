import Link from "next/link";

const Icon = ({ d }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);

export default function Header() {
  return (
    <header className="header">
      <Link href="/" className="logo">
        <span className="logo-mark">SW</span>
        <span>Science World <b>Play</b></span>
      </Link>
      <form action="/search" className="search" role="search">
        <input name="q" placeholder="Search" aria-label="Search" />
        <button aria-label="Search"><Icon d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5" /></button>
      </form>
      <div className="actions">
        <button aria-label="Upload"><Icon d="M12 16V4M6 10l6-6 6 6M4 20h16" /></button>
        <button aria-label="Notifications"><Icon d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" /></button>
        <div className="avatar">R</div>
      </div>
    </header>
  );
}
