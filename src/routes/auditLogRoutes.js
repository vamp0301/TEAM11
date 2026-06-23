const express = require("express");

const {
  getAllLogs,
  getLogsByEntity,
} = require("../controllers/auditLogController");

const router = express.Router();

router.get("/", getAllLogs);

router.get("/:entityType", getLogsByEntity);

module.exports = router;