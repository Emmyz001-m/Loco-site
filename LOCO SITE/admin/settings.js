
const STORE_KEY = "nalStoreSettings";
const PROFILE_KEY = "nalAdminProfile";
const NOTIFICATION_KEY = "nalAdminNotifications";

function readSettings(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function saveSettings(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function loadStoreSettings() {
  const settings = readSettings(STORE_KEY, {
    name: "NOTAM A LIFESTYLE",
    tagline: "A lifestyle brand.",
    email: "",
    phone: "",
    whatsapp: "2348000000000",
    currency: "NGN"
  });

  document.getElementById("storeName").value = settings.name;
  document.getElementById("storeTagline").value = settings.tagline;
  document.getElementById("storeEmail").value = settings.email;
  document.getElementById("storePhone").value = settings.phone;
  document.getElementById("whatsappNumber").value = settings.whatsapp;
  document.getElementById("storeCurrency").value = settings.currency;
}

function loadAdminProfile() {
  const profile = readSettings(PROFILE_KEY, {
    name: "NAL Administrator",
    email: ""
  });

  document.getElementById("adminDisplayName").value = profile.name;
  document.getElementById("adminContactEmail").value = profile.email;
}

function loadNotifications() {
  const settings = readSettings(NOTIFICATION_KEY, {
    customers: true,
    orders: true,
    broadcasts: true
  });

  document.getElementById("newCustomerNotifications").checked =
    settings.customers;

  document.getElementById("newOrderNotifications").checked =
    settings.orders;

  document.getElementById("broadcastNotifications").checked =
    settings.broadcasts;
}

document.getElementById("storeSettingsForm").addEventListener("submit", event => {
  event.preventDefault();

  const settings = {
    name: document.getElementById("storeName").value.trim(),
    tagline: document.getElementById("storeTagline").value.trim(),
    email: document.getElementById("storeEmail").value.trim(),
    phone: document.getElementById("storePhone").value.trim(),
    whatsapp: document.getElementById("whatsappNumber").value.trim(),
    currency: document.getElementById("storeCurrency").value
  };

  saveSettings(STORE_KEY, settings);

  document.getElementById("storeSettingsMessage").textContent =
    "Store information saved successfully in this browser.";
});

document.getElementById("adminProfileForm").addEventListener("submit", event => {
  event.preventDefault();

  const profile = {
    name: document.getElementById("adminDisplayName").value.trim(),
    email: document.getElementById("adminContactEmail").value.trim()
  };

  saveSettings(PROFILE_KEY, profile);

  document.getElementById("adminProfileMessage").textContent =
    "Admin profile details saved.";
});

document.getElementById("notificationForm").addEventListener("submit", event => {
  event.preventDefault();

  const settings = {
    customers: document.getElementById("newCustomerNotifications").checked,
    orders: document.getElementById("newOrderNotifications").checked,
    broadcasts: document.getElementById("broadcastNotifications").checked
  };

  saveSettings(NOTIFICATION_KEY, settings);

  document.getElementById("notificationMessage").textContent =
    "Notification preferences saved.";
});

document.getElementById("passwordForm").addEventListener("submit", event => {
  event.preventDefault();

  document.getElementById("passwordMessage").textContent =
    "Password changes are not enabled in this browser-only demo. We'll connect this to secure admin authentication when we build the backend.";
});

loadStoreSettings();
loadAdminProfile();
loadNotifications();
