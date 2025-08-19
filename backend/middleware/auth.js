const jwt = require("jsonwebtoken");
const JWT_SECRET = "your_jwt_secret_key";

function authenticateToken(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Access token required" });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: "Invalid token" });
    req.user = user;
    next();
  });
}

function authorizeAdmin(req, res, next) {
  if (req.user?.role === "admin") {
    next();
  } else {
    return res.status(403).json({ error: "Access denied: Admins only" });
  }
}

module.exports = { authenticateToken, authorizeAdmin };
