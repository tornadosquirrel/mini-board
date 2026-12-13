function errorHandler(err, req, res, next) {

  if (err.name === "ValidationError") {
    const errorMessage = Object.values(err.errors).map(i => i.message).join(" / ")
    res.status(400).json({ error: errorMessage })
  }
  else if (err.name === "CastError") {
    res.status(400).json({ error: "데이터 형식이 올바르지 않습니다." })
  }
  else if (err.type === "entity.parse.failed") {
    res.status(400).json({ error: "요청 본문 파싱 실패" })
  }
  else {
    console.error(err);
    res.status(500).json({ error: "문제가 발생했습니다." });
  }
}

export default errorHandler;