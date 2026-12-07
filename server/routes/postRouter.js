import { Router } from "express";
import Post from "../models/Post.js";
import validatePost from "../middleware/validatePost.js";

const router = Router();

router.route("/")
  .get(async (req, res) => {
    const data = await Post.find();
    res.json(data);
  })

  .post(validatePost, async (req, res) => {
    const { title, content } = req.body;

    const newPost = await Post.create({ title, content });

    res.status(201).json(newPost);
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

  .put(validatePost, async (req, res) => {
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