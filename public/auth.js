// public/auth.js

// SIGNUP
document.getElementById("signupForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  try {
    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();
    if (!res.ok) {
      alert(data.message || "Signup failed");
      return;
    }
    alert("Signup successful! Please sign in.");
    window.location.href = "signin.html";
  } catch (err) {
    console.error("Signup error:", err);
    alert("Signup failed");
  }
});

// SIGNIN
document.getElementById("signinForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  try {
    const res = await fetch("/api/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    if (!res.ok) {
      alert(data.message || "Invalid credentials");
      return;
    }

    localStorage.setItem("userId", data.user._id);
    alert("Login successful!");
    window.location.href = "shopping.html";
  } catch (err) {
    console.error("Signin error:", err);
    alert("Signin failed");
  }
});
