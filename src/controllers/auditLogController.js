const AuditLog = require("../models/AuditLog");
const sendResponse = require("../utils/sendResponse");


// ================= GET ALL LOGS =================
exports.getAllLogs = async (req, res, next) => {
  try {

    const logs = await AuditLog.find({
      isDeleted: false,
    })
      .populate("performedBy", "name")
      .sort({ createdAt: -1 });

    return sendResponse(
      res,
      200,
      true,
      "Audit logs fetched successfully",
      logs
    );

  } catch (error) {
    next(error);
  }
};


// ================= GET LOGS BY ENTITY =================
exports.getLogsByEntity = async (req, res, next) => {
  try {

    const logs = await AuditLog.find({
      entityType: req.params.entityType,
      isDeleted: false,
    });

    return sendResponse(
      res,
      200,
      true,
      "Entity logs fetched successfully",
      logs
    );

  } catch (error) {
    next(error);
  }
};