const express = require("express");

const {
  createAnniversary,
  getAllAnniversaries,
  getTodaysAnniversaries,
  deleteAnniversary,
} = require("../controllers/anniversaryController");

const router = express.Router();

router.post("/", createAnniversary);

router.get("/", getAllAnniversaries);

router.get("/today", getTodaysAnniversaries);

router.delete("/:id", deleteAnniversary);

module.exports = router;