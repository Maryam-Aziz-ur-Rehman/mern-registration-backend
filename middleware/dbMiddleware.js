const connectDB = require("../config/db");

module.exports = async function dbMiddleware(req, res, next) {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error("DB error:", err.message);
    res.status(500).json({ message: "Database connection failed", error: err.message });
  }
};
