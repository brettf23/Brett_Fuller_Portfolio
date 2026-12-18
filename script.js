// Enable interactive controls after the page has loaded.
document.documentElement.classList.add("js-ready");

const themeButton = document.querySelector(".theme-toggle");
themeButton.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  themeButton.setAttribute("aria-pressed", String(dark));
});

// Keep the mobile menu's visibility and accessibility state in sync.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#site-nav");

function setMenuOpen(open) {
  navigation.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", () => {
  setMenuOpen(!navigation.classList.contains("is-open"));
});

navigation.addEventListener("click", event => {
  if (event.target.closest("a")) setMenuOpen(false);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation.classList.contains("is-open")) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

// Filter projects while leaving every card visible without JavaScript.
const filters = document.querySelector(".project-filters");
const filterButtons = filters.querySelectorAll("button");
const projects = document.querySelectorAll(".project-card");
const filterStatus = document.querySelector("#filter-status");
filters.hidden = false;

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach(item => {
      item.setAttribute("aria-pressed", String(item === button));
    });

    projects.forEach(project => {
      project.hidden = category !== "all" && project.dataset.category !== category;
      if (!project.hidden) visibleCount++;
    });

    filterStatus.textContent = `Showing ${visibleCount} project${visibleCount === 1 ? "" : "s"}.`;
  });
});
