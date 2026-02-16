document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Prevent default submission

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const user = JSON.parse(localStorage.getItem("user"));

  if (user && user.email === email && user.password === password) {
    localStorage.setItem("loggedIn", "true");
    alert("Login successful!");
    window.location.href = "homepg.html"; // Correct file name
  } else {
    alert("Invalid email or password");
  }
});
