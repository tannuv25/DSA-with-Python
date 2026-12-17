import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { questions } from "@/data/questions";
import { companies } from "@/data/companies";

export const metadata: Metadata = {
  title: "Company practice collections",
  description: "Explore illustrative company-tagged DSA practice collections.",
};

export default function CompaniesPage() {
  return (
    <main className="min-h-[65vh] bg-slate-50/60">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="max-w-2xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-600">Practice with a focus</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-[38px]">Explore company sets.</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">Use company tags to shape a focused practice session from the sample question library.</p>
        </div>
        <div className="mt-6 flex gap-3 rounded-xl border border-amber-200/80 bg-amber-50/70 p-4">
          <Building2 size={17} className="mt-0.5 shrink-0 text-amber-700" />
          <p className="text-xs leading-5 text-amber-900/80">
            <span className="font-semibold">Illustrative demo data:</span> Company tags are sample associations for demonstrating discovery and filtering. They are not verified interview questions or hiring claims.
          </p>
        </div>
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {companies.map((company) => {
            const related = questions.filter((question) => question.companies?.includes(company.name));
            const topicCount = new Set(related.flatMap((question) => question.topics)).size;
            return (
              <Link key={company.slug} href={`/companies/${company.slug}`} className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/40">
                <div className="flex items-start justify-between">
                  <span className={`flex size-11 items-center justify-center rounded-xl text-sm font-bold ${company.accent}`}>{company.monogram}</span>
                  <ArrowRight size={16} className="mt-1 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-indigo-600" />
                </div>
                <h2 className="mt-4 text-sm font-semibold text-slate-900">{company.name}</h2>
                <p className="mt-1 text-xs leading-5 text-slate-500">{company.description}</p>
                <div className="mt-5 flex items-center gap-4 border-t border-slate-100 pt-4 text-[11px] text-slate-500">
                  <span><span className="font-semibold text-slate-800">{related.length}</span> sample tags</span>
                  <span><span className="font-semibold text-slate-800">{topicCount}</span> topics</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
