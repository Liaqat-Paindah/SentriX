import Link from "next/link";
import { Show, UserButton } from "@clerk/nextjs";
import { Suspense } from "react";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="SentriX home">
          <span className="flex size-10 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="size-5"
            >
              <path
                d="M12 3 19 6v5c0 4.7-2.9 8-7 10-4.1-2-7-5.3-7-10V6l7-3Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="m9 12 2 2 4-4"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="text-lg font-semibold tracking-tight text-white">
            Sentri<span className="text-cyan-300">X</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-3 sm:gap-6">
          <Link
            href="/"
            className="hidden text-sm text-slate-300 transition hover:text-white sm:inline"
          >
            Home
          </Link>
          <Suspense
            fallback={
              <span
                aria-hidden="true"
                className="h-9 w-32 animate-pulse rounded-full bg-white/5"
              />
            }
          >
            <>
              <Show when="signed-out">
                <Link
                  href="/login"
                  className="rounded-full px-3 py-2 text-sm font-medium text-slate-200 transition hover:text-white"
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
                >
                  Get started
                </Link>
              </Show>
              <Show when="signed-in">
                <Link
                  href="/dashboard"
                  className="rounded-full px-3 py-2 text-sm font-medium text-slate-200 transition hover:text-white"
                >
                  Dashboard
                </Link>
                <UserButton
                  userProfileMode="navigation"
                  userProfileUrl="/account"
                />
              </Show>
            </>
          </Suspense>
        </nav>
      </div>
    </header>
  );
}
