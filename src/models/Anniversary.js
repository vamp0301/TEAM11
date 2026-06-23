const mongoose = require("mongoose");

const anniversarySchema = new mongoose.Schema(
  {
    husbandName: {
      type: String,
      required: true,
      trim: true,
    },

    wifeName: {
      type: String,
      required: true,
      trim: true,
    },

    anniversaryDate: {
      type: String,
      required: true,
    },

    cakeBudget: {
      type: Number,
      default: 0,
      min: 0,
    },

    notes: {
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

module.exports = mongoose.model(
  "Anniversary",
  anniversarySchema
);