import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-7 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          <span className="font-semibold text-slate-200">SentriX</span>
          <span className="mx-2 text-slate-600">/</span>
          Your workspace, in one place.
        </p>
        <nav aria-label="Footer navigation" className="flex gap-5">
          <Link href="/" className="transition hover:text-white">
            Home
          </Link>
          <Link href="/dashboard" className="transition hover:text-white">
            Dashboard
          </Link>
        </nav>
      </div>
    </footer>
  );
}
