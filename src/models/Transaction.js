const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    transactionId: {
      type: String,
      required: true,
      unique: true, // Automatically creates an index
      trim: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Money direction
    type: {
      type: String,
      enum: ["credit", "debit"],
      required: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    paymentMethod: {
      type: String,
      enum: ["UPI", "Cash", "Bank Transfer", "Razorpay"],
      default: "UPI",
    },

    transactionType: {
      type: String,
      enum: [
        "contribution",
        "withdrawal",
        "refund",
        "birthday_credit",
        "extra_contribution",
      ],
      default: "contribution",
    },

    status: {
      type: String,
      enum: ["success", "failed", "pending"],
      default: "success",
    },

    remarks: {
      type: String,
      default: "",
      trim: true,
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

// Fast lookup of all transactions of a user
transactionSchema.index({ userId: 1 });

module.exports = mongoose.model(
  "Transaction",
  transactionSchema
);