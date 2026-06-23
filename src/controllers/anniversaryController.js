const mongoose = require("mongoose");

const Anniversary = require("../models/Anniversary");
const sendResponse = require("../utils/sendResponse");


// ================= CREATE =================
exports.createAnniversary = async (req, res, next) => {
  try {

    const anniversary = await Anniversary.create(req.body);

    return sendResponse(
      res,
      201,
      true,
      "Anniversary created successfully",
      anniversary
    );

  } catch (error) {
    next(error);
  }
};


// ================= GET ALL =================
exports.getAllAnniversaries = async (req, res, next) => {
  try {

    const anniversaries = await Anniversary.find({
      isDeleted: false,
    });

    return sendResponse(
      res,
      200,
      true,
      "Anniversaries fetched successfully",
      anniversaries
    );

  } catch (error) {
    next(error);
  }
};


// ================= TODAY'S ANNIVERSARIES =================
exports.getTodaysAnniversaries = async (req, res, next) => {
  try {

    const today = new Date();

    const day = today.getDate();

    const month = today.toLocaleString(
      "default",
      { month: "long" }
    );

    const pattern = `${day} ${month}`;

    const anniversaries = await Anniversary.find({
      anniversaryDate: pattern,
      isDeleted: false,
    });

    return sendResponse(
      res,
      200,
      true,
      "Today's anniversaries fetched successfully",
      anniversaries
    );

  } catch (error) {
    next(error);
  }
};


// ================= SOFT DELETE =================
exports.deleteAnniversary = async (req, res, next) => {
  try {

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return sendResponse(
        res,
        400,
        false,
        "Invalid anniversary ID"
      );
    }

    const anniversary =
      await Anniversary.findOneAndUpdate(
        {
          _id: req.params.id,
          isDeleted: false,
        },
        {
          isDeleted: true,
        },
        {
          new: true,
        }
      );

    if (!anniversary) {
      return sendResponse(
        res,
        404,
        false,
        "Anniversary not found"
      );
    }

    return sendResponse(
      res,
      200,
      true,
      "Anniversary deleted successfully"
    );

  } catch (error) {
    next(error);
  }
};