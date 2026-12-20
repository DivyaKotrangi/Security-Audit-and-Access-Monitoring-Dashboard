
require("dotenv").config();

const testAdmin = async () => {
  try {
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD
      })
    });

    const data = await response.json();

    console.log("Status:", response.status);
    console.log("Message:", data.message);

    if (data.token) {
      console.log("Admin login successful!");
      console.log("Role:", data.user.role);

      const statsResponse = await fetch(
        "http://localhost:5000/api/admin/stats",
        {
          headers: {
            Authorization: `Bearer ${data.token}`
          }
        }
      );

      console.log("Dashboard status:", statsResponse.status);
      console.log(
        "Dashboard statistics:",
        await statsResponse.json()
      );
    }
  } catch (error) {
    console.log("Test failed:", error.message);
  }
};

testAdmin();
