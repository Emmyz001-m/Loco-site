
const CUSTOMER_KEY = "nalCustomerAccounts";

function getCustomers() {
    try {
        const accounts = JSON.parse(
            localStorage.getItem(CUSTOMER_KEY) || "[]"
        );

        return Array.isArray(accounts) ? accounts : [];
    } catch {
        return [];
    }
}

let customers = getCustomers();

function saveCustomers() {
    localStorage.setItem(
        CUSTOMER_KEY,
        JSON.stringify(customers)
    );
}



// ELEMENTS

const customerTableBody = document.getElementById("customerTableBody");
const customerSearch = document.getElementById("customerSearch");
const customerFilter = document.getElementById("customerFilter");
const customerModal = document.getElementById("customerModal");


// DATE FORMATTER

function formatCustomerDate(date) {
    if (!date) return "Not provided";

    const parsedDate = new Date(date + "T00:00:00");

    if (Number.isNaN(parsedDate.getTime())) {
        return "Not provided";
    }

    return parsedDate.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}


// DISPLAY CUSTOMERS

function displayCustomers() {

    const search = customerSearch.value.toLowerCase().trim();
    const filter = customerFilter.value;

    const filteredCustomers = customers.filter(customer => {

        const matchesSearch =
            customer.name.toLowerCase().includes(search) ||
            customer.email.toLowerCase().includes(search);

        const matchesStatus =
            filter === "all" || customer.status === filter;

        return matchesSearch && matchesStatus;
    });

    customerTableBody.innerHTML = "";

    filteredCustomers.forEach(customer => {

        const row = document.createElement("tr");

        // CUSTOMER NAME

        const customerCell = document.createElement("td");

        const customerInfo = document.createElement("div");
        customerInfo.className = "product-info";

        const avatar = document.createElement("div");
        avatar.className = "avatar";
        avatar.textContent = customer.name.charAt(0).toUpperCase();

        const name = document.createElement("span");
        name.textContent = customer.name;

        customerInfo.append(avatar, name);
        customerCell.appendChild(customerInfo);

        // EMAIL

        const emailCell = document.createElement("td");
        emailCell.textContent = customer.email;

        // PHONE

        const phoneCell = document.createElement("td");
        phoneCell.textContent = customer.phone || "Not provided";

        // DATE JOINED

        const dateCell = document.createElement("td");
        dateCell.textContent = formatCustomerDate(customer.joined);

        // STATUS

        const statusCell = document.createElement("td");

        const status = document.createElement("span");

        status.className = "status " +
            (customer.status === "Active"
                ? "active-status"
                : "draft-status");

        status.textContent = customer.status;

        statusCell.appendChild(status);

        // ACTIONS

        const actionCell = document.createElement("td");

        const actions = document.createElement("div");
        actions.className = "product-actions";

        const viewButton = document.createElement("button");
        viewButton.type = "button";
        viewButton.title = "View customer";
        viewButton.setAttribute("aria-label", "View customer");
        viewButton.innerHTML = '<i data-lucide="eye"></i>';

        viewButton.addEventListener("click", () => {
            viewCustomer(customer.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-button";
        deleteButton.title = "Remove customer";
        deleteButton.setAttribute("aria-label", "Remove customer");
        deleteButton.innerHTML = '<i data-lucide="trash-2"></i>';

        deleteButton.addEventListener("click", () => {
            deleteCustomer(customer.id);
        });

        actions.append(viewButton, deleteButton);
        actionCell.appendChild(actions);

        row.append(
            customerCell,
            emailCell,
            phoneCell,
            dateCell,
            statusCell,
            actionCell
        );

        customerTableBody.appendChild(row);
    });

    document.getElementById("emptyCustomers").hidden =
        filteredCustomers.length !== 0;

    updateCustomerStats();

    lucide.createIcons();
}


// CUSTOMER STATISTICS

function updateCustomerStats() {

    const active = customers.filter(
        customer => customer.status === "Active"
    ).length;

    const inactive = customers.filter(
        customer => customer.status === "Inactive"
    ).length;

    const now = new Date();

    const newCustomers = customers.filter(customer => {

        const joined = new Date(customer.joined + "T00:00:00");

        return !Number.isNaN(joined.getTime()) &&
            joined.getMonth() === now.getMonth() &&
            joined.getFullYear() === now.getFullYear();

    }).length;

    document.getElementById("totalCustomers").textContent =
        customers.length;

    document.getElementById("activeCustomers").textContent =
        active;

    document.getElementById("inactiveCustomers").textContent =
        inactive;

    document.getElementById("newCustomers").textContent =
        newCustomers;
}


// VIEW CUSTOMER DETAILS

function viewCustomer(id) {

    const customer = customers.find(c => c.id === id);

    if (!customer) return;

    const details = document.getElementById("customerDetails");
    details.innerHTML = "";

    const fields = [
        ["Customer ID", customer.id],
        ["Full Name", customer.name],
        ["Email Address", customer.email],
        ["Phone Number", customer.phone || "Not provided"],
        ["Date Joined", formatCustomerDate(customer.joined)],
        ["Account Status", customer.status]
    ];

    fields.forEach(([label, value]) => {

        const item = document.createElement("div");
        item.className = "detail-item";

        const heading = document.createElement("span");
        heading.textContent = label;

        const content = document.createElement("strong");
        content.textContent = value;

        item.append(heading, content);
        details.appendChild(item);
    });

    customerModal.classList.add("show");
}


// DELETE CUSTOMER


function deleteCustomer(id) {

    const confirmDelete = confirm(
        "Are you sure you want to permanently remove this customer account?"
    );

    if (!confirmDelete) return;

    customers = customers.filter(
        customer => String(customer.id) !== String(id)
    );

    saveCustomers();

    // Remove the customer's saved admin-side copy, if present.
    const legacyCustomers = JSON.parse(
        localStorage.getItem("nalAdminCustomers") || "[]"
    );

    localStorage.setItem(
        "nalAdminCustomers",
        JSON.stringify(
            legacyCustomers.filter(
                customer => String(customer.id) !== String(id)
            )
        )
    );

    // End the session if this customer is currently signed in.
    if (
        localStorage.getItem("nalCustomerSession") === String(id)
    ) {
        localStorage.removeItem("nalCustomerSession");
    }

    displayCustomers();
}


// SEARCH AND FILTER

customerSearch.addEventListener("input", displayCustomers);
customerFilter.addEventListener("change", displayCustomers);


// CLOSE MODAL

function closeCustomerModal() {
    customerModal.classList.remove("show");
}

document.getElementById("closeCustomerModal")
    .addEventListener("click", closeCustomerModal);

customerModal.addEventListener("click", event => {
    if (event.target === customerModal) {
        closeCustomerModal();
    }
});


// MOBILE SIDEBAR

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");

menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
});

document.addEventListener("click", event => {

    if (
        window.innerWidth <= 760 &&
        !sidebar.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        sidebar.classList.remove("open");
    }
});


// INITIAL DISPLAY

displayCustomers();
