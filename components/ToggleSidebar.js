"use client";
import Icon from "../lib/icons";
export default function ToggleSidebar() {
  const toggle = () => document.body.classList.toggle(window.innerWidth < 900 ? "side-open" : "mini");
  return <button className="ibtn" onClick={toggle} aria-label="Menu"><Icon n="menu" /></button>;
}
