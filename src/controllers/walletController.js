const mongoose = require("mongoose");
const Wallet = require("../models/Wallet");
const User = require("../models/User");
const sendResponse = require("../utils/sendResponse");

/**
 * Create Wallet
 */
exports.createWallet = async (req, res, next) => {
  try {
    const { userId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return sendResponse(res, 400, false, "Invalid user ID");
    }

    const user = await User.findOne({
      _id: userId,
      isDeleted: false,
    });

    if (!user) {
      return sendResponse(res, 404, false, "User not found");
    }

    const existingWallet = await Wallet.findOne({
      userId,
      isDeleted: false,
    });

    if (existingWallet) {
      return sendResponse(res, 400, false, "Wallet already exists");
    }

    const wallet = await Wallet.create({
      userId,
    });

    return sendResponse(
      res,
      201,
      true,
      "Wallet created successfully",
      wallet
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Get All Wallets
 */
exports.getAllWallets = async (req, res, next) => {
  try {
    const wallets = await Wallet.find({
      isDeleted: false,
    }).populate("userId", "name nickname");

    return sendResponse(
      res,
      200,
      true,
      "Wallets fetched successfully",
      wallets
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Get Wallet By User ID
 */
exports.getWalletByUser = async (req, res, next) => {
  try {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return sendResponse(res, 400, false, "Invalid user ID");
    }

    const wallet = await Wallet.findOne({
      userId,
      isDeleted: false,
    }).populate("userId", "name nickname");

    if (!wallet) {
      return sendResponse(res, 404, false, "Wallet not found");
    }

    return sendResponse(
      res,
      200,
      true,
      "Wallet fetched successfully",
      wallet
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Add Money
 */
exports.addMoney = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const { amount } = req.body;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return sendResponse(res, 400, false, "Invalid user ID");
    }

    const wallet = await Wallet.findOne({
      userId,
      isDeleted: false,
    });

    if (!wallet) {
      return sendResponse(res, 404, false, "Wallet not found");
    }

    wallet.availableAmount += amount;
    wallet.totalReceived += amount;

    await wallet.save();

    return sendResponse(
      res,
      200,
      true,
      "Money added successfully",
      wallet
    );
  } catch (error) {
    next(error);
  }
};

/**
 * Withdraw Money
 */
exports.withdrawMoney = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const { amount } = req.body;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return sendResponse(res, 400, false, "Invalid user ID");
    }

    const wallet = await Wallet.findOne({
      userId,
      isDeleted: false,
    });

    if (!wallet) {
      return sendResponse(res, 404, false, "Wallet not found");
    }

    if (wallet.availableAmount < amount) {
      return sendResponse(
        res,
        400,
        false,
        "Insufficient balance"
      );
    }

    wallet.availableAmount -= amount;
    wallet.totalWithdrawn += amount;
    wallet.lastWithdrawalDate = new Date();

    await wallet.save();

    return sendResponse(
      res,
      200,
      true,
      "Money withdrawn successfully",
      wallet
    );
  } catch (error) {
    next(error);
  }
};