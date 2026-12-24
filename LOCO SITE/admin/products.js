
const STORAGE_KEY = "nalAdminProducts";

// ORIGINAL NAL PRODUCTS
const initialProducts = [
    {
        id: 1,
        name: "NAL Signature Oversized Tee",
        category: "statements",
        price: 25000,
        image: "../images/pic1.jpeg",
        description: "A signature NOTAM piece built for presence and effortless styling.",
        sizes: ["S", "M", "L", "XL"],
        status: "Active"
    },
    {
        id: 2,
        name: "NAL Black Signature Tee",
        category: "statements",
        price: 25000,
        image: "../images/pic2.jpeg",
        description: "A black statement tee with understated gold branding, designed for effortless everyday style.",
        sizes: ["S", "M", "L", "XL"],
        status: "Active"
    },
    {
        id: 3,
        name: "NAL Flow Active Set",
        category: "active",
        price: 38000,
        image: "../images/pic4.jpeg",
        description: "Flexible activewear for movement, recovery and daily flow.",
        sizes: ["S", "M", "L"],
        status: "Active"
    },
    {
        id: 4,
        name: "NAL Performance Layer",
        category: "sport",
        price: 45000,
        image: "../images/pic3.jpeg",
        description: "A technical training layer designed for power and speed.",
        sizes: ["M", "L", "XL"],
        status: "Active"
    },
    {
        id: 5,
        name: "NAL Casual",
        category: "casual",
        price: 35000,
        image: "../images/pic5.jpeg",
        description: "A black NAL casual tee with understated gold branding, designed for effortless everyday style.",
        sizes: ["S", "M", "L", "XL"],
        status: "Active"
    },
    {
        id: 6,
        name: "NAL Everyday Tee",
        category: "casual",
        price: 20000,
        image: "../images/pic6.jpeg",
        description: "A black NAL casual tee with understated gold branding, designed for effortless everyday style.",
        sizes: ["S", "M", "L", "XL"],
        status: "Active"
    }
];


// FIX IMAGE PATHS FOR THE ADMIN FOLDER
function normalizeImagePath(image) {
    if (!image) return "";

    if (
        image.startsWith("http://") ||
        image.startsWith("https://") ||
        image.startsWith("data:")
    ) {
        return image;
    }

    image = image.replace(/^\.?\//, "");

    if (image.startsWith("../images/")) {
        return image;
    }

    if (image.startsWith("images/")) {
        return "../" + image;
    }

    return "../images/" + image;
}


// LOAD PRODUCTS SAFELY
function loadProducts() {
    try {
        const savedProducts = JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        );

        if (
            !Array.isArray(savedProducts) ||
            savedProducts.length === 0
        ) {
            return initialProducts.map(product => ({ ...product }));
        }

        return savedProducts.map(product => ({
            ...product,
            id: Number(product.id),
            price: Number(product.price),
            image: normalizeImagePath(product.image),
            sizes: Array.isArray(product.sizes)
                ? product.sizes
                : ["S", "M", "L", "XL"],
            status: product.status || "Active"
        }));

    } catch (error) {
        console.error("Could not load products:", error);

        return initialProducts.map(product => ({ ...product }));
    }
}


let products = loadProducts();


// SAVE PRODUCTS
function saveProducts() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(products)
    );
}


// Save restored or normalized products
saveProducts();


// DOM ELEMENTS
const tableBody = document.getElementById("productTableBody");
const productModal = document.getElementById("productModal");
const productForm = document.getElementById("productForm");

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const categoryNames = {
    statements: "Statements",
    casual: "Casual Wear",
    active: "Active Wear",
    sport: "Sport Wear"
};


// DISPLAY PRODUCTS
function displayProducts() {
    if (!tableBody) return;

    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    tableBody.innerHTML = "";

    filteredProducts.forEach(product => {
        const row = document.createElement("tr");

        const image = document.createElement("img");
        image.src = normalizeImagePath(product.image);
        image.alt = product.name;

        image.onerror = () => {
            image.style.display = "none";
        };

        const productInfo = document.createElement("div");
        productInfo.className = "product-info";

        const productName = document.createElement("span");
        productName.textContent = product.name;

        productInfo.append(image, productName);

        const productCell = document.createElement("td");
        productCell.appendChild(productInfo);

        const idCell = document.createElement("td");
        idCell.textContent = product.id;

        const categoryCell = document.createElement("td");

        const categoryBadge = document.createElement("span");
        categoryBadge.className = "category-label";
        categoryBadge.textContent =
            categoryNames[product.category] || product.category;

        categoryCell.appendChild(categoryBadge);

        const priceCell = document.createElement("td");
        priceCell.textContent =
            "₦" + Number(product.price).toLocaleString("en-NG");

        const statusCell = document.createElement("td");

        const statusBadge = document.createElement("span");

        statusBadge.className =
            "status " +
            (product.status === "Draft"
                ? "draft-status"
                : "active-status");

        statusBadge.textContent = product.status || "Active";

        statusCell.appendChild(statusBadge);

        const actionsCell = document.createElement("td");

        const actions = document.createElement("div");
        actions.className = "product-actions";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.title = "Edit product";
        editButton.innerHTML = '<i data-lucide="pencil"></i>';

        editButton.addEventListener("click", () => {
            editProduct(product.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-button";
        deleteButton.title = "Delete product";
        deleteButton.innerHTML = '<i data-lucide="trash-2"></i>';

        deleteButton.addEventListener("click", () => {
            deleteProduct(product.id);
        });

        actions.append(editButton, deleteButton);
        actionsCell.appendChild(actions);

        row.append(
            productCell,
            idCell,
            categoryCell,
            priceCell,
            statusCell,
            actionsCell
        );

        tableBody.appendChild(row);
    });

    const emptyProducts = document.getElementById("emptyProducts");

    if (emptyProducts) {
        emptyProducts.hidden = filteredProducts.length !== 0;
    }

    updateStatistics();

    if (window.lucide) {
        lucide.createIcons();
    }
}


// UPDATE STATISTICS
function updateStatistics() {
    document.getElementById("totalProducts").textContent =
        products.length;

    document.getElementById("statementCount").textContent =
        products.filter(p => p.category === "statements").length;

    document.getElementById("casualCount").textContent =
        products.filter(p => p.category === "casual").length;

    document.getElementById("otherCount").textContent =
        products.filter(p =>
            p.category === "active" || p.category === "sport"
        ).length;
}


// OPEN ADD PRODUCT FORM
document.getElementById("addProductBtn").addEventListener("click", () => {
    productForm.reset();

    document.getElementById("editingId").value = "";
    document.getElementById("productId").disabled = false;

    document.getElementById("modalTitle").textContent =
        "Add New Product";

    productModal.classList.add("show");
});


// CLOSE MODAL
function closeModal() {
    productModal.classList.remove("show");
}

document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("cancelModal").addEventListener("click", closeModal);

productModal.addEventListener("click", event => {
    if (event.target === productModal) {
        closeModal();
    }
});


// ADD OR UPDATE PRODUCT
productForm.addEventListener("submit", event => {
    event.preventDefault();

    const editingId =
        document.getElementById("editingId").value;

    const productId =
        Number(document.getElementById("productId").value);

    const product = {
        id: productId,

        name: document.getElementById("productName")
            .value.trim(),

        category: document.getElementById("productCategory")
            .value,

        price: Number(
            document.getElementById("productPrice").value
        ),

        image: normalizeImagePath(
            document.getElementById("productImage").value.trim()
        ),

        description: document.getElementById("productDescription")
            .value.trim(),

        sizes: document.getElementById("productSizes")
            .value.split(",")
            .map(size => size.trim())
            .filter(Boolean),

        status: document.getElementById("productStatus").value
    };

    if (
        !product.name ||
        !product.description ||
        !product.image ||
        !product.category ||
        !product.sizes.length ||
        !Number.isFinite(product.price) ||
        product.price < 0 ||
        !Number.isInteger(product.id) ||
        product.id < 1
    ) {
        alert("Please enter valid product details.");
        return;
    }

    if (
        !editingId &&
        products.some(p => Number(p.id) === productId)
    ) {
        alert("This product ID already exists. Choose another ID.");
        return;
    }

    if (editingId) {
        products = products.map(p =>
            Number(p.id) === Number(editingId)
                ? product
                : p
        );
    } else {
        products.push(product);
    }

    saveProducts();
    displayProducts();
    closeModal();
    productForm.reset();

    alert(
        editingId
            ? "Product updated successfully!"
            : "Product added successfully!"
    );
});


// EDIT PRODUCT
function editProduct(id) {
    const product = products.find(
        p => Number(p.id) === Number(id)
    );

    if (!product) return;

    document.getElementById("editingId").value = product.id;
    document.getElementById("productId").value = product.id;
    document.getElementById("productId").disabled = true;

    document.getElementById("productName").value =
        product.name;

    document.getElementById("productCategory").value =
        product.category;

    document.getElementById("productPrice").value =
        product.price;

    document.getElementById("productImage").value =
        product.image;

    document.getElementById("productDescription").value =
        product.description;

    document.getElementById("productSizes").value =
        product.sizes.join(", ");

    document.getElementById("productStatus").value =
        product.status || "Active";

    document.getElementById("modalTitle").textContent =
        "Edit Product";

    productModal.classList.add("show");
}


// DELETE PRODUCT
function deleteProduct(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    products = products.filter(
        product => Number(product.id) !== Number(id)
    );

    saveProducts();
    displayProducts();
}


// SEARCH AND FILTER
searchInput.addEventListener("input", displayProducts);
categoryFilter.addEventListener("change", displayProducts);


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
displayProducts();


// KEEP ADMIN PAGE UPDATED WHEN PRODUCTS CHANGE IN ANOTHER TAB
window.addEventListener("storage", event => {
    if (event.key === STORAGE_KEY) {
        products = loadProducts();
        displayProducts();
    }
});
