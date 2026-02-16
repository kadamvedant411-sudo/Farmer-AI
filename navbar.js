document.addEventListener("DOMContentLoaded", () => {
  const loginLink  = document.getElementById("loginLink");
  const signupLink = document.getElementById("signupLink");
  const logoutLink = document.getElementById("logoutLink");
  const logoutBtn  = document.getElementById("logoutBtn");

  const user     = localStorage.getItem("user");
  const loggedIn = localStorage.getItem("loggedIn") === "true";

  // 1️⃣  Hide Sign Up if user already signed up
  if (user && signupLink) signupLink.style.display = "none";

  // 2️⃣  Toggle Login / Logout links based on login status
  if (loggedIn) {
    if (loginLink)  loginLink.style.display  = "none";
    if (signupLink) signupLink.style.display = "none";
    if (logoutLink) logoutLink.style.display = "inline-block";
  } else {
    if (loginLink)  loginLink.style.display  = "inline-block";
    if (signupLink) signupLink.style.display = "inline-block";
    if (logoutLink) logoutLink.style.display = "none";
  }

  // 3️⃣  Handle Logout click
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.removeItem("loggedIn");
      window.location.href = "login.html";
    });
  }
});
