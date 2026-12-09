"use client";
import { useEffect, useRef } from "react";

// .m3u8 ho to hls.js (sirf tab load hota hai), warna normal mp4.
export default function Player({ src, poster }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !src.endsWith(".m3u8") || el.canPlayType("application/vnd.apple.mpegurl")) return;
    let hls;
    import("hls.js").then(({ default: Hls }) => {
      if (!Hls.isSupported()) return;
      hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(el);
    });
    return () => hls && hls.destroy();
  }, [src]);
  const direct = !src.endsWith(".m3u8") || undefined;
  return <video ref={ref} className="player" controls playsInline preload="metadata" poster={poster} src={direct && src} />;
}
