const express = require("express");
const cors = require("cors");
const passport = require("passport");

const userRoutes = require("./routes/userRoutes");
const contributionRoutes = require("./routes/contributionRoutes");
const walletRoutes = require("./routes/walletRoutes");
const transactionRoutes = require("./routes/transactionRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const authRoutes = require("./routes/authRoutes");
const birthdayRoutes = require("./routes/birthdayRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");
const anniversaryRoutes = require("./routes/anniversaryRoutes");
const galleryRoutes = require("./routes/galleryRoutes");
const auditLogRoutes = require("./routes/auditLogRoutes");
const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(passport.initialize());

// Routes
app.use("/api/users", userRoutes);
app.use("/api/contributions", contributionRoutes);
app.use("/api/wallets", walletRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/birthday", birthdayRoutes);
app.use( "/api/notifications",notificationRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/audit-logs", auditLogRoutes);
// Health Check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "TEAM11 Backend Running 🚀",
  });
});

// Error Middleware (always last)
app.use(errorMiddleware);

module.exports = app;