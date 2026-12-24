
(function () {
  const ADMIN_SESSION_KEY = "nalAdminSession";

  if (sessionStorage.getItem(ADMIN_SESSION_KEY) !== "active") {
    window.location.replace("login.html");
  }
  window.adminLogout = function () {
  sessionStorage.removeItem("nalAdminSession");
  window.location.replace("login.html");
};
})();
