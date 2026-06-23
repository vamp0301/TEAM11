const mongoose = require("mongoose");

const gallerySchema = new mongoose.Schema(
  {
    imageUrl: {
      type: String,
      required: true,
      trim: true,
    },

    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      default: "",
      trim: true,
    },

    caption: {
      type: String,
      default: "",
      trim: true,
    },

    category: {
      type: String,
      enum: [
        "birthday",
        "anniversary",
        "family",
        "general"
      ],
      default: "general",
    },

    eventDate: {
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

gallerySchema.index({
  uploadedBy: 1,
  category: 1,
});

module.exports = mongoose.model(
  "Gallery",
  gallerySchema
);