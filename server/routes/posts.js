import { Router } from "express";
import Post from "../models/Post.js";

const router = Router();

router.route("/")
  .get(async (req, res) => {
    try {
      const data = await Post.find();
      res.json(data);
    }
    catch (error) {
      console.error(error);

      res.status(500).json({ error: "게시글을 불러오지 못했습니다." });
    }
  })

  .post(async (req, res) => {
    try {
      const { title, content } = req.body;

      const newPost = await Post.create({ title, content });

      res.status(201).json(newPost);
    }
    catch (errer) {
      console.error(error);

      res.status(500).json({ error: "흠 못했습니다." });
    }
  });

router.route("/:id")
  .delete(async (req, res) => {
    const del = await Post.findByIdAndDelete(req.params.id);

    if (!del) {
      res.status(404).json({ error: "게시글을 찾을 수 없습니다." });
    }
    else {
      res.sendStatus(204);
    }
  })

  .put(async (req, res) => {
    const { title, content } = req.body;

    const upd = await Post.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { runValidators: true }
    );

    if (!upd) {
      res.status(404).json({ error: "게시글을 찾을 수 없습니다." });
    }
    else {
      res.sendStatus(204);
    }
  });

export default router;