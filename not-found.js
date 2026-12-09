import Link from "next/link";
export default function NotFound() {
  return <p style={{ padding: 40 }}>Ye video nahi mila. <Link href="/" style={{ color: "var(--accent)" }}>Home par jao</Link></p>;
}
