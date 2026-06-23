const cron = require("node-cron");
const crypto = require("crypto");

const User = require("../models/User");
const Wallet = require("../models/Wallet");
const Transaction = require("../models/Transaction");

cron.schedule("0 0 * * *", async () => {
  try {

    console.log("🎂 Running birthday cron...");

    const today = new Date();

    const day = today.getDate();

    const month = today.toLocaleString("default", {
      month: "long",
    });

    const birthdayPattern = `${day} ${month}`;

    const currentYear = today.getFullYear();

    const birthdayUsers = await User.find({
      dob: birthdayPattern,
      isDeleted: false,
    });

    for (const user of birthdayUsers) {

      if (
        user.lastBirthdayCreditYear === currentYear
      ) {
        continue;
      }

      const contributors = await User.countDocuments({
        contributorStatus: true,
        isDeleted: false,
      });

      const birthdayAmount = contributors * 400;

      const wallet = await Wallet.findOne({
        userId: user._id,
        isDeleted: false,
      });

      if (!wallet) continue;

      const unlockDate = new Date();
      unlockDate.setDate(unlockDate.getDate() + 7);

      wallet.availableAmount += birthdayAmount;
      wallet.totalReceived += birthdayAmount;
      wallet.status = "locked";
      wallet.unlockDate = unlockDate;

      await wallet.save();

      await Transaction.create({
        transactionId: crypto.randomUUID(),
        userId: user._id,
        type: "credit",
        amount: birthdayAmount,
        paymentMethod: "UPI",
        transactionType: "birthday_credit",
        remarks: "Automatic birthday credit",
      });

      user.lastBirthdayCreditYear = currentYear;

      await user.save();

      console.log(`✅ Birthday credited to ${user.name}`);
    }

  } catch (error) {

    console.error(
      "❌ Birthday Cron Error:",
      error.message
    );
  }
});