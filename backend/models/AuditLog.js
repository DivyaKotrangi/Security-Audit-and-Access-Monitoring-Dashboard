
const mongoose = require("mongoose");

const auditLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    email: {
      type: String,
      required: true,
      lowercase: true
    },

    action: {
      type: String,
      required: true,
      enum: [
        "LOGIN_SUCCESS",
        "LOGIN_FAILED",
        "REGISTER",
        "LOGOUT"
      ]
    },

    ipAddress: {
      type: String,
      default: "Unknown"
    },

    userAgent: {
      type: String,
      default: "Unknown"
    },

    status: {
      type: String,
      enum: ["SUCCESS", "FAILED"],
      required: true
    },

    details: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("AuditLog", auditLogSchema);
