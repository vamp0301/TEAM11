const express = require("express");

const {
  createContribution,
  getAllContributions,
  getUserContributions,
  getMonthlyContributions,
  markContributionPaid,
} = require("../controllers/contributionController");

const router = express.Router();

// Create Contribution
router.post("/", createContribution);

// Get All Contributions
router.get("/", getAllContributions);

// Get Contributions By Month
router.get("/month/:month/:year", getMonthlyContributions);

// Get One User Contributions
router.get("/:userId", getUserContributions);

// Mark Contribution Paid
router.patch("/:id/pay", markContributionPaid);

module.exports = router;