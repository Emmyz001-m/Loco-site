
const ORDER_KEY = "nalAdminOrders";
const CUSTOMER_KEY = "nalCustomerAccounts";
const PRODUCT_KEY = "nalAdminProducts";

const fallbackProducts = [
    { id: 1, name: "NAL Signature Oversized Tee", category: "statements", price: 25000 },
    { id: 2, name: "NAL Black Signature Tee", category: "statements", price: 25000 },
    { id: 3, name: "NAL Casual", category: "casual", price: 35000 },
    { id: 4, name: "NAL Flow Active Set", category: "active", price: 38000 },
    { id: 5, name: "NAL Performance Layer", category: "sport", price: 45000 },
    { id: 6, name: "NAL Everyday Tee", category: "casual", price: 20000 }
];

/* READ LOCAL STORAGE SAFELY */

function readData(key, fallback = []) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return data ?? fallback;
    } catch {
        return fallback;
    }
}

/* GET STORE DATA */

function getAnalyticsProducts() {
    const saved = readData(PRODUCT_KEY);

    return Array.isArray(saved) && saved.length
        ? saved
        : fallbackProducts;
}

function getAnalyticsOrders() {
    const data = readData(ORDER_KEY);
    return Array.isArray(data) ? data : [];
}

function getAnalyticsCustomers() {
    const data = readData(CUSTOMER_KEY);
    return Array.isArray(data) ? data : [];
}

/* FORMAT VALUES */

function formatMoney(value) {
    return `₦${Number(value || 0).toLocaleString("en-NG")}`;
}

function safeText(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

/* MAIN ANALYTICS FUNCTION */

function renderAnalytics() {
    const products = getAnalyticsProducts();
    const customers = getAnalyticsCustomers();
    const orders = getAnalyticsOrders();

    const totalOrderValue = orders.reduce(
        (sum, order) => sum + Number(order.total || 0),
        0
    );

    const pendingOrders = orders.filter(
        order => String(order.status || "").toLowerCase() === "pending"
    ).length;

    document.getElementById("totalProducts").textContent = products.length;
    document.getElementById("totalCustomers").textContent = customers.length;
    document.getElementById("totalOrders").textContent = orders.length;
    document.getElementById("pendingOrders").textContent = pendingOrders;

    document.getElementById("totalOrderValue").textContent =
        formatMoney(totalOrderValue);

    renderOrderStatus(orders);
    renderCategories(products);
    renderBestSellers(orders);
    renderRecentOrders(orders);
}

/* ORDERS BY STATUS */

function renderOrderStatus(orders) {
    const container = document.getElementById("orderStatusChart");

    const statuses = ["Pending", "Confirmed", "Completed", "Cancelled"];

    const counts = statuses.map(status => ({
        status,
        count: orders.filter(
            order => String(order.status || "").toLowerCase() === status.toLowerCase()
        ).length
    }));

    const max = Math.max(1, ...counts.map(item => item.count));

    container.innerHTML = counts.map(item => `
        <div class="chart-row">
            <div class="chart-label">
                <span>${item.status}</span>
                <strong>${item.count}</strong>
            </div>

            <div class="chart-track">
                <div class="chart-fill"
                    style="width:${item.count / max * 100}%">
                </div>
            </div>
        </div>
    `).join("");
}

/* PRODUCTS BY CATEGORY */

function renderCategories(products) {
    const container = document.getElementById("categoryChart");

    const categories = ["statements", "casual", "active", "sport"];

    const counts = categories.map(category => ({
        category,
        count: products.filter(
            product => String(product.category || "").toLowerCase() === category
        ).length
    }));

    const max = Math.max(1, ...counts.map(item => item.count));

    container.innerHTML = counts.map(item => `
        <div class="chart-row">
            <div class="chart-label">
                <span>${safeText(item.category)}</span>
                <strong>${item.count}</strong>
            </div>

            <div class="chart-track">
                <div class="chart-fill category-fill"
                    style="width:${item.count / max * 100}%">
                </div>
            </div>
        </div>
    `).join("");
}

/* BEST-SELLING PRODUCTS */

function renderBestSellers(orders) {
    const container = document.getElementById("bestSellers");
    const sales = {};

    orders.forEach(order => {
        (Array.isArray(order.items) ? order.items : []).forEach(item => {
            const id = String(item.productId ?? item.id ?? item.name);

            if (!sales[id]) {
                sales[id] = {
                    name: item.name || "Unnamed product",
                    quantity: 0,
                    value: 0
                };
            }

            const quantity = Number(item.quantity || 0);
            const price = Number(item.price || 0);

            sales[id].quantity += quantity;
            sales[id].value += Number(
                item.subtotal ?? (price * quantity)
            );
        });
    });

    const sorted = Object.values(sales).sort(
        (a, b) => b.quantity - a.quantity
    );

    if (!sorted.length) {
        container.innerHTML =
            '<tr><td colspan="3">No sales data available yet.</td></tr>';
        return;
    }

    container.innerHTML = sorted.slice(0, 5).map(item => `
        <tr>
            <td>${safeText(item.name)}</td>
            <td>${item.quantity}</td>
            <td>${formatMoney(item.value)}</td>
        </tr>
    `).join("");
}

/* RECENT ORDERS */

function renderRecentOrders(orders) {
    const container = document.getElementById("recentAnalyticsOrders");

    const recent = [...orders].sort(
        (a, b) => new Date(b.date || 0) - new Date(a.date || 0)
    ).slice(0, 5);

    if (!recent.length) {
        container.innerHTML =
            '<tr><td colspan="5">No orders recorded yet.</td></tr>';
        return;
    }

    container.innerHTML = recent.map(order => {
        const date = order.date
            ? new Date(order.date).toLocaleDateString("en-NG")
            : "N/A";

        return `
            <tr>
                <td>${safeText(order.id)}</td>
                <td>${safeText(order.customerName)}</td>
                <td>${safeText(date)}</td>
                <td>${safeText(order.status)}</td>
                <td>${formatMoney(order.total)}</td>
            </tr>
        `;
    }).join("");
}

/* REFRESH ANALYTICS */

const refreshButton = document.getElementById("refreshAnalytics");

if (refreshButton) {
    refreshButton.addEventListener("click", renderAnalytics);
}

/* INITIAL LOAD */

renderAnalytics();
