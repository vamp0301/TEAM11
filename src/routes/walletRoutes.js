const express = require("express");

const {
  createWallet,
  getAllWallets,
  getWalletByUser,
  addMoney,
  withdrawMoney,
} = require("../controllers/walletController");

const router = express.Router();

// Create Wallet
router.post("/", createWallet);

// Get All Wallets
router.get("/", getAllWallets);

// Get Wallet By User ID
router.get("/:userId", getWalletByUser);

// Add Money
router.patch("/:userId/add", addMoney);

// Withdraw Money
router.patch("/:userId/withdraw", withdrawMoney);

module.exports = router;