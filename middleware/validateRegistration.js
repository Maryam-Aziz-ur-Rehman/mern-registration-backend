const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

module.exports = function validateRegistration(req, res, next) {
  const { fullName, email, phone, password } = req.body;

  if (!fullName || !email || !phone || !password)
    return res.status(400).json({ message: "Please fill in all fields." });
  if (!emailRegex.test(email))
    return res.status(400).json({ message: "Enter a valid email address." });
  if (!/^[0-9+\-\s()]{7,15}$/.test(phone))
    return res.status(400).json({ message: "Enter a valid phone number." });
  if (password.length < 6)
    return res.status(400).json({ message: "Password needs at least 6 characters." });

  next();
};
