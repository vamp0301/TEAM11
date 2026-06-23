const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
     enum: [
  "birthday",
  "anniversary",
  "contribution_pending",
  "contribution_received",
  "monthly_report",
  "wallet",
  "general"
],
      default: "general",
    },

    isRead: {
      type: Boolean,
      default: false,
    },

    sentAt: {
      type: Date,
      default: Date.now,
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
notificationSchema.index({
    userId: 1,
    isRead: 1
});
module.exports = mongoose.model(
  "Notification",
  notificationSchema
);