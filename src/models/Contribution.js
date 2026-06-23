const mongoose = require("mongoose");

const contributionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    month: {
  type: String,
  required: true,
},

    year: {
      type: Number,
      required: true,
    },

    amount: {
      type: Number,
      required: true,
      default: 400,
      min: 0,
    },

    contributionType: {
      type: String,
      enum: ["normal", "extra"],
      default: "normal",
    },

    status: {
      type: String,
      enum: ["paid", "pending"],
      default: "pending",
    },

    paymentDate: {
      type: Date,
      default: null,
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
contributionSchema.index({
    userId: 1,
    month: 1,
    year: 1
});
module.exports = mongoose.model("Contribution", contributionSchema);