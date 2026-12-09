"use client";
import { useActionState } from "react";
import Link from "next/link";
import { login, register } from "@/lib/actions";

export default function AuthForm({ mode }) {
  const isReg = mode === "register";
  const [state, action, pending] = useActionState(isReg ? register : login, undefined);
  return (
    <form action={action} className="auth">
      <h1>{isReg ? "Account banao" : "Sign in"}</h1>
      <p className="muted">Science World Play</p>
      {isReg && <input name="name" placeholder="Naam" required autoComplete="name" />}
      <input name="email" type="email" placeholder="Email" required autoComplete="email" />
      <input name="password" type="password" placeholder="Password (kam se kam 8 akshar)" required minLength={isReg ? 8 : 1} autoComplete={isReg ? "new-password" : "current-password"} />
      {state?.error && <p className="err" role="alert">{state.error}</p>}
      <button className="pill dark big" disabled={pending}>{pending ? "Ruko..." : isReg ? "Register" : "Sign in"}</button>
      <p className="muted">{isReg ? <>Pehle se account hai? <Link href="/login">Sign in</Link></> : <>Naye ho? <Link href="/register">Account banao</Link></>}</p>
    </form>
  );
}
