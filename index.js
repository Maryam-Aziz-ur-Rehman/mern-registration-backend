require("dotenv").config();
if (!process.env.VERCEL) {
  require("dns").setServers(["8.8.8.8", "1.1.1.1"]);
}
const express = require("express");
const cors = require("cors");
const dbMiddleware = require("./middleware/dbMiddleware");
const errorHandler = require("./middleware/errorHandler");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_URL
      ? process.env.CLIENT_URL.split(",").map((u) => u.trim())
      : "*",
  })
);

app.get("/", (req, res) => res.json({ status: "API is running" }));

app.use(dbMiddleware);          // connect to MongoDB before every API call
app.use("/api", userRoutes);    // /api/register and /api/stats
app.use(errorHandler);          // must be last

const PORT = process.env.PORT || 5000;
if (!process.env.VERCEL) {
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

module.exports = app; // Vercel uses this export
