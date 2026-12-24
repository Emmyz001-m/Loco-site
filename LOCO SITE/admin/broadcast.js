
const CUSTOMER_KEY = "nalAdminCustomers";
const BROADCAST_KEY = "nalAdminBroadcasts";

const broadcastForm = document.getElementById("broadcastForm");
const customerSelection = document.getElementById("customerSelection");
const customerCheckboxes = document.getElementById("customerCheckboxes");

function getCustomers() {
  return JSON.parse(localStorage.getItem(CUSTOMER_KEY) || "[]");
}

function getBroadcasts() {
  return JSON.parse(localStorage.getItem(BROADCAST_KEY) || "[]");
}

function getSelectedCustomers() {
  const customers = getCustomers();

  const recipientType = document.querySelector(
    'input[name="recipientType"]:checked'
  ).value;

  if (recipientType === "all") {
    return customers;
  }

  if (recipientType === "active") {
    return customers.filter(customer => customer.status === "Active");
  }

  const selectedIds = [
    ...customerCheckboxes.querySelectorAll(
      'input[type="checkbox"]:checked'
    )
  ].map(input => String(input.value));

  return customers.filter(customer =>
    selectedIds.includes(String(customer.id))
  );
}

function renderCustomerChoices() {
  const customers = getCustomers();

  if (!customers.length) {
    customerCheckboxes.innerHTML =
      "<p>No registered customers are available yet.</p>";
    return;
  }

  customerCheckboxes.innerHTML = customers.map(customer => `
    <label class="customer-choice">
      <input
        type="checkbox"
        value="${customer.id}"
        class="broadcast-customer"
      >
      <span>
        ${escapeHTML(customer.name)} — ${escapeHTML(customer.email)}
      </span>
    </label>
  `).join("");

  customerCheckboxes.querySelectorAll("input").forEach(input => {
    input.addEventListener("change", updateRecipientSummary);
  });
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function updateRecipientSummary() {
  const selected = getSelectedCustomers();

  document.getElementById("recipientCount").textContent =
    selected.length;

  document.getElementById("recipientSummaryText").textContent =
    selected.length
      ? selected.map(customer => customer.email).join(", ")
      : "No customers selected.";
}

document.querySelectorAll('input[name="recipientType"]').forEach(radio => {
  radio.addEventListener("change", () => {
    customerSelection.hidden = radio.value !== "selected";
    updateRecipientSummary();
  });
});

document.getElementById("previewEmail").addEventListener("click", () => {
  const subject = document.getElementById("emailSubject").value.trim();
  const message = document.getElementById("emailMessage").value.trim();

  if (!subject || !message) {
    alert("Please enter an email subject and message first.");
    return;
  }

  const recipients = getSelectedCustomers();

  if (!recipients.length) {
    alert("Please select at least one customer.");
    return;
  }

  document.getElementById("previewSubject").textContent = subject;

  document.getElementById("previewRecipients").textContent =
    `${recipients.length} recipient(s) selected`;

  document.getElementById("previewBody").textContent = message;

  document.getElementById("previewOverlay").hidden = false;
});

document.getElementById("closePreview").addEventListener("click", () => {
  document.getElementById("previewOverlay").hidden = true;
});

document.getElementById("previewOverlay").addEventListener("click", event => {
  if (event.target.id === "previewOverlay") {
    event.currentTarget.hidden = true;
  }
});

broadcastForm.addEventListener("submit", event => {
  event.preventDefault();

  const subject = document.getElementById("emailSubject").value.trim();
  const message = document.getElementById("emailMessage").value.trim();
  const recipients = getSelectedCustomers();

  if (!recipients.length) {
    alert("Please select at least one customer.");
    return;
  }

  const broadcast = {
    id: Date.now(),
    subject,
    message,
    recipients: recipients.map(customer => ({
      name: customer.name,
      email: customer.email
    })),
    recipientCount: recipients.length,
    status: "Draft",
    createdAt: new Date().toISOString()
  };

  const broadcasts = getBroadcasts();
  broadcasts.unshift(broadcast);

  localStorage.setItem(BROADCAST_KEY, JSON.stringify(broadcasts));

  document.getElementById("broadcastFeedback").textContent =
    `Broadcast saved as a draft for ${recipients.length} customer(s). No emails have been sent.`;

  broadcastForm.reset();
  customerSelection.hidden = true;

  renderCustomerChoices();
  updateRecipientSummary();
  renderBroadcastHistory();
});

function renderBroadcastHistory() {
  const container = document.getElementById("broadcastHistory");
  const broadcasts = getBroadcasts();

  if (!broadcasts.length) {
    container.innerHTML = "<p>No broadcasts saved yet.</p>";
    return;
  }

  container.innerHTML = broadcasts.slice(0, 5).map(broadcast => `
    <div class="history-item">
      <strong>${escapeHTML(broadcast.subject)}</strong>
      <span>
        ${broadcast.recipientCount} recipients · Draft ·
        ${new Date(broadcast.createdAt).toLocaleDateString()}
      </span>
    </div>
  `).join("");
}

renderCustomerChoices();
updateRecipientSummary();
renderBroadcastHistory();
