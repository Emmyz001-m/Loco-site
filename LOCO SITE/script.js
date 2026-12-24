
/* =========================================
   NAL PRODUCT STORAGE
========================================= */

const PRODUCT_STORAGE_KEY = "nalAdminProducts";

const initialProducts = [
  {
    id: 1,
    name: "NAL Signature Oversized Tee",
    category: "statements",
    price: 25000,
    image: "images/pic1.jpeg",
    description: "A signature NOTAM piece built for presence and effortless styling.",
    sizes: ["S", "M", "L", "XL"],
    status: "Active"
  },
  {
    id: 2,
    name: "NAL Black Signature Tee",
    category: "statements",
    price: 25000,
    image: "images/pic2.jpeg",
    description: "A black statement tee with understated gold branding, designed for effortless everyday style.",
    sizes: ["S", "M", "L", "XL"],
    status: "Active"
  },
  {
    id: 3,
    name: "NAL Flow Active Set",
    category: "active",
    price: 38000,
    image: "images/pic4.jpeg",
    description: "Flexible activewear for movement, recovery and daily flow.",
    sizes: ["S", "M", "L"],
    status: "Active"
  },
  {
    id: 4,
    name: "NAL Performance Layer",
    category: "sport",
    price: 45000,
    image: "images/pic3.jpeg",
    description: "A technical training layer designed for power and speed.",
    sizes: ["M", "L", "XL"],
    status: "Active"
  },
  {
    id: 5,
    name: "NAL Casual",
    category: "casual",
    price: 35000,
    image: "images/pic5.jpeg",
    description: "A black NAL casual tee with understated gold branding, designed for effortless everyday style.",
    sizes: ["S", "M", "L", "XL"],
    status: "Active"
  },
  {
    id: 6,
    name: "NAL Everyday Tee",
    category: "casual",
    price: 20000,
    image: "images/pic6.jpeg",
    description: "A black NAL casual tee with understated gold branding, designed for effortless everyday style.",
    sizes: ["S", "M", "L", "XL"],
    status: "Active"
  }
];


// Convert admin image paths into main website image paths.
function normalizeImagePath(image) {
  if (!image) return "";

  image = String(image).trim();

  if (
    image.startsWith("http://") ||
    image.startsWith("https://") ||
    image.startsWith("data:")
  ) {
    return image;
  }

  return image.replace(/^(\.\.\/)+/, "");
}


// Load products saved by the admin panel.
function loadProducts() {
  try {
    const saved = localStorage.getItem(PRODUCT_STORAGE_KEY);

    const productList = saved === null
      ? null
      : JSON.parse(saved);

    // Restore the original products if storage is missing,
    // invalid, or contains an empty array.
    if (!Array.isArray(productList) || productList.length === 0) {
      return initialProducts.map(product => ({ ...product }));
    }

    return productList.map(product => ({
      ...product,
      id: Number(product.id),
      price: Number(product.price),
      image: normalizeImagePath(product.image),
      sizes: Array.isArray(product.sizes) && product.sizes.length
        ? product.sizes
        : ["M"],
      status: product.status || "Active"
    }));

  } catch (error) {
    console.error("Unable to load NAL products:", error);

    return initialProducts.map(product => ({ ...product }));
  }
}


let products = loadProducts();


/* =========================================
   GENERAL HELPERS
========================================= */

const money = n =>
  `₦${Number(n || 0).toLocaleString("en-NG")}`;

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}


/* =========================================
   CUSTOMER AND CART STORAGE
========================================= */

const ACCOUNT_KEY = "nalCustomerAccounts";
const SESSION_KEY = "nalCustomerSession";
const GUEST_CART_KEY = "nalGuestCart";
const LEGACY_CART_KEY = "nalCart";
const ORDERS_KEY = "nalAdminOrders";


function readStoredArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch (error) {
    console.error(`Unable to read ${key}:`, error);
    return [];
  }
}


function getSignedInCustomer() {
  const sessionId = localStorage.getItem(SESSION_KEY);

  if (!sessionId) return null;

  const accounts = readStoredArray(ACCOUNT_KEY);

  return accounts.find(
    customer => String(customer.id) === String(sessionId)
  ) || null;
}


function getCartKey() {
  const customer = getSignedInCustomer();

  return customer
    ? `nalCart_${customer.id}`
    : GUEST_CART_KEY;
}


function getCart() {
  const cartKey = getCartKey();

  let cart;

  try {
    cart = JSON.parse(localStorage.getItem(cartKey) || "null");
  } catch (error) {
    cart = null;
  }

  // Migrate the old cart into the guest cart.
  if (cart === null && cartKey === GUEST_CART_KEY) {
    cart = readStoredArray(LEGACY_CART_KEY);

    localStorage.setItem(GUEST_CART_KEY, JSON.stringify(cart));
    localStorage.removeItem(LEGACY_CART_KEY);
  }

  // Move the guest cart into the signed-in customer's cart.
  if (cart === null && cartKey !== GUEST_CART_KEY) {
    cart = readStoredArray(GUEST_CART_KEY);

    localStorage.setItem(cartKey, JSON.stringify(cart));
    localStorage.removeItem(GUEST_CART_KEY);
  }

  return Array.isArray(cart) ? cart : [];
}


function saveCart(cart) {
  localStorage.setItem(getCartKey(), JSON.stringify(cart));
  updateCartCount();
}


/* =========================================
   CART COUNT AND FLOATING CART
========================================= */

function updateCartCount() {
  const cart = getCart();

  const count = cart.reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0
  );

  const total = cart.reduce((sum, item) => {
    const product = products.find(
      p => Number(p.id) === Number(item.id)
    );

    return sum + (
      product
        ? product.price * Number(item.quantity || 0)
        : 0
    );
  }, 0);

  document.querySelectorAll("#cart-count").forEach(element => {
    element.textContent = count;
  });

  const floatingCount = document.getElementById("floating-cart-count");
  const floatingTotal = document.getElementById("floating-cart-total");

  if (floatingCount) floatingCount.textContent = count;
  if (floatingTotal) floatingTotal.textContent = money(total);
}


function createFloatingCart() {
  if (document.getElementById("floating-cart")) return;

  document.body.insertAdjacentHTML("beforeend", `
    <a href="checkout.html" id="floating-cart" class="floating-cart">
      <span class="floating-cart-icon">🛍</span>

      <span class="floating-cart-details">
        <strong>YOUR CART</strong>

        <small>
          <span id="floating-cart-count">0</span> items ·
          <span id="floating-cart-total">₦0</span>
        </small>
      </span>

      <span class="floating-cart-arrow">→</span>
    </a>
  `);

  updateCartCount();
}


/* =========================================
   ADD TO CART
========================================= */

function addToCart(id, size = "M", quantity = 1) {
  const product = products.find(
    p => Number(p.id) === Number(id)
  );

  if (!product || product.status === "Draft") {
    alert("This product is currently unavailable.");
    return;
  }

  const cart = getCart();

  const existing = cart.find(
    item =>
      Number(item.id) === Number(id) &&
      item.size === size
  );

  if (existing) {
    existing.quantity = Number(existing.quantity || 0) + Number(quantity);
  } else {
    cart.push({
      id: Number(id),
      size,
      quantity: Number(quantity)
    });
  }

  saveCart(cart);

  alert(`${quantity} item(s) added to your cart.`);
}


/* =========================================
   PRODUCT CARDS
========================================= */

function productCard(product) {
  return `
    <article class="product-card">

      <a href="product.html?id=${Number(product.id)}">
        <div
          class="product-image"
          style="background-image:url('${escapeHTML(product.image)}')">
        </div>
      </a>

      <div class="product-info">

        <h3>${escapeHTML(product.name)}</h3>

        <div class="product-meta">
          <span>${escapeHTML(product.category.replace("-", " "))}</span>
          <span>${money(product.price)}</span>
        </div>

        <button
          class="quick-add"
          onclick="addToCart(${Number(product.id)})">
          Quick add
        </button>

      </div>
    </article>
  `;
}


/* =========================================
   DISPLAY PRODUCTS
========================================= */

function renderProducts(containerId, filter = "all") {
  const container = document.getElementById(containerId);

  if (!container) return;

  const visible = products.filter(product => {
    const isActive = product.status !== "Draft";

    const matchesCategory =
      filter === "all" ||
      product.category === filter;

    return isActive && matchesCategory;
  });

  container.innerHTML = visible.map(productCard).join("");
}


/* =========================================
   PRODUCT DETAILS PAGE
========================================= */

function renderProductDetail() {
  const container = document.getElementById("product-detail");

  if (!container) return;

  const id = Number(
    new URLSearchParams(location.search).get("id")
  );

  const p = products.find(
    product =>
      Number(product.id) === id &&
      product.status !== "Draft"
  );

  if (!p) {
    container.innerHTML = `
      <div class="product-unavailable">
        <h2>Product unavailable</h2>

        <p>
          This product may have been removed
          or is currently unavailable.
        </p>

        <a href="shop.html">Return to shop</a>
      </div>
    `;

    return;
  }

  const availableSizes = p.sizes.length ? p.sizes : ["M"];

  container.innerHTML = `
    <div
      class="product-detail-image"
      style="background-image:url('${escapeHTML(p.image)}')">
    </div>

    <div class="product-detail-info">

      <p class="eyebrow">
        ${escapeHTML(p.category.replace("-", " "))}
      </p>

      <h1>${escapeHTML(p.name)}</h1>

      <p class="product-price">${money(p.price)}</p>

      <p>${escapeHTML(p.description)}</p>

      <p class="eyebrow" style="margin-top:30px">
        SELECT SIZE
      </p>

      <div class="size-selector">
        ${availableSizes.map((size, index) => `
          <button
            type="button"
            class="size-button ${index === 0 ? "selected" : ""}"
            data-size="${escapeHTML(size)}">
            ${escapeHTML(size)}
          </button>
        `).join("")}
      </div>

      <div class="quantity-selector">
        <span>QUANTITY</span>

        <div class="quantity-controls">
          <button type="button" id="quantity-minus">−</button>

          <span id="product-quantity">1</span>

          <button type="button" id="quantity-plus">+</button>
        </div>
      </div>

      <button class="btn btn-dark" id="claim-piece">
        Claim Piece
      </button>

      <div class="product-accordion">

        <details class="accordion-item">
          <summary>The Intent</summary>

          <p>
            ${escapeHTML(p.description)}
            This piece is designed as a physical extension
            of the person wearing it.
          </p>
        </details>

        <details class="accordion-item">
          <summary>Materials & Care</summary>

          <p>
            Materials and care instructions will be added
            from the final product specifications.
          </p>
        </details>

        <details class="accordion-item">
          <summary>Shipping & Drops</summary>

          <p>
            Small-batch release information will be added
            for each drop.
          </p>
        </details>

      </div>
    </div>
  `;


  let selectedSize = availableSizes[0];
  let selectedQuantity = 1;

  const quantityDisplay =
    document.getElementById("product-quantity");


  // SIZE SELECTION
  container.querySelectorAll(".size-button").forEach(button => {
    button.addEventListener("click", () => {

      container.querySelectorAll(".size-button").forEach(item => {
        item.classList.remove("selected");
      });

      button.classList.add("selected");

      selectedSize = button.dataset.size;
    });
  });


  // DECREASE QUANTITY
  document.getElementById("quantity-minus").addEventListener("click", () => {
    if (selectedQuantity > 1) {
      selectedQuantity--;

      quantityDisplay.textContent = selectedQuantity;
    }
  });


  // INCREASE QUANTITY
  document.getElementById("quantity-plus").addEventListener("click", () => {
    selectedQuantity++;

    quantityDisplay.textContent = selectedQuantity;
  });


  // CLAIM PIECE
  document.getElementById("claim-piece").addEventListener("click", () => {
    addToCart(p.id, selectedSize, selectedQuantity);
  });
}


/* =========================================
   CART PAGE
========================================= */

function renderCart() {
  const itemsContainer = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");

  if (!itemsContainer || !totalEl) return;

  const cart = getCart();

  if (!cart.length) {
    itemsContainer.innerHTML = `
      <p>
        Your cart is currently empty.

        <a class="text-link" href="shop.html">
          Explore the drops →
        </a>
      </p>
    `;

    totalEl.textContent = money(0);

    return;
  }

  let total = 0;

  itemsContainer.innerHTML = cart.map((item, index) => {

    const p = products.find(
      product => Number(product.id) === Number(item.id)
    );

    if (!p) return "";

    const subtotal = p.price * Number(item.quantity || 0);

    total += subtotal;

    return `
      <div class="cart-row">

        <div>
          <strong>${escapeHTML(p.name)}</strong>

          <br>

          <span class="small">
            Size: ${escapeHTML(item.size)}
          </span>

          <div class="cart-quantity">

            <button
              type="button"
              onclick="changeCartQuantity(${index}, -1)">
              −
            </button>

            <span>${Number(item.quantity)}</span>

            <button
              type="button"
              onclick="changeCartQuantity(${index}, 1)">
              +
            </button>

          </div>
        </div>

        <div>
          <strong>${money(subtotal)}</strong>

          <br>

          <button
            type="button"
            onclick="removeCartItem(${index})">
            Remove
          </button>
        </div>

      </div>
    `;

  }).join("");

  totalEl.textContent = money(total);
}


/* =========================================
   CHANGE CART QUANTITY
========================================= */

function changeCartQuantity(index, change) {
  const cart = getCart();

  if (!cart[index]) return;

  cart[index].quantity =
    Number(cart[index].quantity || 0) + change;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  saveCart(cart);

  renderCart();
}


/* =========================================
   REMOVE CART ITEM
========================================= */

function removeCartItem(index) {
  const cart = getCart();

  cart.splice(index, 1);

  saveCart(cart);

  renderCart();
}


/* =========================================
   CHECKOUT CUSTOMER DETAILS
========================================= */

function renderCheckoutCustomer() {
  const container = document.getElementById("checkout-customer");

  if (!container) return;

  const customer = getSignedInCustomer();

  if (!customer) {
    container.innerHTML = `
      Please sign in to continue.
    `;

    return;
  }

  container.innerHTML = `
    <h3>Customer details</h3>

    <p>
      <strong>Name:</strong>
      ${escapeHTML(customer.name)}
    </p>

    <p>
      <strong>Email:</strong>
      ${escapeHTML(customer.email)}
    </p>

    <p>
      <strong>Phone:</strong>
      ${escapeHTML(customer.phone)}
    </p>

    <a href="account.html">Manage account</a>
  `;
}


/* =========================================
   WHATSAPP ORDERING
========================================= */


/* =========================================
   PAYMENT AND WHATSAPP ORDERING
========================================= */

const PENDING_PAYMENT_KEY = "nalPendingPaymentOrder";

function placeWhatsAppOrder() {
  const customer = getSignedInCustomer();

  if (!customer) {
    window.location.href = "account.html?return=checkout";
    return;
  }

  const cart = getCart();

  if (!cart.length) {
    alert("Your cart is empty.");
    return;
  }

  let total = 0;

  const orderItems = cart.map(item => {
    const product = products.find(
      p => Number(p.id) === Number(item.id)
    );

    if (!product) return null;

    const subtotal =
      product.price * Number(item.quantity || 0);

    total += subtotal;

    return {
      productId: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      size: item.size,
      quantity: item.quantity,
      subtotal
    };
  }).filter(Boolean);

  if (!orderItems.length) {
    alert("Your cart items are no longer available.");
    return;
  }

  const orderId = "NAL-" + Date.now();

  const order = {
    id: orderId,
    customerId: customer.id,
    customerName: customer.name,
    customerEmail: customer.email,
    customerPhone: customer.phone,
    items: orderItems,
    total,
    status: "Pending",
    paymentStatus: "Awaiting payment",
    date: new Date().toISOString()
  };

  // Save the order for the admin panel.
  const orders = readStoredArray(ORDERS_KEY);
  orders.push(order);

  localStorage.setItem(
    ORDERS_KEY,
    JSON.stringify(orders)
  );

  // Keep a copy for the payment page.
  sessionStorage.setItem(
    PENDING_PAYMENT_KEY,
    JSON.stringify(order)
  );

  // Move the customer to the payment page.
  window.location.href = "payment.html";
}


/* =========================================
   RENDER PAYMENT PAGE
========================================= */

function renderPaymentPage() {
  const detailsContainer = document.getElementById(
    "payment-order-details"
  );

  const totalElement = document.getElementById("payment-total");

  if (!detailsContainer || !totalElement) return;

  let order;

  try {
    order = JSON.parse(
      sessionStorage.getItem(PENDING_PAYMENT_KEY) || "null"
    );
  } catch (error) {
    order = null;
  }

  const customer = getSignedInCustomer();

  if (!customer || !order || !Array.isArray(order.items)) {
    detailsContainer.innerHTML = `
      <p>Your order details could not be found.</p>
      <a href="shop.html" class="text-link">Return to shop</a>
    `;

    totalElement.textContent = money(0);

    const continueButton = document.getElementById(
      "continue-whatsapp"
    );

    if (continueButton) continueButton.disabled = true;

    return;
  }

  // Ensure the order belongs to the signed-in customer.
  if (String(order.customerId) !== String(customer.id)) {
    detailsContainer.innerHTML = `
      <p>We could not verify this order.</p>
      <a href="checkout.html" class="text-link">Return to checkout</a>
    `;

    totalElement.textContent = money(0);

    const continueButton = document.getElementById(
      "continue-whatsapp"
    );

    if (continueButton) continueButton.disabled = true;

    return;
  }

  detailsContainer.innerHTML = `
    <p class="payment-order-id">
      Order ID: <strong>${escapeHTML(order.id)}</strong>
    </p>

    <div class="payment-order-items">
      ${order.items.map(item => `
        <div class="payment-order-item">
          <div>
            <strong>${escapeHTML(item.name)}</strong>
            <small>
              Size: ${escapeHTML(item.size)}
              · Qty: ${Number(item.quantity)}
            </small>
          </div>

          <strong>${money(item.subtotal)}</strong>
        </div>
      `).join("")}
    </div>
  `;

  totalElement.textContent = money(order.total);
}


/* =========================================
   COPY BANK ACCOUNT NUMBER
========================================= */

async function copyNALAccountNumber() {
  const accountNumber = "2049579473";
  const message = document.getElementById("copy-message");

  try {
    await navigator.clipboard.writeText(accountNumber);

    if (message) {
      message.textContent = "Account number copied.";
    }
  } catch (error) {
    // Fallback for browsers where clipboard access is unavailable.
    const temporaryInput = document.createElement("textarea");

    temporaryInput.value = accountNumber;
    document.body.appendChild(temporaryInput);

    temporaryInput.select();

    const copied = document.execCommand("copy");

    temporaryInput.remove();

    if (message) {
      message.textContent = copied
        ? "Account number copied."
        : "Please copy the account number manually.";
    }
  }
}


/* =========================================
   CONTINUE TO WHATSAPP
========================================= */

function continueToWhatsApp() {
  const customer = getSignedInCustomer();

  let order;

  try {
    order = JSON.parse(
      sessionStorage.getItem(PENDING_PAYMENT_KEY) || "null"
    );
  } catch (error) {
    order = null;
  }

  if (!customer || !order || !Array.isArray(order.items)) {
    alert("Your order details could not be found. Please return to checkout.");
    return;
  }

  if (String(order.customerId) !== String(customer.id)) {
    alert("We could not verify this order. Please return to checkout.");
    return;
  }

  const lines = order.items.map(item =>
    `${item.name} | Size: ${item.size} | Qty: ${item.quantity} | ${money(item.subtotal)}`
  );

  const message = `
Hello NOTAM A LIFESTYLE,

I have made payment for my order.

Order ID: ${order.id}

CUSTOMER DETAILS
Name: ${customer.name}
Email: ${customer.email}
Phone: ${customer.phone}

ORDER DETAILS
${lines.join("\n")}

TOTAL PAID: ${money(order.total)}

I will attach a screenshot of my successful payment transaction for confirmation.
  `.trim();

  const phone = "2349032743388";

  const whatsappUrl =
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  // Open WhatsApp directly from the customer's button click.
  window.open(whatsappUrl, "_blank");

  // Empty the cart after preparing the WhatsApp conversation.
  saveCart([]);

  // Refresh the checkout display if it exists in this page.
  renderCart();
}


  


/* =========================================
   NAL BESPOKE CAROUSEL
========================================= */

function initializeBespokeCarousels() {
  document.querySelectorAll(".bespoke-carousel").forEach(carousel => {

    const slides = carousel.querySelectorAll(".bespoke-slide");
    const dots = carousel.querySelectorAll(".bespoke-dot");

    const prev = carousel.querySelector(".bespoke-arrow.prev");
    const next = carousel.querySelector(".bespoke-arrow.next");

    if (!slides.length) return;

    let currentSlide = 0;
    let timer;


    function showSlide(index) {
      currentSlide = (index + slides.length) % slides.length;

      slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentSlide);
      });

      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);
      });
    }


    function startAutoSlide() {
      clearInterval(timer);

      timer = setInterval(() => {
        showSlide(currentSlide + 1);
      }, 5000);
    }


    next?.addEventListener("click", () => {
      showSlide(currentSlide + 1);

      startAutoSlide();
    });


    prev?.addEventListener("click", () => {
      showSlide(currentSlide - 1);

      startAutoSlide();
    });


    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        showSlide(index);

        startAutoSlide();
      });
    });


    showSlide(0);

    startAutoSlide();

  });
}


/* =========================================
   PAGE INITIALIZATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  createFloatingCart();

  updateCartCount();

  renderProducts("featured-products");

  renderProducts("shop-products");

  renderProductDetail();

  renderCart();

  renderCheckoutCustomer();


  // SHOP CATEGORY FILTERS
  document.querySelectorAll(".filter").forEach(button => {

    button.addEventListener("click", () => {

      document.querySelectorAll(".filter").forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      renderProducts(
        "shop-products",
        button.dataset.filter
      );

    });

  });


  // MOBILE NAVIGATION
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  if (menuToggle && nav) {

    menuToggle.addEventListener("click", () => {
      nav.classList.toggle("open");
    });

  }


  // NEWSLETTER FORM
  const newsletter = document.getElementById("newsletter-form");

  if (newsletter) {

    newsletter.addEventListener("submit", event => {

      event.preventDefault();

      alert("You're on the list. Welcome to the club.");

      newsletter.reset();

    });

  }


  // CONTACT FORM
  const contact = document.getElementById("contact-form");

  if (contact) {

    contact.addEventListener("submit", event => {

      event.preventDefault();

      alert("Thank you. Your enquiry has been received.");

      contact.reset();

    });

  }


  // WHATSAPP ORDER BUTTON
  const whatsapp = document.getElementById("whatsapp-order");

  if (whatsapp) {

    whatsapp.addEventListener("click", placeWhatsAppOrder);

  }
  // PAYMENT PAGE
renderPaymentPage();

const copyAccountButton = document.getElementById("copy-account");

if (copyAccountButton) {
  copyAccountButton.addEventListener("click", copyNALAccountNumber);
}

const continueButton = document.getElementById("continue-whatsapp");

if (continueButton) {
  continueButton.addEventListener("click", continueToWhatsApp);
}


  // BESPOKE CAROUSEL
  initializeBespokeCarousels();

});


/* =========================================
   SYNC PRODUCTS BETWEEN TABS
========================================= */

window.addEventListener("storage", event => {

  if (event.key === PRODUCT_STORAGE_KEY) {

    products = loadProducts();

    renderProducts("featured-products");

    renderProducts("shop-products");

    if (document.getElementById("product-detail")) {
      renderProductDetail();
    }

    renderCart();

    updateCartCount();

  }

});
