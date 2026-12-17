"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowDownWideNarrow, ArrowUpRight, ChevronLeft, ChevronRight, FilterX, Search } from "lucide-react";
import { DifficultyBadge } from "@/components/ui/difficulty-badge";
import { fetchCodeforcesQuestions } from "@/lib/codeforces";
import { questionDifficultyLevels, type Difficulty, type Question } from "@/types/question";

const pageSize = 8;
const levels: Record<Difficulty, number> = { Easy: 0, Medium: 1, Hard: 2, Complex: 3, Unrated: 4 };
type SortOption = "relevance" | "title-asc" | "title-desc" | "difficulty-asc" | "difficulty-desc";

const controlClass = "h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-[13px] text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50";

export function QuestionExplorer({
  initialSearch = "",
  initialDifficulty,
  initialTopic = "All topics",
  initialCompany = "All companies",
  questions,
}: {
  initialSearch?: string;
  initialDifficulty?: string;
  initialTopic?: string;
  initialCompany?: string;
  questions?: Question[];
}) {
  const [fetchedQuestions, setFetchedQuestions] = useState<Question[]>([]);
  const [isLoading, setIsLoading] = useState(questions === undefined);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const questionData = questions ?? fetchedQuestions;
  const [search, setSearch] = useState(initialSearch);
  const [difficulty, setDifficulty] = useState(() => questionDifficultyLevels.find((level) => level === initialDifficulty) ?? "All difficulties");
  const [topic, setTopic] = useState(initialTopic);
  const [platform, setPlatform] = useState("All platforms");
  const [company, setCompany] = useState(initialCompany);
  const [sort, setSort] = useState<SortOption>("relevance");
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (questions !== undefined) return;

    let active = true;

    fetchCodeforcesQuestions()
      .then((fetchedQuestions) => {
        if (active) setFetchedQuestions(fetchedQuestions);
      })
      .catch((error: unknown) => {
        if (active) {
          setLoadError(error instanceof Error ? error.message : "Unable to load Codeforces questions.");
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [questions, retryCount]);

  const topics = useMemo(() => [...new Set(questionData.flatMap((question) => question.topics))].sort(), [questionData]);
  const platforms = useMemo(() => [...new Set(questionData.map((question) => question.platform))].sort(), [questionData]);
  const companies = useMemo(() => [...new Set(questionData.flatMap((question) => question.companies ?? []))].sort(), [questionData]);

  const filteredQuestions = useMemo(() => {
    const query = search.trim().toLowerCase();
    const matches = questionData.filter((question) => {
      const matchesSearch = !query || [
        question.title,
        question.platform,
        ...question.topics,
        ...(question.companies ?? []),
      ].some((value) => value.toLowerCase().includes(query));
      return matchesSearch
        && (difficulty === "All difficulties" || question.difficulty === difficulty)
        && (topic === "All topics" || question.topics.includes(topic))
        && (platform === "All platforms" || question.platform === platform)
        && (company === "All companies" || question.companies?.includes(company));
    });

    if (sort === "title-asc") return matches.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "title-desc") return matches.sort((a, b) => b.title.localeCompare(a.title));
    if (sort === "difficulty-asc") return matches.sort((a, b) => levels[a.difficulty] - levels[b.difficulty] || a.title.localeCompare(b.title));
    if (sort === "difficulty-desc") return matches.sort((a, b) => levels[b.difficulty] - levels[a.difficulty] || a.title.localeCompare(b.title));
    return matches;
  }, [company, difficulty, platform, questionData, search, sort, topic]);

  const pageCount = Math.ceil(filteredQuestions.length / pageSize);
  const currentPage = Math.min(page, Math.max(pageCount, 1));
  const visibleQuestions = filteredQuestions.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const hasFilters = Boolean(search || difficulty !== "All difficulties" || topic !== "All topics" || platform !== "All platforms" || company !== "All companies");

  function resetFilters() {
    setSearch("");
    setDifficulty("All difficulties");
    setTopic("All topics");
    setPlatform("All platforms");
    setCompany("All companies");
    setSort("relevance");
    setPage(1);
  }

  return (
    <div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-200/40 sm:p-5">
        <div className="relative">
          <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(event) => { setSearch(event.target.value); setPage(1); }}
            placeholder="Search by question, topic, platform, or company..."
            aria-label="Search questions"
            className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50/70 pl-10 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50"
          />
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="space-y-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Difficulty</span>
            <select className={controlClass} value={difficulty} onChange={(event) => { setDifficulty(event.target.value); setPage(1); }}>
              <option>All difficulties</option>
              {questionDifficultyLevels.map((level) => <option key={level}>{level}</option>)}
            </select>
          </label>
          <label className="space-y-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Topic</span>
            <select className={controlClass} value={topic} onChange={(event) => { setTopic(event.target.value); setPage(1); }}>
              <option>All topics</option>
              {topics.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="space-y-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Platform</span>
            <select className={controlClass} value={platform} onChange={(event) => { setPlatform(event.target.value); setPage(1); }}>
              <option>All platforms</option>
              {platforms.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="space-y-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Company tag</span>
            <select className={controlClass} value={company} disabled={companies.length === 0} onChange={(event) => { setCompany(event.target.value); setPage(1); }}>
              <option>All companies</option>
              {companies.length === 0 && <option disabled>No company tags available</option>}
              {companies.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-slate-500" aria-live="polite">
          {isLoading ? (
            <span>Loading Codeforces problems…</span>
          ) : loadError ? (
            <span>Codeforces problems unavailable</span>
          ) : (
            <>
              <span className="font-semibold text-slate-800">{filteredQuestions.length}</span> {questions === undefined ? "Codeforces problems" : "questions"}
              {hasFilters ? <span> match your filters</span> : <span>{questions === undefined ? " in this live set" : " in this demo catalog"}</span>}
            </>
          )}
        </p>
        <div className="flex items-center gap-2">
          {hasFilters && (
            <button type="button" onClick={resetFilters} className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-800">
              <FilterX size={14} /> Clear filters
            </button>
          )}
          <label className="flex items-center gap-2">
            <ArrowDownWideNarrow size={15} className="text-slate-400" />
            <span className="sr-only">Sort questions</span>
            <select
              value={sort}
              onChange={(event) => { setSort(event.target.value as SortOption); setPage(1); }}
              className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-600 outline-none focus:border-indigo-400"
              aria-label="Sort questions"
            >
              <option value="relevance">Default order</option>
              <option value="title-asc">Name: A to Z</option>
              <option value="title-desc">Name: Z to A</option>
              <option value="difficulty-asc">Difficulty: Easy first</option>
              <option value="difficulty-desc">Difficulty: Complex first</option>
            </select>
          </label>
        </div>
      </div>

      {isLoading ? (
        <div className="mt-3 rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center" role="status" aria-live="polite">
          <span className="mx-auto block size-6 animate-spin rounded-full border-2 border-indigo-100 border-t-indigo-600" />
          <p className="mt-4 text-sm font-semibold text-slate-800">Loading Codeforces questions</p>
          <p className="mt-1 text-xs text-slate-500">Fetching the latest sample from the connected backend.</p>
        </div>
      ) : loadError ? (
        <div className="mt-3 rounded-2xl border border-rose-200 bg-white px-6 py-12 text-center" role="alert">
          <h3 className="text-sm font-semibold text-slate-800">Couldn’t load Codeforces questions</h3>
          <p className="mx-auto mt-1 max-w-md text-xs leading-5 text-slate-500">{loadError}</p>
          <button
            type="button"
            onClick={() => {
              setIsLoading(true);
              setLoadError(null);
              setRetryCount((count) => count + 1);
            }}
            className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
          >
            Try again
          </button>
        </div>
      ) : visibleQuestions.length > 0 ? (
        <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-200/30">
          <div className="hidden grid-cols-[minmax(0,1.8fr)_minmax(130px,1fr)_minmax(130px,1fr)_minmax(110px,.8fr)_76px] gap-4 bg-slate-50/80 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400 lg:grid">
            <span>Question</span><span>Topics</span><span>Companies</span><span>Platform</span><span className="text-right">Level</span>
          </div>
          {visibleQuestions.map((question, index) => (
            <article key={question.id} className={`grid grid-cols-1 gap-3 px-4 py-4 transition hover:bg-indigo-50/30 sm:px-5 lg:grid-cols-[minmax(0,1.8fr)_minmax(130px,1fr)_minmax(130px,1fr)_minmax(110px,.8fr)_76px] lg:items-center lg:gap-4 ${index > 0 ? "border-t border-slate-100" : "lg:border-t lg:border-slate-100"}`}>
              <div className="min-w-0">
                <a href={question.originalUrl} target="_blank" rel="noreferrer" className="group inline-flex max-w-full items-center gap-1.5 text-[13px] font-semibold leading-5 text-slate-800 transition hover:text-indigo-600">
                  <span className="truncate">{question.title}</span>
                  <ArrowUpRight size={13} className="shrink-0 text-slate-300 transition group-hover:text-indigo-500" />
                </a>
                <p className="mt-1 text-[11px] text-slate-400 lg:hidden">{question.platform}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {question.topics.slice(0, 2).map((item) => <span key={item} className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600">{item}</span>)}
                {question.topics.length > 2 && <span className="px-1 py-1 text-[10px] text-slate-400">+{question.topics.length - 2}</span>}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(question.companies ?? []).slice(0, 2).map((item) => <span key={item} className="rounded-md border border-slate-200 px-2 py-1 text-[10px] font-medium text-slate-500">{item}</span>)}
                {(question.companies?.length ?? 0) > 2 && <span className="px-1 py-1 text-[10px] text-slate-400">+{(question.companies?.length ?? 0) - 2}</span>}
                {!question.companies?.length && <span className="text-[11px] text-slate-400">—</span>}
              </div>
              <span className="hidden text-xs font-medium text-slate-500 lg:block">{question.platform}</span>
              <div className="flex justify-start lg:justify-end"><DifficultyBadge difficulty={question.difficulty} /></div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-3 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <span className="mx-auto flex size-11 items-center justify-center rounded-xl bg-slate-100 text-slate-500"><Search size={19} /></span>
          <h3 className="mt-4 text-sm font-semibold text-slate-800">No questions found</h3>
          <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-slate-500">Try a different search or remove a filter to see more of the catalog.</p>
          <button type="button" onClick={resetFilters} className="mt-4 text-xs font-semibold text-indigo-600 hover:text-indigo-800">Clear all filters</button>
        </div>
      )}

      {filteredQuestions.length > 0 && (
        <div className="mt-5 flex items-center justify-between">
          <p className="text-xs text-slate-400">Page {currentPage} of {pageCount}</p>
          <div className="flex items-center gap-2">
            <button type="button" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-600 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40">
              <ChevronLeft size={14} /> Previous
            </button>
            <button type="button" disabled={currentPage >= pageCount} onClick={() => setPage(currentPage + 1)} className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-600 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40">
              Next <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
