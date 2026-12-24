
const ACCOUNTS_KEY = "nalCustomerAccounts";
const CUSTOMERS_KEY = "nalAdminCustomers";
const SESSION_KEY = "nalCustomerSession";

const signInForm = document.getElementById("signInForm");
const registerForm = document.getElementById("registerForm");

const signInTab = document.getElementById("signInTab");
const registerTab = document.getElementById("registerTab");

const authCard = document.getElementById("authCard");
const profileCard = document.getElementById("profileCard");

function getAccounts() {
  return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
}

function getCustomers() {
  return JSON.parse(localStorage.getItem(CUSTOMERS_KEY) || "[]");
}

function showSignIn() {
  signInForm.hidden = false;
  registerForm.hidden = true;
  signInTab.classList.add("active");
  registerTab.classList.remove("active");
}
function returnToPreviousPage() {
  const params = new URLSearchParams(window.location.search);
  const returnPage = params.get("return");

  if (returnPage === "checkout") {
    window.location.href = "checkout.html";
  }
}

function showRegister() {
  signInForm.hidden = true;
  registerForm.hidden = false;
  signInTab.classList.remove("active");
  registerTab.classList.add("active");
}

signInTab.addEventListener("click", showSignIn);
registerTab.addEventListener("click", showRegister);

document.getElementById("goRegister").addEventListener("click", showRegister);
document.getElementById("goSignIn").addEventListener("click", showSignIn);

function showProfile(account) {
  authCard.hidden = true;
  profileCard.hidden = false;

  document.getElementById("profileName").textContent =
    account.name.split(" ")[0];

  document.getElementById("profileFullName").textContent = account.name;
  document.getElementById("profileEmail").textContent = account.email;
  document.getElementById("profilePhone").textContent = account.phone;
}

function showAuth() {
  authCard.hidden = false;
  profileCard.hidden = true;
  showSignIn();
}

registerForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("registerEmail").value.trim().toLowerCase();
  const phone = document.getElementById("phoneNumber").value.trim();
  const password = document.getElementById("registerPassword").value;

  const accounts = getAccounts();

  if (accounts.some(account => account.email === email)) {
    document.getElementById("registerMessage").textContent =
      "An account with this email already exists.";
    return;
  }

  const newAccount = {
    id: Date.now(),
    name,
    email,
    phone,
    password,
    joined: new Date().toISOString().slice(0, 10),
    status: "Active"
  };

  accounts.push(newAccount);
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));

  // Add the new customer to the admin customer list.
  const customers = getCustomers();

  customers.push({
    id: newAccount.id,
    name: newAccount.name,
    email: newAccount.email,
    phone: newAccount.phone,
    joined: newAccount.joined,
    status: "Active"
  });

  localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(customers));

  localStorage.setItem(SESSION_KEY, String(newAccount.id));

 registerForm.reset();
returnToPreviousPage();

if (new URLSearchParams(window.location.search).get("return") !== "checkout") {
  showProfile(newAccount);
}
});

signInForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;

  const accounts = getAccounts();

  const account = accounts.find(user =>
    user.email === email && user.password === password
  );

  if (!account) {
    document.getElementById("loginMessage").textContent =
      "Incorrect email or password. Please try again.";
    return;
  }

  localStorage.setItem(SESSION_KEY, String(account.id));
  signInForm.reset();
returnToPreviousPage();

if (new URLSearchParams(window.location.search).get("return") !== "checkout") {
  showProfile(account);
}
});

document.getElementById("logoutBtn").addEventListener("click", function() {
  localStorage.removeItem(SESSION_KEY);
  showAuth();
});

// Keep a customer signed in when they return to this page.
const savedSession = localStorage.getItem(SESSION_KEY);

if (savedSession) {
  const account = getAccounts().find(user =>
    String(user.id) === savedSession
  );

  if (account) {
    showProfile(account);
  } else {
    showAuth();
  }
} else {
  showAuth();
}
