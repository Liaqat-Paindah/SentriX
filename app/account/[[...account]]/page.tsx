import { UserProfile } from "@clerk/nextjs";
import { Suspense } from "react";

export default function AccountPage() {
  return (
    <main className="relative flex flex-1 justify-center overflow-hidden px-5 py-12 sm:px-8 sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 size-[32rem] rounded-full bg-cyan-400/[0.07] blur-[120px]"
      />
      <section className="relative w-full max-w-6xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">
            Personal settings
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Your account
          </h1>
          <p className="mt-3 text-slate-400">
            Manage your profile, sign-in methods, and account security.
          </p>
        </div>
        <Suspense
          fallback={
            <div
              aria-label="Loading account settings"
              className="h-[38rem] w-full animate-pulse rounded-xl border border-white/10 bg-slate-900/70"
            />
          }
        >
          <UserProfile path="/account" routing="path" />
        </Suspense>
      </section>
    </main>
  );
}
