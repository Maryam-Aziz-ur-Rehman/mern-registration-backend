// Runs last: catches anything thrown inside routes
module.exports = function errorHandler(err, req, res, next) {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Something went wrong. Try again." });
};
