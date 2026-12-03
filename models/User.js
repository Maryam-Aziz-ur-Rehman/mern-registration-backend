const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    interest: { type: String, default: "General" },
    password: { type: String, required: true }, // bcrypt hash, never plain text
  },
  { timestamps: true } // adds createdAt and updatedAt
);

module.exports = mongoose.models.User || mongoose.model("User", userSchema);
