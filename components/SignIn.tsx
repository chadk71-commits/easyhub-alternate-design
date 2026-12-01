"use client";
import { useState } from "react";

// Visual sample only: it is not connected to your real sign-in.
export default function SignIn() {
  const [msg, setMsg] = useState("");
  const field = "mt-1 w-full rounded-lg border border-brand-rule bg-white px-3 py-2.5 text-brand-text placeholder:text-slate-400";
  return (
    <form
      id="signin"
      onSubmit={(e) => {
        e.preventDefault();
        setMsg("This is a design sample. Sign-in is not connected.");
      }}
      className="rounded-xl border border-brand-rule bg-white p-6 shadow-md"
    >
      <h2 className="text-2xl">Sign in</h2>
      <label htmlFor="email" className="mt-4 block text-sm text-brand-muted">Email</label>
      <input id="email" type="email" autoComplete="email" className={field} />
      <label htmlFor="password" className="mt-4 block text-sm text-brand-muted">Password</label>
      <input id="password" type="password" autoComplete="current-password" className={field} />
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="submit" className="rounded-lg bg-brand-gold px-5 py-2.5 font-semibold text-brand-navy transition hover:-translate-y-0.5 hover:brightness-105">Sign in</button>
        <button type="button" onClick={() => setMsg("This is a design sample. Account creation is not connected.")} className="rounded-lg border border-brand-navy px-5 py-2.5 font-semibold text-brand-navy transition hover:bg-brand-mist">Create account</button>
      </div>
      <p role="status" className="mt-3 min-h-[1.5rem] text-sm text-brand-deep">{msg}</p>
    </form>
  );
}
