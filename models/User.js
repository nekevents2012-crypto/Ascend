const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 3,
      maxlength: 32
    },
    passwordHash: {
      type: String,
      required: true
    },
    isAdmin: {
      type: Boolean,
      default: false
    },
    dailyLimit: {
      type: Number,
      default: 20
    },
    isActive: {
      type: Boolean,
      default: true
    },
    messagesToday: {
      type: Number,
      default: 0
    },
    lastResetDate: {
      type: String,
      default: () => new Date().toISOString().slice(0, 10)
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);