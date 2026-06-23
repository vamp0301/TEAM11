const mongoose = require("mongoose");

const Gallery = require("../models/Gallery");
const sendResponse = require("../utils/sendResponse");


// ================= CREATE IMAGE =================
exports.createImage = async (req, res, next) => {
  try {

    const image = await Gallery.create(req.body);

    return sendResponse(
      res,
      201,
      true,
      "Image uploaded successfully",
      image
    );

  } catch (error) {
    next(error);
  }
};


// ================= GET ALL IMAGES =================
exports.getAllImages = async (req, res, next) => {
  try {

    const images = await Gallery.find({
      isDeleted: false,
    }).populate("uploadedBy", "name");

    return sendResponse(
      res,
      200,
      true,
      "Images fetched successfully",
      images
    );

  } catch (error) {
    next(error);
  }
};


// ================= GET IMAGES BY CATEGORY =================
exports.getImagesByCategory = async (req, res, next) => {
  try {

    const images = await Gallery.find({
      category: req.params.category,
      isDeleted: false,
    });

    return sendResponse(
      res,
      200,
      true,
      "Category images fetched successfully",
      images
    );

  } catch (error) {
    next(error);
  }
};


// ================= DELETE IMAGE =================
exports.deleteImage = async (req, res, next) => {
  try {

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return sendResponse(
        res,
        400,
        false,
        "Invalid image ID"
      );
    }

    const image = await Gallery.findOneAndUpdate(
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

    if (!image) {
      return sendResponse(
        res,
        404,
        false,
        "Image not found"
      );
    }

    return sendResponse(
      res,
      200,
      true,
      "Image deleted successfully"
    );

  } catch (error) {
    next(error);
  }
};