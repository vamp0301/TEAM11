const mongoose = require("mongoose");

const walletSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    lockedAmount: {
      type: Number,
      default: 0,
      min: 0,
    },

    availableAmount: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalReceived: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalWithdrawn: {
      type: Number,
      default: 0,
      min: 0,
    },

    extraContributionAmount: {
      type: Number,
      default: 0,
      min: 0,
    },

    unlockDate: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      enum: ["locked", "available"],
      default: "locked",
    },

    lastWithdrawalDate: {
      type: Date,
      default: null,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Wallet", walletSchema);