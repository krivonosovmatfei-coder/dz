const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
  nav.classList.toggle("open");
});

document.querySelectorAll("nav a").forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("open");
  });
});

document.getElementById("joinForm").addEventListener("submit", function (event) {
  event.preventDefault();
  document.getElementById("formMsg").textContent = "Thanks for joining us!";
  document.getElementById("email").value = "";
});
