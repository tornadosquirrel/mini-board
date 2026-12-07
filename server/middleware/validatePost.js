function validatePost(req, res, next) {
  const { title, content } = req.body;

  if (typeof title !== "string") {
    return res.status(400).json({
      error: "제목은 문자열이어야 합니다."
    });
  }

  if (content !== undefined && typeof content !== "string") {
    return res.status(400).json({
      error: "내용은 문자열이어야 합니다."
    })
  }

  next();
}

export default validatePost;