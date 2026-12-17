import Link from "next/link";
import { Code2 } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold tracking-tight text-slate-900">
            <Code2 size={18} className="text-indigo-600" />
            codeprep
          </Link>
          <p className="mt-2 text-xs text-slate-500">A clearer way to find your next practice problem.</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-slate-500" aria-label="Footer navigation">
          <Link href="/questions" className="transition hover:text-indigo-600">Question library</Link>
          <Link href="/topics" className="transition hover:text-indigo-600">Topics</Link>
          <Link href="/companies" className="transition hover:text-indigo-600">Companies</Link>
        </nav>
        <p className="text-xs text-slate-400">Codeforces problems are live; topic and company collections include sample data.</p>
      </div>
    </footer>
  );
}
