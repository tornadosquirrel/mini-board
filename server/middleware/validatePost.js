function validatePost(req, res, next) {
  const isJson = req.is("application/json");

  if (isJson === false) {
    return res.status(415).json({ error: "지원하지 않는 형식입니다." });
  }
  if (isJson === null) {
    return res.status(400).json({ error: "요청 본문이 없습니다." });
  }
  if (typeof req.body !== "object" || req.body === null || Array.isArray(req.body)) {
    return res.status(400).json({ error: "요청 본문은 객체여야 합니다." });
  }

  const { title, content } = req.body;

  if (typeof title !== "string") {
    return res.status(400).json({ error: "제목은 문자열이어야 합니다." });
  }
  if (content !== undefined && typeof content !== "string") {
    return res.status(400).json({ error: "내용은 문자열이어야 합니다." })
  }

  next();
}

export default validatePost;