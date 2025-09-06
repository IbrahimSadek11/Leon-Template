const icon = document.getElementById("icon");
const dropdown = document.getElementById("dropdown");

icon.addEventListener("click", (e) => {
  dropdown.classList.toggle("displayUL");
});

document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target) && !icon.contains(e.target)) {
        dropdown.classList.remove("displayUL");
    }
});
