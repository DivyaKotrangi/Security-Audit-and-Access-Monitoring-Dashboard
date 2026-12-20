
const testRepeatedLogin = async () => {
  const email = "alert-test-2026@example.com";

  for (let i = 1; i <= 5; i++) {
    const response = await fetch(
      "http://localhost:5000/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password: "WrongPassword123"
        })
      }
    );

    console.log(
      `Attempt ${i}: HTTP ${response.status}`
    );
  }

  console.log("Five failed login attempts completed.");
};

testRepeatedLogin().catch(console.error);
