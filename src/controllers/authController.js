const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const sendResponse = require("../utils/sendResponse");

/**
 * Signup
 */
exports.signup = async (req, res, next) => {
  try {

    const {
      name,
      email,
      password,
      age,
      dob,
      address,
    } = req.body;

    const existingUser = await User.findOne({
      email,
      isDeleted: false,
    });

    if (existingUser) {
      return sendResponse(
        res,
        400,
        false,
        "Email already exists"
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      age,
      dob,
      address,
      authProvider: "local",
    });

    return sendResponse(
      res,
      201,
      true,
      "Signup successful",
      user
    );

  } catch (error) {
    next(error);
  }
};

/**
 * Login
 */
exports.login = async (req, res, next) => {
  try {

    const { email, password } = req.body;

    const user = await User.findOne({
      email,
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

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return sendResponse(
        res,
        401,
        false,
        "Invalid credentials"
      );
    }

    const token = jwt.sign(
      {
        userId: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    return sendResponse(
      res,
      200,
      true,
      "Login successful",
      {
        token,
        user,
      }
    );

  } catch (error) {
    next(error);
  }
};