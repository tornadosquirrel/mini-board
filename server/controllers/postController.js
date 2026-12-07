import Post from "../models/Post.js";

export async function getPosts(req, res) {
  const data = await Post.find();
  res.json(data);
}

export async function createPost(req, res) {
  const { title, content } = req.body;

  const newPost = await Post.create({ title, content });

  res.status(201).json(newPost);
}

export async function deletePost(req, res) {
  const del = await Post.findByIdAndDelete(req.params.id);

  if (!del) {
    res.status(404).json({ error: "게시글을 찾을 수 없습니다." });
  }
  else {
    res.sendStatus(204);
  }
}

export async function editPost(req, res) {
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
}