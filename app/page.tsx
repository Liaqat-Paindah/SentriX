import Link from "next/link";
import { Show } from "@clerk/nextjs";
import { Suspense } from "react";

export default function Home() {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-10 size-[34rem] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[120px]"
      />
      <section className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 py-20 sm:px-8 sm:py-28">
        <div className="max-w-3xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-200/15 bg-cyan-200/5 px-4 py-2 text-sm text-cyan-100">
            <span className="size-2 rounded-full bg-cyan-300" />
            A clearer home for your workspace
          </p>
          <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight text-white sm:text-7xl">
            Welcome to
            <span className="block bg-gradient-to-r from-cyan-200 to-blue-400 bg-clip-text text-transparent">
              SentriX.
            </span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            Sign in to see your personal workspace, manage your account, and
            pick up right where you left off.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Suspense
              fallback={
                <span
                  aria-hidden="true"
                  className="h-12 w-64 animate-pulse rounded-full bg-white/5"
                />
              }
            >
              <>
                <Show when="signed-out">
                  <Link
                    href="/register"
                    className="rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:-translate-y-0.5 hover:bg-cyan-200"
                  >
                    Create your account
                  </Link>
                  <Link
                    href="/login"
                    className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
                  >
                    Sign in
                  </Link>
                </Show>
                <Show when="signed-in">
                  <Link
                    href="/dashboard"
                    className="rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:-translate-y-0.5 hover:bg-cyan-200"
                  >
                    Open your dashboard
                  </Link>
                </Show>
              </>
            </Suspense>
          </div>
        </div>

        <div className="mt-20 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
          {[
            ["Your account", "See the profile details connected to your sign-in."],
            ["Your workspace", "A dedicated dashboard for your signed-in session."],
            ["Your controls", "Manage your account from the profile menu."],
          ].map(([title, description]) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <h2 className="text-sm font-semibold text-white">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}