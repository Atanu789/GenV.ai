"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, LoaderCircle, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

type SubmitState = "idle" | "loading" | "sent" | "error";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setMessage("");

    try {
      const response = await fetch("/api/auth/magic-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(data.error ?? "Could not send the magic link.");
      setState("sent");
      setMessage("Magic link sent. Open your Gmail inbox and click the secure sign-in button.");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Could not send the magic link.");
    }
  }

  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100">
      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-5 py-10 lg:grid-cols-[1.05fr_0.95fr]">
        <section>
          <Link href="/" className="inline-flex items-center gap-3 text-sm font-semibold">
            <span className="grid size-9 place-items-center rounded-md bg-blue-500 text-white">
              <Sparkles size={18} />
            </span>
            GenV.ai
          </Link>
          <h1 className="mt-10 max-w-xl text-5xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
            Sign in with a private magic link.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-zinc-400">
            No password to remember. Enter your email, open the message in Gmail, and you are back inside the video studio.
          </p>
          <div className="mt-8 grid gap-3 text-sm text-zinc-300 sm:grid-cols-3">
            <span className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
              <ShieldCheck className="mb-3 text-emerald-400" size={18} />
              Secure Supabase Auth session
            </span>
            <span className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
              <Mail className="mb-3 text-blue-400" size={18} />
              Gmail-ready HTML email
            </span>
            <span className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
              <CheckCircle2 className="mb-3 text-zinc-300" size={18} />
              Workspace routes protected
            </span>
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[#111113] p-6 shadow-2xl shadow-black/30 sm:p-8">
          <p className="text-sm font-medium text-blue-400">Welcome back</p>
          <h2 className="mt-3 text-2xl font-semibold">Send your login link</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-500">
            Use your Gmail or any email you want to sign in with. No account setup is needed while you test.
          </p>

          <form className="mt-8 space-y-4" onSubmit={submit}>
            <label className="block">
              <span className="text-xs font-medium uppercase tracking-wide text-zinc-500">Email address</span>
              <span className="mt-2 flex h-12 items-center gap-3 rounded-lg border border-white/10 bg-black/20 px-3 focus-within:border-blue-400">
                <Mail size={18} className="text-zinc-500" />
                <input
                  className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-zinc-600"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@gmail.com"
                  required
                />
              </span>
            </label>

            <Button className="w-full" disabled={state === "loading"} size="lg" type="submit">
              {state === "loading" ? <LoaderCircle className="animate-spin" size={17} /> : <Mail size={17} />}
              {state === "loading" ? "Sending link..." : "Send magic link"}
              <ArrowRight size={16} />
            </Button>
          </form>

          {message ? (
            <div className={`mt-5 rounded-lg border p-4 text-sm ${state === "error" ? "border-red-400/25 bg-red-400/10 text-red-200" : "border-emerald-400/25 bg-emerald-400/10 text-emerald-200"}`}>
              {message}
            </div>
          ) : null}

          <p className="mt-6 text-xs leading-5 text-zinc-500">
            After you click the email link, Supabase returns you to the app and stores the session in secure cookies.
          </p>
        </section>
      </div>
    </main>
  );
}
