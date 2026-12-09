"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Icon from "@/lib/icons";
import { toggleLike } from "@/lib/actions";

export default function WatchActions({ videoId, likes, mine, loggedIn }) {
  const [v, setV] = useState(mine);
  const [n, setN] = useState(likes);
  const [, start] = useTransition();
  const router = useRouter();
  const react = (val) => {
    if (!loggedIn) return router.push("/login");
    const next = v === val ? 0 : val;
    setN(n - (v === 1 ? 1 : 0) + (next === 1 ? 1 : 0));
    setV(next);
    start(() => toggleLike(videoId, val));
  };
  return (
    <div className="wa">
      <div className="pill grey grp">
        <button onClick={() => react(1)} aria-pressed={v === 1} className={v === 1 ? "on" : ""}><Icon n="like" s={20} /> {n}</button>
        <span className="sep" />
        <button onClick={() => react(-1)} aria-pressed={v === -1} className={v === -1 ? "on" : ""} aria-label="Dislike"><Icon n="like" s={20} className="flip" /></button>
      </div>
      <button className="pill grey" onClick={() => navigator.clipboard?.writeText(location.href)}><Icon n="share" s={20} /> Share</button>
    </div>
  );
}
