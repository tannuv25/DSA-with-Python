import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Building2 } from "lucide-react";
import { QuestionExplorer } from "@/components/questions/question-explorer";
import { companies } from "@/data/companies";
import { questions } from "@/data/questions";
import { difficultyLevels } from "@/types/question";

export function generateStaticParams() {
  return companies.map((company) => ({ slug: company.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const company = companies.find((item) => item.slug === slug);
  return { title: company ? `${company.name} practice set` : "Company not found" };
}

export default async function CompanyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const company = companies.find((item) => item.slug === slug);
  if (!company) notFound();

  const related = questions.filter((question) => question.companies?.includes(company.name));
  const difficultyCounts = difficultyLevels.map((difficulty) => ({
    difficulty,
    count: related.filter((question) => question.difficulty === difficulty).length,
  }));
  const topicCounts = new Map<string, number>();
  for (const question of related) {
    for (const topic of question.topics) topicCounts.set(topic, (topicCounts.get(topic) ?? 0) + 1);
  }
  const topTopics = [...topicCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);

  return (
    <main className="min-h-[65vh] bg-slate-50/60">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12">
        <Link href="/companies" className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-indigo-600"><ArrowLeft size={14} /> All companies</Link>
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex gap-4">
              <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl text-base font-bold ${company.accent}`}>{company.monogram}</span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-600">Practice collection</p>
                <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">{company.name}</h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{company.description} Browse problems by difficulty and topic.</p>
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 px-4 py-3 sm:min-w-36">
              <p className="text-xl font-semibold text-slate-900">{related.length}</p>
              <p className="mt-0.5 text-[11px] text-slate-500">illustrative tags</p>
            </div>
          </div>
          <div className="mt-5 flex gap-3 rounded-lg border border-amber-200/80 bg-amber-50/70 p-3.5">
            <Building2 size={15} className="mt-0.5 shrink-0 text-amber-700" />
            <p className="text-[11px] leading-5 text-amber-900/80">Company mappings are illustrative demo data, not verified interview records or hiring claims.</p>
          </div>
          <div className="mt-5 grid gap-5 border-t border-slate-100 pt-5 sm:grid-cols-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Difficulty mix</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {difficultyCounts.map(({ difficulty, count }) => <span key={difficulty} className="rounded-lg border border-slate-200 px-3 py-2 text-[11px] text-slate-500"><span className="font-semibold text-slate-800">{count}</span> {difficulty}</span>)}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Topics in this sample</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {topTopics.length ? topTopics.map(([topic, count]) => <span key={topic} className="rounded-lg bg-slate-100 px-3 py-2 text-[11px] text-slate-600">{topic} <span className="text-slate-400">· {count}</span></span>) : <span className="text-xs text-slate-400">No tagged topics yet</span>}
              </div>
            </div>
          </div>
        </section>
        <div className="mb-4 mt-8 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Practice questions</h2>
            <p className="mt-1 text-xs text-slate-500">Search this set or refine by topic, platform, and difficulty.</p>
          </div>
          <Link href="/questions" className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 hover:text-indigo-800">Full library <ArrowRight size={13} /></Link>
        </div>
        <QuestionExplorer initialCompany={company.name} questions={related} />
      </div>
    </main>
  );
}
