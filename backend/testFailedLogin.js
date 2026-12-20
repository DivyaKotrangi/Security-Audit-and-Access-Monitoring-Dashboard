
const testFailedLogin = async () => {
  try {
    const response = await fetch(
      "http://localhost:5000/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: "demo@example.com",
          password: "WrongPassword123"
        })
      }
    );

    const result = await response.json();

    console.log("Status:", response.status);
    console.log("Response:", result);
  } catch (error) {
    console.log("Test error:", error.message);
  }
};

testFailedLogin();
