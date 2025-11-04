const themeToggle = document.getElementById("theme-toggle");
const curentThemeUser = localStorage.getItem("theme");

if (curentThemeUser === "dark-mode") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "🌞 Ganti Mode ke Light";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  document.body.classList.contains("dark-mode")
    ? localStorage.setItem("theme", "dark-mode")
    : localStorage.removeItem("theme");
  themeToggle.textContent =
    themeToggle.textContent === "🌙 Ganti Mode ke Dark"
      ? "🌞 Ganti Mode ke Light"
      : "🌙 Ganti Mode ke Dark";
});
