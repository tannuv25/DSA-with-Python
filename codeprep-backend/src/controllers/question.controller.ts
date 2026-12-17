
import { Request, Response } from "express";
import prisma from "../config/db.js";

export const getAllQuestions = async (
    req: Request,
    res: Response
) => {
    try {
        const { difficulty } = req.query;

        const questions = await prisma.question.findMany({
            where: difficulty
                ? {
                    difficulty: String(difficulty),
                }
                : {},
        });

        res.status(200).json({
            success: true,
            total: questions.length,
            data: questions,
        });
    } catch (error) {
        console.error("Error fetching questions:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch questions",
        });
    }
};
