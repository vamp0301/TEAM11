const express = require("express");
const passport = require("passport");
const jwt = require("jsonwebtoken");

const {
  signup,
  login,
} = require("../controllers/authController");

const router = express.Router();


// ================= LOCAL AUTH =================

// Signup
router.post("/signup", signup);

// Login
router.post("/login", login);


// ================= GOOGLE AUTH =================

// Redirect user to Google
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);


// Google callback
router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
  }),
  (req, res) => {
    try {

      const token = jwt.sign(
        {
          userId: req.user._id,
          role: req.user.role,
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "7d",
        }
      );

      // Convert mongoose document to plain object
      const user = req.user.toObject();

      // Remove sensitive fields
      delete user.password;
      delete user.googleId;
      delete user.__v;

      return res.status(200).json({
        success: true,
        message: "Google login successful",
        token,
        data: user,
      });

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: "Google authentication failed",
      });

    }
  }
);

module.exports = router;