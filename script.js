const menuButton = document.querySelector(".menu");
const navigation = document.querySelector("nav");

menuButton?.addEventListener("click", () => {
  navigation.classList.toggle("open");
  menuButton.textContent = navigation.classList.contains("open") ? "×" : "☰";
});

document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", () => navigation.classList.remove("open"));
});

document.querySelectorAll(".faq-list button").forEach((button) => {
  button.addEventListener("click", () => {
    const wasOpen = button.classList.contains("active");
    document.querySelectorAll(".faq-list button").forEach((item) => item.classList.remove("active"));
    if (!wasOpen) button.classList.add("active");
  });
});
