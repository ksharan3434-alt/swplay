"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toggleSubscribe } from "@/lib/actions";

export default function SubscribeButton({ channelId, subscribed, loggedIn, path }) {
  const [on, setOn] = useState(subscribed);
  const [, start] = useTransition();
  const router = useRouter();
  const click = () => {
    if (!loggedIn) return router.push("/login");
    setOn(!on);
    start(() => toggleSubscribe(channelId, path));
  };
  return <button className={on ? "pill grey" : "pill dark"} onClick={click}>{on ? "Subscribed" : "Subscribe"}</button>;
}
