const express = require("express");

const {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deactivateUser,
} = require("../controllers/userController");

const router = express.Router();

router.post("/", createUser);

router.get("/", getAllUsers);

router.get("/:id", getUserById);

router.put("/:id", updateUser);

router.patch("/:id/deactivate", deactivateUser);

module.exports = router;