const mongoose = require("mongoose");
const crypto = require("crypto");

const Transaction = require("../models/Transaction");
const User = require("../models/User");
const sendResponse = require("../utils/sendResponse");

/**
 * Create Transaction
 */
exports.createTransaction = async (req, res, next) => {
  try {
    const {
      userId,
      type,
      amount,
      paymentMethod,
      transactionType,
      remarks,
    } = req.body;

    // Validate User ID
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return sendResponse(
        res,
        400,
        false,
        "Invalid user ID"
      );
    }

    // Check User Exists
    const user = await User.findOne({
      _id: userId,
      isDeleted: false,
    });

    if (!user) {
      return sendResponse(
        res,
        404,
        false,
        "User not found"
      );
    }

    const transaction = await Transaction.create({
      transactionId: crypto.randomUUID(),
      userId,
      type,
      amount,
      paymentMethod,
      transactionType,
      remarks,
    });

    return sendResponse(
      res,
      201,
      true,
      "Transaction created successfully",
      transaction
    );

  } catch (error) {
    next(error);
  }
};

/**
 * Get All Transactions
 */
exports.getAllTransactions = async (req, res, next) => {
  try {

    const transactions = await Transaction.find({
      isDeleted: false,
    }).populate("userId", "name nickname");

    return sendResponse(
      res,
      200,
      true,
      "Transactions fetched successfully",
      transactions
    );

  } catch (error) {
    next(error);
  }
};

/**
 * Get Transactions By User
 */
exports.getUserTransactions = async (req, res, next) => {
  try {

    if (!mongoose.Types.ObjectId.isValid(req.params.userId)) {
      return sendResponse(
        res,
        400,
        false,
        "Invalid user ID"
      );
    }

    const transactions = await Transaction.find({
      userId: req.params.userId,
      isDeleted: false,
    });

    return sendResponse(
      res,
      200,
      true,
      "User transactions fetched successfully",
      transactions
    );

  } catch (error) {
    next(error);
  }
};