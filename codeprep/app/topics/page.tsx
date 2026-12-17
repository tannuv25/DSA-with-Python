import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { questions } from "@/data/questions";
import { topics } from "@/data/topics";
import { difficultyLevels } from "@/types/question";
import { TopicIcon } from "@/components/ui/topic-icon";

export const metadata: Metadata = {
  title: "DSA topics",
  description: "Browse data structures and algorithms topics and discover related practice questions.",
};

export default function TopicsPage() {
  return (
    <main className="min-h-[65vh] bg-slate-50/60">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="max-w-2xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-600">Build a stronger foundation</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-[38px]">Explore DSA topics.</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">Choose a pattern to focus on and find related problems from across the sample catalog.</p>
        </div>
        <div className="mt-6 rounded-xl border border-indigo-100 bg-indigo-50/70 px-4 py-3 text-xs leading-5 text-indigo-900/80">
          <span className="font-semibold">Sample counts:</span> Topic totals reflect the questions currently included in this demo dataset.
        </div>
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => {
            const related = questions.filter((question) => question.topics.includes(topic.name));
            const counts = difficultyLevels.map((difficulty) => ({
              difficulty,
              count: related.filter((question) => question.difficulty === difficulty).length,
            }));
            return (
              <Link key={topic.slug} href={`/topics/${topic.slug}`} className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/40">
                <div className="flex items-start justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white"><TopicIcon name={topic.icon} /></span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-500">{related.length} {related.length === 1 ? "question" : "questions"}</span>
                </div>
                <h2 className="mt-4 text-sm font-semibold text-slate-900">{topic.name}</h2>
                <p className="mt-1.5 min-h-10 text-xs leading-5 text-slate-500">{topic.description}</p>
                <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
                  {counts.map(({ difficulty, count }) => count > 0 && (
                    <span key={difficulty} className="text-[10px] text-slate-400"><span className="font-semibold text-slate-600">{count}</span> {difficulty.toLowerCase()}</span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] font-semibold text-indigo-600">
                  Explore topic <ArrowRight size={14} className="transition group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
