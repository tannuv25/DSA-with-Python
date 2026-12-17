
import { Router } from "express";
import { getCodeforcesProblems } from "../controllers/codeforces.controller.js";

const router = Router();

router.get("/problems", getCodeforcesProblems);

export default router;
