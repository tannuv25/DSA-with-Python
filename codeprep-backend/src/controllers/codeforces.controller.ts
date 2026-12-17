
import { Request, Response } from "express";
import { fetchCodeforcesProblems } from "../services/codeforces.service.js";

export const getCodeforcesProblems = async (
  req: Request,
  res: Response
) => {
  try {
    const problems = await fetchCodeforcesProblems();

    res.status(200).json({
      success: true,
      total: problems.length,
      data: problems.slice(0, 20),
    });
  } catch (error) {
    console.error("Codeforces API Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch Codeforces problems",
    });
  }
};
