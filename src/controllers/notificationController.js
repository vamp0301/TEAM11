const mongoose = require("mongoose");

const Notification = require("../models/Notification");
const User = require("../models/User");
const sendResponse = require("../utils/sendResponse");


// ================= CREATE NOTIFICATION =================
exports.createNotification = async (req, res, next) => {
  try {

    const {
      userId,
      title,
      message,
      type,
    } = req.body;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return sendResponse(
        res,
        400,
        false,
        "Invalid user ID"
      );
    }

    const user = await User.findOne({
      _id: userId,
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

    const notification = await Notification.create({
      userId,
      title,
      message,
      type,
    });

    return sendResponse(
      res,
      201,
      true,
      "Notification created successfully",
      notification
    );

  } catch (error) {
    next(error);
  }
};


// ================= GET ALL =================
exports.getAllNotifications = async (req, res, next) => {
  try {

    const notifications = await Notification.find({
      isDeleted: false,
    }).populate("userId", "name");

    return sendResponse(
      res,
      200,
      true,
      "Notifications fetched successfully",
      notifications
    );

  } catch (error) {
    next(error);
  }
};


// ================= USER NOTIFICATIONS =================
exports.getUserNotifications = async (req, res, next) => {
  try {

    if (!mongoose.Types.ObjectId.isValid(req.params.userId)) {
      return sendResponse(
        res,
        400,
        false,
        "Invalid user ID"
      );
    }

    const notifications = await Notification.find({
      userId: req.params.userId,
      isDeleted: false,
    });

    return sendResponse(
      res,
      200,
      true,
      "User notifications fetched successfully",
      notifications
    );

  } catch (error) {
    next(error);
  }
};


// ================= MARK READ =================
exports.markAsRead = async (req, res, next) => {
  try {

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return sendResponse(
        res,
        400,
        false,
        "Invalid notification ID"
      );
    }

    const notification = await Notification.findOneAndUpdate(
      {
        _id: req.params.id,
        isDeleted: false,
      },
      {
        isRead: true,
      },
      {
        new: true,
      }
    );

    if (!notification) {
      return sendResponse(
        res,
        404,
        false,
        "Notification not found"
      );
    }

    return sendResponse(
      res,
      200,
      true,
      "Notification marked as read",
      notification
    );

  } catch (error) {
    next(error);
  }
};


// ================= SOFT DELETE =================
exports.deleteNotification = async (req, res, next) => {
  try {

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return sendResponse(
        res,
        400,
        false,
        "Invalid notification ID"
      );
    }

    const notification = await Notification.findOneAndUpdate(
      {
        _id: req.params.id,
      },
      {
        isDeleted: true,
      },
      {
        new: true,
      }
    );

    if (!notification) {
      return sendResponse(
        res,
        404,
        false,
        "Notification not found"
      );
    }

    return sendResponse(
      res,
      200,
      true,
      "Notification deleted successfully"
    );

  } catch (error) {
    next(error);
  }
};