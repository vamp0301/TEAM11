const User = require("../models/User");
const Contribution = require("../models/Contribution");
const Wallet = require("../models/Wallet");
const sendResponse = require("../utils/sendResponse");

/**
 * Dashboard Summary
 */
exports.getDashboardSummary = async (req, res, next) => {
  try {

    const totalMembers = await User.countDocuments({
      isDeleted: false,
    });

    const activeMembers = await User.countDocuments({
      isDeleted: false,
      isActive: true,
    });

    const totalContributionAmount = await Contribution.aggregate([
      {
        $match: {
          isDeleted: false,
          status: "paid",
        },
      },
      {
        $group: {
          _id: null,
          total: {
            $sum: "$amount",
          },
        },
      },
    ]);

    const totalWalletBalance = await Wallet.aggregate([
      {
        $match: {
          isDeleted: false,
        },
      },
      {
        $group: {
          _id: null,
          total: {
            $sum: "$availableAmount",
          },
        },
      },
    ]);

    const totalWithdrawn = await Wallet.aggregate([
      {
        $match: {
          isDeleted: false,
        },
      },
      {
        $group: {
          _id: null,
          total: {
            $sum: "$totalWithdrawn",
          },
        },
      },
    ]);

    return sendResponse(
      res,
      200,
      true,
      "Dashboard summary fetched successfully",
      {
        totalMembers,
        activeMembers,
        totalContributionAmount:
          totalContributionAmount[0]?.total || 0,

        totalWalletBalance:
          totalWalletBalance[0]?.total || 0,

        totalWithdrawn:
          totalWithdrawn[0]?.total || 0,
      }
    );

  } catch (error) {
    next(error);
  }
};

/**
 * Pending Members
 */
exports.getPendingMembers = async (req, res, next) => {
  try {

    const pendingMembers = await Contribution.find({
      status: "pending",
      isDeleted: false,
    }).populate("userId", "name nickname");

    return sendResponse(
      res,
      200,
      true,
      "Pending members fetched successfully",
      pendingMembers
    );

  } catch (error) {
    next(error);
  }
};

/**
 * Monthly Report
 */
exports.getMonthlyReport = async (req, res, next) => {
  try {

    const { month, year } = req.params;

    const paidMembers = await Contribution.countDocuments({
      month,
      year,
      status: "paid",
      isDeleted: false,
    });

    const pendingMembers = await Contribution.countDocuments({
      month,
      year,
      status: "pending",
      isDeleted: false,
    });

    const totalCollected = await Contribution.aggregate([
      {
        $match: {
          month,
          year: Number(year),
          status: "paid",
          isDeleted: false,
        },
      },
      {
        $group: {
          _id: null,
          total: {
            $sum: "$amount",
          },
        },
      },
    ]);

    return sendResponse(
      res,
      200,
      true,
      "Monthly report fetched successfully",
      {
        month,
        year,
        paidMembers,
        pendingMembers,
        totalCollected:
          totalCollected[0]?.total || 0,
      }
    );

  } catch (error) {
    next(error);
  }
};