import { SignUp } from "@clerk/nextjs";
import { Suspense } from "react";

export default function RegisterPage() {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden px-5 py-16 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[130px]"
      />
      <div className="relative grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto]">
        <section className="hidden max-w-xl lg:block">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">
            Start with SentriX
          </p>
          <h1 className="mt-5 text-5xl font-semibold leading-tight tracking-tight text-white">
            Your workspace,
            <span className="block text-cyan-300">ready when you are.</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-slate-300">
            Create an account to set up your profile and open your personal
            workspace.
          </p>
          <div className="mt-10 flex items-center gap-3 text-sm text-slate-400">
            <span className="size-2 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(103,232,249,0.8)]" />
            Secure account setup powered by Clerk
          </div>
        </section>
        <Suspense
          fallback={
            <div
              aria-label="Loading registration"
              className="h-[34rem] w-full max-w-md animate-pulse rounded-xl border border-white/10 bg-slate-900/70"
            />
          }
        >
          <SignUp
            path="/register"
            routing="path"
            signInUrl="/login"
            fallbackRedirectUrl="/dashboard"
          />
        </Suspense>
      </div>
    </main>
  );
}
