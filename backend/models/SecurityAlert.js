
const mongoose = require("mongoose");

const securityAlertSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      lowercase: true
    },

    alertType: {
      type: String,
      required: true,
      default: "REPEATED_FAILED_LOGIN"
    },

    message: {
      type: String,
      required: true
    },

    failedAttempts: {
      type: Number,
      default: 5
    },

    ipAddress: {
      type: String,
      default: "Unknown"
    },

    severity: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH"],
      default: "HIGH"
    },

    status: {
      type: String,
      enum: ["OPEN", "RESOLVED"],
      default: "OPEN"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "SecurityAlert",
  securityAlertSchema
);
