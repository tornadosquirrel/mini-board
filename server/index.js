import express from "express";
import cors from "cors";
import postsRouter from "./routes/postRouter.js";
import errorHandler from "./middleware/errorHandler.js"
import "./db.js";

const app = express();

const PORT = 3000;

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

app.use("/posts", postsRouter);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log("🚀 http://localhost:3000/");
});