// ====== HAMBURGER MENU ===

const menuBtn = document.getElementById("menuBtn");
const navlinks = document.getElementById("navlinks");

menuBtn.addEventListener("click", function() {

  navlinks.classList.toggle("active");

  if
  (navLinks.classList.contains("active")) {
      menuBtn.textContent = "X";
  }

  else {
      menuBtn.textContent = "&#9776";
  }
});

// ==== Close menu after click ====

document.querySelectorAll(".nav-link s a").forEach(function(link) {
   link.addEventListener("click",function() {

    navLinks.classList.remove("active");
    menuBtn.textcontent = "&#9776";
   });
});


//  ==== Search ===

const searchBox = document.getElementById("searchBox");

searchBox.addEventListener("input",function() {

  const searchText = searchBox.value.toLowerCase();

  const cards = document.querySelectorAll(".card, .video-card, .resource, .link-grid a");

  cards.forEach(function(card)
{
  const text = card.textContent.toLowerCase();

  if(text.includes(searchText)) 
  {
    card.computedStyleMap.display ="";
  }
  else {
    card.style.display = "none";
  }
});
});


//  ==== Welcome Message ===

console.log("Welcome to Aditya vClass 🎓");