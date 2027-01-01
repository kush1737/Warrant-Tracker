const jwt = require("jsonwebtoken");
require("dotenv").config();
const SECRET = process.env.JWT_SECRET;

module.exports = function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: "Login required" });
  try {
    req.userId = jwt.verify(header.split(" ")[1], SECRET).id;
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired session" });
  }
};