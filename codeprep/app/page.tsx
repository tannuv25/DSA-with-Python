import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Building2,
  Check,
  Code2,
  Layers3,
  Search,
  Sparkles,
} from "lucide-react";
import { companies } from "@/data/companies";
import { questions } from "@/data/questions";
import { topics } from "@/data/topics";
import { difficultyLevels } from "@/types/question";
import { DifficultyBadge } from "@/components/ui/difficulty-badge";
import { TopicIcon } from "@/components/ui/topic-icon";

const platforms = ["LeetCode", "HackerRank", "GeeksforGeeks", "CodeChef"];
const difficultyStyles: Record<(typeof difficultyLevels)[number], { bar: string; text: string; bg: string }> = {
  Easy: { bar: "bg-emerald-500", text: "text-emerald-700", bg: "bg-emerald-50" },
  Medium: { bar: "bg-amber-500", text: "text-amber-700", bg: "bg-amber-50" },
  Hard: { bar: "bg-rose-500", text: "text-rose-700", bg: "bg-rose-50" },
  Complex: { bar: "bg-violet-500", text: "text-violet-700", bg: "bg-violet-50" },
};

export default function Home() {
  const featuredTopics = topics.slice(0, 6);
  const popularQuestions = questions.slice(0, 5);
  const maxDifficultyCount = Math.max(
    ...difficultyLevels.map((level) => questions.filter((question) => question.difficulty === level).length),
  );

  return (
    <main>
      <section className="relative overflow-hidden border-b border-slate-100 bg-[radial-gradient(ellipse_at_75%_5%,#eef2ff_0%,#ffffff_48%)]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.08fr_.92fr] lg:gap-16 lg:py-24">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-indigo-700 shadow-sm shadow-indigo-100/40">
              <span className="size-1.5 rounded-full bg-indigo-500" />
              A better place to start practicing
            </div>
            <h1 className="mt-6 max-w-2xl text-[42px] font-semibold leading-[1.08] tracking-[-0.055em] text-slate-950 sm:text-5xl lg:text-[62px]">
              Find the right
              <br className="hidden sm:block" /> problem. Build your
              <span className="text-indigo-600"> momentum.</span>
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-7 text-slate-600 sm:text-base">
              A thoughtfully organized library of data structures and algorithms questions from the platforms you already use.
            </p>

            <form action="/questions" method="get" className="mt-8 flex max-w-xl items-center gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-lg shadow-slate-200/50 transition focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-50">
              <Search size={18} className="ml-2 shrink-0 text-slate-400" />
              <input
                type="search"
                name="q"
                placeholder="Search a question, topic, or platform..."
                aria-label="Search questions"
                className="h-10 min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />
              <button type="submit" className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-indigo-600 px-4 text-xs font-semibold text-white transition hover:bg-indigo-700">
                Search <ArrowRight size={14} />
              </button>
            </form>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5"><Check size={13} className="text-emerald-600" /> Filter by topic & difficulty</span>
              <span className="inline-flex items-center gap-1.5"><Check size={13} className="text-emerald-600" /> Jump to the original problem</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute -left-7 top-16 size-24 rounded-full bg-indigo-100/70 blur-3xl" />
            <div className="relative rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_24px_70px_-35px_rgba(30,41,59,0.28)] sm:p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Your practice library</p>
                  <p className="mt-1 text-xs text-slate-500">A small sample to get you going</p>
                </div>
                <span className="flex size-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Layers3 size={18} /></span>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4">
                  <p className="text-2xl font-semibold tracking-tight text-slate-900">{questions.length}</p>
                  <p className="mt-1 text-[11px] text-slate-500">Sample questions</p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4">
                  <p className="text-2xl font-semibold tracking-tight text-slate-900">{topics.length}</p>
                  <p className="mt-1 text-[11px] text-slate-500">Topics to explore</p>
                </div>
              </div>
              <div className="mt-6">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-xs font-semibold text-slate-800">Browse by difficulty</p>
                  <Link href="/questions" className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800">View all</Link>
                </div>
                <div className="space-y-3.5">
                  {difficultyLevels.map((level) => {
                    const count = questions.filter((question) => question.difficulty === level).length;
                    const style = difficultyStyles[level];
                    return (
                      <div key={level} className="flex items-center gap-3">
                        <span className={`w-[58px] rounded-md px-2 py-1 text-center text-[10px] font-semibold ${style.bg} ${style.text}`}>{level}</span>
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                          <div className={`h-full rounded-full ${style.bar}`} style={{ width: `${Math.max((count / maxDifficultyCount) * 100, 4)}%` }} />
                        </div>
                        <span className="w-5 text-right text-[10px] tabular-nums text-slate-400">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="mt-6 flex items-center gap-3 rounded-xl border border-indigo-100/80 bg-indigo-50/60 px-3.5 py-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white text-indigo-600 shadow-sm"><Sparkles size={16} /></span>
                <p className="text-[11px] leading-5 text-slate-600"><span className="font-semibold text-slate-800">One useful next step.</span> Pick a topic and work through it at your pace.</p>
              </div>
            </div>
            <div className="absolute -right-3 -top-4 hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-[11px] font-medium text-slate-600 shadow-lg shadow-slate-200/50 sm:flex">
              <span className="flex size-6 items-center justify-center rounded-md bg-emerald-50 text-emerald-600"><Check size={14} /></span>
              Progress, without the noise
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-5 py-7 sm:px-8 md:grid-cols-4 md:gap-8">
          {[
            { label: "Sample questions", value: questions.length, Icon: Code2 },
            { label: "DSA topics", value: topics.length, Icon: Layers3 },
            { label: "Source platforms", value: platforms.length, Icon: BookOpen },
            { label: "Practice collections", value: companies.length, Icon: Building2 },
          ].map(({ label, value, Icon }) => (
            <div key={label} className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-500"><Icon size={17} /></span>
              <div>
                <p className="text-lg font-semibold leading-none tracking-tight text-slate-900">{value}</p>
                <p className="mt-1.5 text-[10px] text-slate-500 sm:text-[11px]">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-600">Start with a pattern</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-[28px]">Explore by topic</h2>
              <p className="mt-2 text-sm text-slate-500">Pick an area to focus your next practice session.</p>
            </div>
            <Link href="/topics" className="group inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 transition hover:text-indigo-800">
              All 20 topics <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTopics.map((topic) => {
              const count = questions.filter((question) => question.topics.includes(topic.name)).length;
              return (
                <Link key={topic.slug} href={`/topics/${topic.slug}`} className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md hover:shadow-indigo-100/50">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white"><TopicIcon name={topic.icon} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-semibold text-slate-800">{topic.name}</span>
                    <span className="mt-1 block text-[11px] text-slate-400">{count} sample {count === 1 ? "question" : "questions"}</span>
                  </span>
                  <ArrowUpRight size={15} className="text-slate-300 transition group-hover:text-indigo-600" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-600">A good place to begin</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-[28px]">Popular practice questions</h2>
              <p className="mt-2 text-sm text-slate-500">A few familiar problems to help you find your footing.</p>
            </div>
            <Link href="/questions" className="group inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 transition hover:text-indigo-800">
              Browse the library <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {popularQuestions.map((question, index) => (
              <div key={question.id} className={`flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:px-5 ${index ? "border-t border-slate-100" : ""}`}>
                <a href={question.originalUrl} target="_blank" rel="noreferrer" className="group flex min-w-0 flex-1 items-center gap-2 text-[13px] font-semibold text-slate-800 hover:text-indigo-600">
                  <span className="truncate">{question.title}</span><ArrowUpRight size={13} className="shrink-0 text-slate-300 group-hover:text-indigo-500" />
                </a>
                <div className="flex flex-wrap items-center gap-2 sm:w-[42%] sm:justify-end">
                  <span className="text-[11px] text-slate-500">{question.topics[0]}</span>
                  <DifficultyBadge difficulty={question.difficulty} />
                  <span className="rounded-md border border-slate-200 px-2 py-1 text-[10px] text-slate-500">{question.platform}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-100 bg-slate-50/60 py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[.8fr_1.2fr] md:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-600">Choose your pace</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">Practice at your level</h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">Start where you are. Find a challenge that feels right for today.</p>
            <Link href="/questions" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-indigo-600 hover:text-indigo-800">Explore all questions <ArrowRight size={14} /></Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {difficultyLevels.map((level) => {
              const count = questions.filter((question) => question.difficulty === level).length;
              const style = difficultyStyles[level];
              return (
                <Link key={level} href={`/questions?difficulty=${level}`} className="rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-md">
                  <span className={`flex size-8 items-center justify-center rounded-lg ${style.bg} ${style.text}`}><BarChart3 size={16} /></span>
                  <span className="mt-4 block text-xs font-semibold text-slate-800">{level}</span>
                  <span className="mt-1 block text-[11px] text-slate-400">{count} in sample</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-600">Practice with a focus</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-[28px]">Company practice sets</h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">Browse sample question collections with illustrative company tags. These are demo associations, not verified interview records.</p>
            </div>
            <Link href="/companies" className="group inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 transition hover:text-indigo-800">
              All companies <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {companies.slice(0, 6).map((company) => {
              const count = questions.filter((question) => question.companies?.includes(company.name)).length;
              return (
                <Link key={company.slug} href={`/companies/${company.slug}`} className="rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md hover:shadow-indigo-100/50">
                  <span className={`flex size-9 items-center justify-center rounded-lg text-sm font-bold ${company.accent}`}>{company.monogram}</span>
                  <span className="mt-3 block text-[12px] font-semibold text-slate-800">{company.name}</span>
                  <span className="mt-1 block text-[10px] text-slate-400">{count} sample tags</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-100 bg-slate-50/60 py-11">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-slate-800">One library, familiar platforms</h2>
            <p className="mt-1 text-xs text-slate-500">Question links open on their original source.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {platforms.map((platform) => <span key={platform} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[11px] font-medium text-slate-600">{platform}</span>)}
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-600">Make your next session count</p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900">Find a problem worth working on.</h2>
            <p className="mt-1.5 text-sm text-slate-600">Browse by the patterns and difficulty that fit your goals.</p>
          </div>
          <Link href="/questions" className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700">Explore questions <ArrowRight size={14} /></Link>
        </div>
      </section>
    </main>
  );
}
