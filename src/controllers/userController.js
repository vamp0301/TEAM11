const mongoose = require("mongoose");
const User = require("../models/User");
const sendResponse = require("../utils/sendResponse");
const validateUser = require("../validators/userValidator");

// ================= CREATE USER =================
exports.createUser = async (req, res, next) => {
  try {
    const validation = validateUser(req.body);

    if (!validation.isValid) {
      return sendResponse(
        res,
        400,
        false,
        validation.errors
      );
    }

    // Duplicate phone check
    if (req.body.phoneNumber) {
      const existingPhone = await User.findOne({
        phoneNumber: req.body.phoneNumber,
        isDeleted: false,
      });

      if (existingPhone) {
        return sendResponse(
          res,
          400,
          false,
          "Phone number already exists"
        );
      }
    }

    // Duplicate email check
    if (req.body.email) {
      const existingEmail = await User.findOne({
        email: req.body.email,
        isDeleted: false,
      });

      if (existingEmail) {
        return sendResponse(
          res,
          400,
          false,
          "Email already exists"
        );
      }
    }

    const user = await User.create(req.body);

    return sendResponse(
      res,
      201,
      true,
      "User created successfully",
      user
    );

  } catch (error) {
    next(error);
  }
};

// ================= GET ALL USERS =================
exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({
      isDeleted: false,
    });

    return sendResponse(
      res,
      200,
      true,
      "Users fetched successfully",
      users
    );

  } catch (error) {
    next(error);
  }
};

// ================= GET USER BY ID =================
exports.getUserById = async (req, res, next) => {
  try {

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return sendResponse(
        res,
        400,
        false,
        "Invalid user ID"
      );
    }

    const user = await User.findOne({
      _id: req.params.id,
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

    return sendResponse(
      res,
      200,
      true,
      "User fetched successfully",
      user
    );

  } catch (error) {
    next(error);
  }
};

// ================= UPDATE USER =================
exports.updateUser = async (req, res, next) => {
  try {

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return sendResponse(
        res,
        400,
        false,
        "Invalid user ID"
      );
    }

    const user = await User.findOneAndUpdate(
      {
        _id: req.params.id,
        isDeleted: false,
      },
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!user) {
      return sendResponse(
        res,
        404,
        false,
        "User not found"
      );
    }

    return sendResponse(
      res,
      200,
      true,
      "User updated successfully",
      user
    );

  } catch (error) {
    next(error);
  }
};

// ================= SOFT DELETE USER =================
exports.deactivateUser = async (req, res, next) => {
  try {

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return sendResponse(
        res,
        400,
        false,
        "Invalid user ID"
      );
    }

    const user = await User.findOneAndUpdate(
      {
        _id: req.params.id,
        isDeleted: false,
      },
      {
        isActive: false,
        isDeleted: true,
      },
      {
        new: true,
      }
    );

    if (!user) {
      return sendResponse(
        res,
        404,
        false,
        "User not found"
      );
    }

    return sendResponse(
      res,
      200,
      true,
      "User deactivated successfully",
      user
    );

  } catch (error) {
    next(error);
  }
};