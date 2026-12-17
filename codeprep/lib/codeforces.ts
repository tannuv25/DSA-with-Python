
import type { Question, Difficulty } from "@/types/question";

interface CodeforcesProblem {
  contestId?: number;
  index: string;
  name: string;
  rating?: number;
  tags: string[];
}

interface CodeforcesApiResponse {
  success: boolean;
  total: number;
  data: CodeforcesProblem[];
}

const getDifficulty = (rating: number): Difficulty => {
  if (rating <= 1200) return "Easy";
  if (rating <= 1800) return "Medium";
  if (rating <= 2400) return "Hard";
  return "Complex";
};

let questionsRequest: Promise<Question[]> | undefined;

export const fetchCodeforcesQuestions = (): Promise<Question[]> => {
  if (!questionsRequest) {
    questionsRequest = (async () => {
      const API_URL = process.env.NEXT_PUBLIC_API_URL;

      if (!API_URL) {
        throw new Error("Backend API URL is missing");
      }

      const response = await fetch(
        `${API_URL}/api/codeforces/problems`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch Codeforces questions");
      }

      const result =
        (await response.json()) as CodeforcesApiResponse;

      if (!result.success) {
        throw new Error("Codeforces API request failed");
      }

      return result.data
        .filter((problem) => problem.contestId !== undefined)
        .map((problem) => ({
          id: `${problem.contestId}-${problem.index}`,
          title: problem.name,
          slug: `${problem.contestId}-${problem.index}`,
          difficulty: typeof problem.rating === "number" && Number.isFinite(problem.rating)
            ? getDifficulty(problem.rating)
            : "Unrated",
          topics: problem.tags,
          platform: "Codeforces",
          originalUrl: `https://codeforces.com/problemset/problem/${problem.contestId}/${problem.index}`,
        }));
    })().catch((error: unknown) => {
      questionsRequest = undefined;
      throw error;
    });
  }

  return questionsRequest;
};
