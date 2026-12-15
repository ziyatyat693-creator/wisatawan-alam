// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show");
});

// Tutup menu saat tautan diklik di layar kecil
navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("show");
    });
});

// Filter kategori destinasi wisata alam Sembalun
const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".dest-card");

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const selected = btn.getAttribute("data-filter");

        cards.forEach((card) => {
            const category = card.getAttribute("data-category");
            if (selected === "all" || category === selected) {
                card.style.display = "flex";
            } else {
                card.style.display = "none";
            }
        });
    });
});
