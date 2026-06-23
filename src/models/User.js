const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    nickname: {
      type: String,
      default: null,
    },

    age: {
      type: Number,
      required: true,
    },

    dob: {
      type: String,
      required: true,
    },

    address: {
      type: String,
      required: true,
    },

    profilePhoto: {
      type: String,
      default: "",
    },

    contributorStatus: {
      type: Boolean,
      default: true,
    },

    isChild: {
      type: Boolean,
      default: false,
    },

    role: {
      type: String,
      enum: ["admin", "member"],
      default: "member",
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },

    phoneNumber: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },

    email: {
      type: String,
      unique: true,
      sparse: true,
      lowercase: true,
      trim: true,
    },

    gender: {
      type: String,
      enum: ["male", "female", "other"],
      default: "other",
    },

    relationship: {
      type: String,
      default: "Cousin",
    },

    // Google OAuth fields
    googleId: {
      type: String,
      default: null,
    },

    authProvider: {
      type: String,
      enum: ["local", "google"],
      default: "local",
    },

    profilePicture: {
      type: String,
      default: "",
    },

    // Local authentication password
    password: {
      type: String,
      default: null,
    },
    lastBirthdayCreditYear: {
  type: Number,
  default: null,
},
  },
  {
    timestamps: true,
  }
);


// ================= INDEXES =================
userSchema.index({ name: 1 });
userSchema.index({ role: 1 });


// ================= HIDE SENSITIVE DATA =================
userSchema.methods.toJSON = function () {
  const user = this.toObject();

  delete user.password;
  delete user.googleId;
  delete user.__v;

  return user;
};


module.exports = mongoose.model("User", userSchema);