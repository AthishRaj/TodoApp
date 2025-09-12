const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const token = req.header("Authorization").replace("Bearer ", "");
  if (!token) {
    return res.status(401).json({ message: "No Token,Access Denied" });
  }
  try {
    const decoded = jwt.verify(token, process.env.TOKEN_SECRET);
    req.user = decoded
    next();
  } catch (error) {
    res.status(401).json({ message: "Token Not Valid" });
  }
};

module.exports = { verifyToken };
