
const express = require("express");

const User = require("../models/User");
const AuditLog = require("../models/AuditLog");
const SecurityAlert = require("../models/SecurityAlert");

const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Dashboard statistics
router.get("/stats", protect, authorize("admin"), async (req, res) => {
  try {
    const [
      totalUsers,
      successfulLogins,
      failedLogins,
      openAlerts
    ] = await Promise.all([
      User.countDocuments(),
      AuditLog.countDocuments({ action: "LOGIN_SUCCESS" }),
      AuditLog.countDocuments({ action: "LOGIN_FAILED" }),
      SecurityAlert.countDocuments({ status: "OPEN" })
    ]);

    res.json({
      totalUsers,
      successfulLogins,
      failedLogins,
      openAlerts
    });
  } catch (error) {
    res.status(500).json({ message: "Unable to load statistics" });
  }
});

// View audit logs
router.get("/audit-logs", protect, authorize("admin"), async (req, res) => {
  try {
    const logs = await AuditLog.find()
      .sort({ createdAt: -1 })
      .limit(100)
      .populate("user", "name email");

    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: "Unable to load audit logs" });
  }
});

// View security alerts
router.get("/security-alerts", protect, authorize("admin"), async (req, res) => {
  try {
    const alerts = await SecurityAlert.find()
      .sort({ createdAt: -1 })
      .limit(100);

    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: "Unable to load security alerts" });
  }
});

module.exports = router;
