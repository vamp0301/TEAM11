const express = require("express");

const {
  getTodaysBirthdays,
  creditBirthdayWallet,
} = require("../controllers/birthdayController");

const router = express.Router();

router.get("/today", getTodaysBirthdays);
router.patch(
  "/credit/:userId",
  creditBirthdayWallet
);
module.exports = router;