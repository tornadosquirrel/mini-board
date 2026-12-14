function handleOtherMethods(allowedMethods) {
  return function (req, res) {
    res.set("Allow", allowedMethods);
    res.status(405).json({ error: `${req.method} 메서드는 지원하지 않습니다.` });
  }
}

export default handleOtherMethods;