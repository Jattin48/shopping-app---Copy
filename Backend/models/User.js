// models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true } // Keep simple (no hashing) for now
  },
  { timestamps: true }
);

// Prevent OverwriteModelError
module.exports = mongoose.models.User || mongoose.model("User", userSchema);
