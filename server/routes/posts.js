import { Router } from "express";
import { ObjectId } from "mongodb";
import "../db.js";
import Post from "../models/Post.js";

const router = Router();

router.route("/")
  .get(async (req, res) => {
    const data = await posts.find().toArray();

    const converted = data.map(({ _id, ...rest }) => ({
      id: _id.toString(),
      ...rest
    }));

    res.json(converted);
  })

  .post(async (req, res) => {
    const { title, content } = req.body;

    const newPost = { title, content };

    await posts.insertOne(newPost);

    const { _id, ...rest } = newPost;

    res.status(201).json({
      id: _id.toString(),
      ...rest
    });
  });

router.route("/:id")
  .delete(async (req, res) => {
    const id = new ObjectId(req.params.id);
    const del = await posts.deleteOne({ _id: id });

    if (del.deletedCount === 0) {
      res.status(404).json({ error: "게시글을 찾을 수 없습니다." });
    }
    else {
      res.sendStatus(204);
    }
  })

  .put(async (req, res) => {
    const id = new ObjectId(req.params.id);
    const { title, content } = req.body;

    const upd = await posts.updateOne({ _id: id }, { $set: { title: title, content: content } })

    if (upd.matchedCount === 0) {
      res.status(404).json({ error: "게시글을 찾을 수 없습니다." });
    }
    else {
      res.sendStatus(204);
    }
  });

export default router;