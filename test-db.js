require("dotenv").config();
const mongoose = require("mongoose");

async function test() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connected to MongoDB");
    console.log("Database:", mongoose.connection.name);
    await mongoose.disconnect();
    console.log("Disconnected cleanly.");
  } catch (err) {
    console.error("❌ Failed:", err.message);
    process.exit(1);
  }
}

test();