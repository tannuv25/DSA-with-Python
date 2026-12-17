import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { QuestionExplorer } from "@/components/questions/question-explorer";
import { questions } from "@/data/questions";
import { topics } from "@/data/topics";
import { difficultyLevels } from "@/types/question";
import { TopicIcon } from "@/components/ui/topic-icon";

export function generateStaticParams() {
  return topics.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const topic = topics.find((item) => item.slug === slug);
  return { title: topic ? `${topic.name} questions` : "Topic not found" };
}

export default async function TopicDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = topics.find((item) => item.slug === slug);
  if (!topic) notFound();

  const related = questions.filter((question) => question.topics.includes(topic.name));
  const difficultyCounts = difficultyLevels.map((difficulty) => ({
    difficulty,
    count: related.filter((question) => question.difficulty === difficulty).length,
  }));

  return (
    <main className="min-h-[65vh] bg-slate-50/60">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12">
        <Link href="/topics" className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-indigo-600"><ArrowLeft size={14} /> All topics</Link>
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><TopicIcon name={topic.icon} size={22} /></span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-600">Topic collection</p>
                <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">{topic.name}</h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{topic.description}</p>
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 px-4 py-3 sm:min-w-36">
              <p className="text-xl font-semibold text-slate-900">{related.length}</p>
              <p className="mt-0.5 text-[11px] text-slate-500">sample questions</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
            {difficultyCounts.map(({ difficulty, count }) => (
              <span key={difficulty} className="rounded-lg border border-slate-200 px-3 py-2 text-[11px] text-slate-500">
                <span className="font-semibold text-slate-800">{count}</span> {difficulty}
              </span>
            ))}
            <Link href="/questions" className="ml-auto inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 hover:text-indigo-800">Full library <ArrowRight size={13} /></Link>
          </div>
        </section>
        <div className="mb-4 mt-8">
          <h2 className="text-base font-semibold text-slate-900">Questions in {topic.name}</h2>
          <p className="mt-1 text-xs text-slate-500">Refine this collection by difficulty, platform, or company tag.</p>
        </div>
        <QuestionExplorer initialTopic={topic.name} questions={related} />
      </div>
    </main>
  );
}
