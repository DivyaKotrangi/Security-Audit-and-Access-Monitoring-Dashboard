
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = process.env.ADMIN_EMAIL;
    const name = process.env.ADMIN_NAME;
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !name || !password) {
      throw new Error("Please configure ADMIN_EMAIL, ADMIN_NAME and ADMIN_PASSWORD in backend/.env");
    }

    if (password.length < 8) {
      throw new Error("Admin password must contain at least 8 characters");
    }

    const existingAdmin = await User.findOne({
      email: email.toLowerCase()
    });

    if (existingAdmin) {
      existingAdmin.role = "admin";
      await existingAdmin.save();
      console.log("Existing account updated to admin.");
    } else {
      const hashedPassword = await bcrypt.hash(password, 12);

      await User.create({
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        role: "admin"
      });

      console.log("Admin account created successfully.");
    }
  } catch (error) {
    console.error("Admin setup failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
