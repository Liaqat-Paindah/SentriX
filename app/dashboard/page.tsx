"use client";

import { useUser } from "@clerk/nextjs";
import Link from "next/link";

export default function Dashboard() {
  const { user, isLoaded, isSignedIn } = useUser();

  if (!isLoaded) {
    return (
      <main className="flex flex-1 items-center justify-center px-5 py-20">
        <p className="text-sm text-slate-400" role="status">
          Loading your workspace…
        </p>
      </main>
    );
  }

  if (!isSignedIn || !user) {
    return (
      <main className="flex flex-1 items-center justify-center px-5 py-20">
        <section className="max-w-md text-center">
          <h1 className="text-2xl font-semibold text-white">Sign in required</h1>
          <p className="mt-3 text-slate-400">
            Sign in to access your SentriX dashboard.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-flex rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
          >
            Go to sign in
          </Link>
        </section>
      </main>
    );
  }

  const displayName = user.firstName || user.username || "there";
  const avatarInitial = (user.firstName || user.username || "S")
    .slice(0, 1)
    .toUpperCase();
  const primaryEmail = user.primaryEmailAddress?.emailAddress;

  return (
    <main className="flex-1 px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-cyan-200">Your workspace</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Welcome back, {displayName}.
            </h1>
            <p className="mt-3 text-slate-400">
              Here are the account details connected to your sign-in.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/account"
              className="text-sm font-medium text-cyan-200 transition hover:text-cyan-100"
            >
              Manage account <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/"
              className="text-sm font-medium text-slate-300 transition hover:text-white"
            >
              Back to home
            </Link>
          </div>
        </div>

        <section aria-labelledby="account-heading" className="mt-10">
          <h2 id="account-heading" className="sr-only">
            Account overview
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:col-span-2">
              <p className="text-sm text-slate-400">Signed-in account</p>
              <div className="mt-5 flex items-center gap-4">
                <span className="flex size-14 items-center justify-center rounded-full bg-cyan-300/10 text-lg font-semibold text-cyan-200">
                  {avatarInitial}
                </span>
                <div className="min-w-0">
                  <h3 className="truncate font-semibold text-white">
                    {user.fullName || user.username || "SentriX member"}
                  </h3>
                  <p className="mt-1 truncate text-sm text-slate-400">
                    {primaryEmail || "No primary email"}
                  </p>
                </div>
              </div>
            </article>

            <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <p className="text-sm text-slate-400">Session</p>
              <div className="mt-5 flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-400" />
                <p className="font-semibold text-white">Signed in</p>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Your Clerk account is active for this workspace.
              </p>
            </article>
          </div>
        </section>

        <section
          aria-labelledby="activity-heading"
          className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8"
        >
          <p className="text-sm font-medium text-cyan-200">Overview</p>
          <h2 id="activity-heading" className="mt-2 text-xl font-semibold text-white">
            You’re all caught up
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Your account is ready. Workspace activity will appear here as you
            start using SentriX.
          </p>
        </section>
      </div>
    </main>
  );
}
