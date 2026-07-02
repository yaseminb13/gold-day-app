const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: "user" }, // admin / user
    approved: { type: Boolean, default: false },
    // Altın günü: her üyenin yılda bir günü var (ay + gün)
    goldMonth: { type: Number, min: 1, max: 12, required: true },
    goldDay: { type: Number, min: 1, max: 31, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
