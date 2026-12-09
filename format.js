export function timeAgo(d) {
  const s = Math.max(1, (Date.now() - new Date(d).getTime()) / 1000);
  const u = [[31536000, "y"], [2592000, "mo"], [604800, "w"], [86400, "d"], [3600, "h"], [60, "m"]];
  for (const [n, l] of u) if (s >= n) return `${Math.floor(s / n)}${l} ago`;
  return "just now";
}
export function views(n) {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1).replace(".0", "")}M views`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1).replace(".0", "")}K views`;
  return `${n} views`;
}
export function duration(sec) {
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  const p = (x) => String(x).padStart(2, "0");
  return h ? `${h}:${p(m)}:${p(s)}` : `${m}:${p(s)}`;
}
