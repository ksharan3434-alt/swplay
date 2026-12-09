// Apne simple line icons (YouTube ke icons copy nahi kiye).
const P = {
  menu: "M3 6h18M3 12h18M3 18h18", home: "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",
  clips: "M4 4h16v16H4zM10 8l6 4-6 4z", subs: "M4 5h16M6 9h12M3 13h18v8H3z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6",
  history: "M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2", list: "M3 6h18M3 12h18M3 18h10",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  like: "M2 11h5v11H2zM7 11l4-8c2 0 3 1 3 3v4h6l-2 9a2 2 0 0 1-2 2H7",
  download: "M12 3v13M6 11l6 6 6-6M4 21h16", down: "M6 9l6 6 6-6", right: "M9 6l6 6-6 6",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5",
  mic: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3",
  plus: "M12 5v14M5 12h14", bell: "M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0",
  share: "M4 12v8h16v-8M12 16V3M7 8l5-5 5 5", more: "M12 5v.01M12 12v.01M12 19v.01",
  live: "M5 12a7 7 0 0 1 14 0M8.5 12a3.5 3.5 0 0 1 7 0M12 12v.01",
  book: "M4 4h12a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z", flag: "M5 21V4M5 4h13l-2 4 2 4H5",
  test: "M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9",
  notes: "M6 2h9l5 5v15H6zM14 2v6h6", help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17v.01",
  sort: "M3 6h18M3 12h12M3 18h6", chat: "M4 4h16v12H8l-4 4z", pin: "M12 17v5M8 3h8l-1 7 3 3H6l3-3z"
};
export default function Icon({ n, s = 22, className }) {
  return (
    <svg className={className} width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[n]} /></svg>
  );
}
