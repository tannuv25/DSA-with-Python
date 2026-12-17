
import "dotenv/config";
import express from "express";
import cors from "cors";
import prisma from "./config/db.js";

import questionRoutes from "./routes/question.routes.js";
import codeforcesRoutes from "./routes/codeforces.routes.js";

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://codeprep-tawny.vercel.app",
    ],
  })
);

app.use(express.json());

app.use("/api/questions", questionRoutes);
app.use("/api/codeforces", codeforcesRoutes);



app.get("/", (req, res) => {
  res.send("CodePrep Backend is running!");
});

app.get("/db-test", async (req, res) => {
  try {
    const count = await prisma.question.count();

    res.json({
      message: "Database connected successfully!",
      totalQuestions: count,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Database connection failed",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
