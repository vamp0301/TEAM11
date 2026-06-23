const Wallet = require("../models/Wallet");
const Transaction = require("../models/Transaction");
const crypto = require("crypto");
const User = require("../models/User");
const sendResponse = require("../utils/sendResponse");

exports.getTodaysBirthdays = async (req, res, next) => {
  try {

    const today = new Date();

    const day = today.getDate();

    const month = today.toLocaleString("default", {
      month: "long",
    });

    const birthdayPattern = `${day} ${month}`;

    const users = await User.find({
      isDeleted: false,
    });

    const birthdayUsers = users.filter((user) => {
      return (
        user.dob &&
        user.dob.toLowerCase() === birthdayPattern.toLowerCase()
      );
    });

    return sendResponse(
      res,
      200,
      true,
      "Today's birthdays fetched successfully",
      birthdayUsers
    );

  } catch (error) {
    next(error);
  }
};
exports.creditBirthdayWallet = async (req, res, next) => {
  try {

    const currentYear = new Date().getFullYear();

    const birthdayUser = await User.findById(req.params.userId);

    if (!birthdayUser) {
      return sendResponse(
        res,
        404,
        false,
        "User not found"
      );
    }

    // Prevent duplicate credit
    if (
      birthdayUser.lastBirthdayCreditYear === currentYear
    ) {
      return sendResponse(
        res,
        400,
        false,
        "Birthday credit already given this year"
      );
    }

    // Calculate family pool
    const contributors = await User.countDocuments({
      contributorStatus: true,
      isDeleted: false,
    });

    const birthdayAmount = contributors * 400;

    // Find wallet
    const wallet = await Wallet.findOne({
      userId: birthdayUser._id,
      isDeleted: false,
    });

    if (!wallet) {
      return sendResponse(
        res,
        404,
        false,
        "Wallet not found"
      );
    }

    // Lock for 7 days
    const unlockDate = new Date();
    unlockDate.setDate(unlockDate.getDate() + 7);

    wallet.availableAmount += birthdayAmount;
    wallet.totalReceived += birthdayAmount;
    wallet.status = "locked";
    wallet.unlockDate = unlockDate;

    await wallet.save();

    // Create transaction
    await Transaction.create({
      transactionId: crypto.randomUUID(),
      userId: birthdayUser._id,
      type: "credit",
      amount: birthdayAmount,
      paymentMethod: "UPI",
      transactionType: "birthday_credit",
      remarks: "Birthday credit",
    });

    // Update user
    birthdayUser.lastBirthdayCreditYear =
      currentYear;

    await birthdayUser.save();

    return sendResponse(
      res,
      200,
      true,
      "Birthday amount credited successfully",
      wallet
    );

  } catch (error) {
    next(error);
  }
};