
require("dotenv").config();

const testAuth = async () => {
  try {
    const email = process.env.TEST_USER_EMAIL;
    const password = process.env.TEST_USER_PASSWORD;

    if (!email || !password) {
      console.log("Please configure TEST_USER_EMAIL and TEST_USER_PASSWORD in .env");
      return;
    }

    console.log("Testing login...");

    const loginResponse = await fetch(
      "http://localhost:5000/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      }
    );

    const loginData = await loginResponse.json();

    console.log("Login status:", loginResponse.status);
    console.log("Message:", loginData.message);

    if (loginData.token) {
      console.log("SUCCESS: Login token received!");
    }
  } catch (error) {
    console.log("Test error:", error.message);
  }
};

testAuth();
