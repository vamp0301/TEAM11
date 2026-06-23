require("dotenv").config();

// IMPORTANT: Load Passport Strategy FIRST
require("./config/passport");
require("./cron/birthdayCron");
const app = require("./app");
const connectDB = require("./config/db");


const PORT = process.env.PORT || 5010;

const startServer = async () => {
  try {
    // Connect Database
    await connectDB();

    // Start Server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

  } catch (error) {

    console.error(
      "❌ Server startup failed:",
      error.message
    );

    process.exit(1);
  }
};

startServer();