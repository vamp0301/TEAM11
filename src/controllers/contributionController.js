const Wallet = require("../models/Wallet");
const Transaction = require("../models/Transaction");
const crypto = require("crypto");
const mongoose = require("mongoose");
const Contribution = require("../models/Contribution");
const User = require("../models/User");
const sendResponse = require("../utils/sendResponse");

/**
 * Create a new contribution
 */
exports.createContribution = async (req, res, next) => {
  try {
    const { userId, month, year, amount, contributionType } = req.body;

    // Validate User ID
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return sendResponse(
        res,
        400,
        false,
        "Invalid user ID"
      );
    }

    // Check user exists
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

    const contribution = await Contribution.create({
      userId,
      month,
      year,
      amount: amount || 400,
      contributionType: contributionType || "normal",
    });

    return sendResponse(
      res,
      201,
      true,
      "Contribution created successfully",
      contribution
    );

  } catch (error) {
    next(error);
  }
};
/**
 *  Get All Contributions
 */
 exports.getAllContributions = async (req, res, next) => {
  try {

    const contributions = await Contribution.find({
      isDeleted: false,
    }).populate("userId", "name nickname");

    return sendResponse(
      res,
      200,
      true,
      "Contributions fetched successfully",
      contributions
    );

  } catch (error) {
    next(error);
  }
};
/**
 * Get Contributions of One User
 */
exports.getUserContributions = async (req, res, next) => {
  try {

    if (!mongoose.Types.ObjectId.isValid(req.params.userId)) {
      return sendResponse(
        res,
        400,
        false,
        "Invalid user ID"
      );
    }

    const contributions = await Contribution.find({
      userId: req.params.userId,
      isDeleted: false,
    });

    return sendResponse(
      res,
      200,
      true,
      "User contributions fetched successfully",
      contributions
    );

  } catch (error) {
    next(error);
  }
};
/**
 * Get Contributions By Month
 */
exports.getMonthlyContributions = async (req, res, next) => {
  try {

    const contributions = await Contribution.find({
      month: req.params.month,
      year: req.params.year,
      isDeleted: false,
    }).populate("userId", "name nickname");

    return sendResponse(
      res,
      200,
      true,
      "Monthly contributions fetched successfully",
      contributions
    );

  } catch (error) {
    next(error);
  }
};
/**
 * Mark Contribution Paid
 */
exports.markContributionPaid = async (req, res, next) => {
  try {

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return sendResponse(
        res,
        400,
        false,
        "Invalid contribution ID"
      );
    }

    const contribution = await Contribution.findOne({
      _id: req.params.id,
      isDeleted: false,
    });

    if (!contribution) {
      return sendResponse(
        res,
        404,
        false,
        "Contribution not found"
      );
    }

    if (contribution.status === "paid") {
      return sendResponse(
        res,
        400,
        false,
        "Contribution already paid"
      );
    }

    // Mark contribution paid
    contribution.status = "paid";
    contribution.paymentDate = new Date();

    await contribution.save();

    // Update wallet
    await Wallet.findOneAndUpdate(
      {
        userId: contribution.userId,
        isDeleted: false,
      },
      {
        $inc: {
          availableAmount: contribution.amount,
          totalReceived: contribution.amount,
        },
      }
    );

    // Create transaction automatically
    await Transaction.create({
      transactionId: crypto.randomUUID(),
      userId: contribution.userId,
      type: "credit",
      amount: contribution.amount,
      paymentMethod: "UPI",
      transactionType: "contribution",
      remarks: `${contribution.month} ${contribution.year} contribution`,
    });

    return sendResponse(
      res,
      200,
      true,
      "Contribution marked as paid and wallet updated",
      contribution
    );

  } catch (error) {
    next(error);
  }
};