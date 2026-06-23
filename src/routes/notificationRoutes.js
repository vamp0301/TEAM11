const express = require("express");

const {
  createNotification,
  getAllNotifications,
  getUserNotifications,
  markAsRead,
  deleteNotification,
} = require("../controllers/notificationController");

const router = express.Router();

router.post("/", createNotification);

router.get("/", getAllNotifications);

router.get("/:userId", getUserNotifications);

router.patch("/:id/read", markAsRead);

router.delete("/:id", deleteNotification);

module.exports = router;