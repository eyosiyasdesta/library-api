const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true, // Eyosi@x.com = eyosi@x.com
      match: [/^\S+@\S+\.\S+$/, "Invalid email"],
    },
    phone: {
      type: String, // String keeps the leading 0 📞
      required: true,
      trim: true,
      match: [/^\+?\d{9,15}$/, "Invalid phone number"],
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Member", memberSchema);
