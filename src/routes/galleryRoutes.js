const express = require("express");

const {
  createImage,
  getAllImages,
  getImagesByCategory,
  deleteImage,
} = require("../controllers/galleryController");

const router = express.Router();

router.post("/", createImage);

router.get("/", getAllImages);

router.get(
  "/category/:category",
  getImagesByCategory
);

router.delete("/:id", deleteImage);

module.exports = router;