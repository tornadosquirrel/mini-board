import { Router } from "express";
import { posts } from "../db.js";

const router = Router();

posts.map(post => post._id.toString())

router.route("/")
  .get(async (req, res) => {
    const data = await posts.find().toArray();

    const converted = data.map(post => ({
      id: post._id.toString(),
      ...post
    }));

    res.json(converted);
  })

  .post(async (req, res) => {
    const { title, content } = req.body;

    const newPost = { title, content };

    const data = await posts.insertOne(newPost);
    res.status(201).json(data);
  });

router.route("/:id")
  .delete(async (req, res) => {
    const id = req.params.id;
    const index = posts.findIndex(post => post.id === id);

    if (index === -1) {
      res.status(404).json({ error: "게시글을 찾을 수 없습니다." });
    }
    else {
      posts.splice(index, 1);
      res.sendStatus(204);
    }
  })

  .put((req, res) => {
    const id = req.params.id;
    const { title, content } = req.body;
    const index = posts.findIndex(post => post.id === id);

    if (index === -1) {
      res.status(404).json({ error: "게시글을 찾을 수 없습니다." });
    }
    else {
      posts.splice(index, 1, { ...posts[index], title, content });
      res.sendStatus(204);
    }
  });

export default router;