import express from "express";
import cors from "cors";
import postsRouter from "./routes/postRouter.js";
import errorHandler from "./middleware/errorHandler.js"
import "./db.js";

const app = express();

const PORT = process.env.PORT;

app.use(cors({
  origin: process.env.CLIENT_URL,
}));

app.use(express.json());

app.use("/posts", postsRouter);

app.use((req, res) => {
  res.status(404).json({ error: `${req.path} 경로는 등록되지 않았습니다.` });
})

app.use(errorHandler);

app.listen(PORT, () => {
  console.log("🚀 http://localhost:3000/");
});