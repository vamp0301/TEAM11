const express = require("express");

const {
  getDashboardSummary,
  getPendingMembers,
  getMonthlyReport,
} = require("../controllers/dashboardController");

const router = express.Router();

router.get("/summary", getDashboardSummary);

router.get("/pending-members", getPendingMembers);

router.get(
  "/monthly-report/:month/:year",
  getMonthlyReport
);

module.exports = router;