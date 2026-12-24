
// DEMO LOGIN ONLY.
// Change these values to your preferred demo credentials.
// Do not use this method for real production security.

const ADMIN_USERNAME = "LOCOPIO";
const ADMIN_PASSWORD = "lp1234";

const ADMIN_SESSION_KEY = "nalAdminSession";

if (sessionStorage.getItem(ADMIN_SESSION_KEY) === "active") {
  window.location.replace("dashboard.html");
}

document.getElementById("adminLoginForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const username = document.getElementById("adminUsername").value.trim();
  const password = document.getElementById("adminPassword").value;
  const message = document.getElementById("loginMessage");

  if (
    username === ADMIN_USERNAME &&
    password === ADMIN_PASSWORD
  ) {
    sessionStorage.setItem(ADMIN_SESSION_KEY, "active");
    window.location.href = "dashboard.html";
  } else {
    message.textContent = "Incorrect username or password. Please try again.";
  }
});
