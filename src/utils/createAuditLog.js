const AuditLog = require("../models/AuditLog");

const createAuditLog = async ({
  action,
  performedBy = null,
  entityType,
  entityId = null,
  details = "",
}) => {

  await AuditLog.create({
    action,
    performedBy,
    entityType,
    entityId,
    details,
  });

};

module.exports = createAuditLog;