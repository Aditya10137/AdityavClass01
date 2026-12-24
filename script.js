// === Welcome to Aditya vClass ==== 
// ===== HAMBURGER MENU =====

const menuBtn = document.getElementById("navMenu");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "&#9776";
    }

});


// ===== CLOSE MENU AFTER CLICK =====

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";

    });

});


// ===== SEARCH =====

const searchBox = document.getElementById("searchBox");

searchBox.addEventListener("input", function () {

    const searchText = searchBox.value.toLowerCase();

    const cards = document.querySelectorAll(
        ".card, .video-card, .resource, .link-grid a"
    );

    cards.forEach(function(card) {

        const text = card.textContent.toLowerCase();

        if (text.includes(searchText)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }

    });

});


// ===== WELCOME MESSAGE =====

console.log("Welcome to Aditya vClass 🎓");

