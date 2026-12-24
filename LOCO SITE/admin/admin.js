
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");

menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
});

// Close sidebar when clicking outside it on mobile
document.addEventListener("click", (event) => {
    const clickedMenu = menuToggle.contains(event.target);
    const clickedSidebar = sidebar.contains(event.target);

    if (!clickedMenu && !clickedSidebar) {
        sidebar.classList.remove("open");
    }
});
