const express = require("express");

const {
  createTransaction,
  getAllTransactions,
  getUserTransactions,
} = require("../controllers/transactionController");

const router = express.Router();

// Create Transaction
router.post("/", createTransaction);

// Get All Transactions
router.get("/", getAllTransactions);

// Get User Transactions
router.get("/:userId", getUserTransactions);

module.exports = router;