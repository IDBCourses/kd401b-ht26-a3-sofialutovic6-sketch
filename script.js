const themeLink = document.getElementById("theme");
const toggleButton = document.getElementById("theme-toggle");

toggleButton.addEventListener("click", () => {
  if (themeLink.getAttribute("href") === "light.css") {
    themeLink.setAttribute("href", "dark.css");
  } else {
    themeLink.setAttribute("href", "light.css");
  }
});
