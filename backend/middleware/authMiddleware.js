const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  let token = req.headers.authorization;

  if (token) {
    try {
      token = token.split(" ")[1];
      const decoded = jwt.verify(token, "mysecretkey");
      req.user = decoded.id;
      next();
    } catch (error) {
      res.status(401).json({ message: "Not authorized" });
    }
  } else {
    res.status(401).json({ message: "No token provided" });
  }
};

module.exports = protect;