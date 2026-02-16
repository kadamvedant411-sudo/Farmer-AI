window.addEventListener("DOMContentLoaded", () => {

  const user = JSON.parse(localStorage.getItem("user")) || {};
  const display = document.getElementById("displayDetails");
  const status = document.getElementById("statusMsg");

  function renderDetails() {
    display.innerHTML = `
      <p><strong>Name:</strong> ${user.name || "-"}</p>
      <p><strong>Email:</strong> ${user.email || "-"}</p>
      <p><strong>Phone:</strong> ${user.phone || "-"}</p>
      <p><strong>Address:</strong> ${user.address || "-"}</p>
      <p><strong>Land Size:</strong> ${user.landSize || "-"} acres</p>
    `;
  }

  renderDetails();

  document.getElementById("myDetailsForm")
    .addEventListener("submit", e => {

      e.preventDefault();

      user.address = document.getElementById("address").value;
      user.landSize = document.getElementById("landSize").value;

      localStorage.setItem("user", JSON.stringify(user));

      renderDetails();

      status.textContent = "✅ Details saved successfully!";
    });

});
