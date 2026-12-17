
interface CodeforcesProblem {
  contestId?: number;
  index: string;
  name: string;
  type: string;
  rating?: number;
  tags: string[];
}

interface CodeforcesResponse {
  status: string;
  result: {
    problems: CodeforcesProblem[];
  };
}

export const fetchCodeforcesProblems = async () => {
  const response = await fetch(
    "https://codeforces.com/api/problemset.problems"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch Codeforces API");
  }

  const data =
    (await response.json()) as CodeforcesResponse;

  if (data.status !== "OK") {
    throw new Error("Codeforces API returned an error");
  }

  return data.result.problems;
};
