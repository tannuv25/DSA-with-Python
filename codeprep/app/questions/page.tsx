import type { Metadata } from "next";
import { Suspense } from "react";
import { QuestionExplorer } from "@/components/questions/question-explorer";

export const metadata: Metadata = {
  title: "Question library",
  description: "Search and filter live Codeforces practice problems by difficulty and topic.",
};

async function QuestionResults({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; difficulty?: string }>;
}) {
  const params = await searchParams;

  return (
    <QuestionExplorer initialSearch={params.q ?? ""} initialDifficulty={params.difficulty} />
  );
}

export default function QuestionsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; difficulty?: string }>;
}) {
  return (
    <main className="min-h-[65vh] bg-slate-50/60">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="mb-8 max-w-2xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-600">The question library</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-[38px]">Find your next problem.</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">Search DSA problems, narrow them down by rating and tags, then open the original problem to practice.</p>
        </div>
        <div className="mb-5 rounded-xl border border-indigo-100 bg-indigo-50/70 px-4 py-3 text-xs leading-5 text-indigo-900/80">
          <span className="font-semibold">Live Codeforces data:</span> Problems and tags are fetched from the connected backend. Problems without a rating appear as Unrated; company associations and acceptance rates are not provided.
        </div>
        <Suspense fallback={<div className="h-[520px] animate-pulse rounded-2xl bg-slate-100" />}>
          <QuestionResults searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
