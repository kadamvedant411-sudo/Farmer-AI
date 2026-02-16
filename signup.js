document.getElementById("signupForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Prevent default form submission

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirm").value;

  // Check if passwords match
  if (password !== confirm) {
    alert("Passwords do not match!");
    return;
  }

  // Save user to localStorage
  localStorage.setItem("user", JSON.stringify({ name, email, phone, password }));
  localStorage.setItem("loggedIn", "true");

  alert("Signup successful!");
  window.location.href = "login.html"; // Redirect to login page
});
