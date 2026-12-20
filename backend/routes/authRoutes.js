
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const AuditLog = require("../models/AuditLog");
const SecurityAlert = require("../models/SecurityAlert");
const { protect } = require("../middleware/authMiddleware");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Record user activity
const recordLogin = async (req, email, action, status, user = null) => {
  try {
    await AuditLog.create({
      user: user ? user._id : null,
      email: email.toLowerCase(),
      action,
      status,
      ipAddress: req.ip,
      userAgent: req.get("user-agent") || "Unknown"
    });
  } catch (error) {
    console.error("Audit log error:", error.message);
  }
};

// Detect repeated failed login attempts
const recordFailedLogin = async (req, email, user = null) => {
  await recordLogin(req, email, "LOGIN_FAILED", "FAILED", user);

  const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);

  const failedAttempts = await AuditLog.countDocuments({
    email: email.toLowerCase(),
    action: "LOGIN_FAILED",
    createdAt: { $gte: tenMinutesAgo }
  });

  if (failedAttempts >= 5) {
    const existingAlert = await SecurityAlert.findOne({
      email: email.toLowerCase(),
      alertType: "REPEATED_FAILED_LOGIN",
      createdAt: { $gte: tenMinutesAgo }
    });

    if (!existingAlert) {
      await SecurityAlert.create({
        email: email.toLowerCase(),
        alertType: "REPEATED_FAILED_LOGIN",
        message: "Five or more failed login attempts detected within 10 minutes.",
        failedAttempts,
        ipAddress: req.ip,
        severity: "HIGH"
      });

      console.log("SECURITY ALERT: Repeated failed login attempts!");
    }
  }
};

// REGISTER USER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please fill all required fields"
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      email: normalizedEmail,
      password: hashedPassword
    });

    await recordLogin(
      req,
      normalizedEmail,
      "REGISTER",
      "SUCCESS",
      user
    );

    res.status(201).json({
      message: "Registration successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Registration error:", error.message);
    res.status(500).json({
      message: "Registration failed"
    });
  }
});

// LOGIN USER
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: normalizedEmail
    });

    if (!user) {
      await recordFailedLogin(req, normalizedEmail);

      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      await recordFailedLogin(req, normalizedEmail, user);

      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    await recordLogin(
      req,
      normalizedEmail,
      "LOGIN_SUCCESS",
      "SUCCESS",
      user
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({
      message: "Login failed"
    });
  }
});
// LOGOUT USER
router.post("/logout", protect, async (req, res) => {
  try {
    await recordLogin(
      req,
      req.user.email,
      "LOGOUT",
      "SUCCESS",
      req.user
    );

    res.json({
      message: "Logout successful"
    });
  } catch (error) {
    console.error("Logout error:", error.message);

    res.status(500).json({
      message: "Logout failed"
    });
  }
});
module.exports = router;
