const gridEl = document.getElementById("course-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const themeToggleBtn = document.getElementById("theme-toggle");

const THEME_STORAGE_KEY = "courseGalleryTheme";
let allCourses = [];
let activeCategory = "All";

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  themeToggleBtn.setAttribute("aria-pressed", String(isDark));
  themeToggleBtn.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode"
  );
  themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
}

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  applyTheme(savedTheme === "dark" ? "dark" : "light");

  themeToggleBtn.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    applyTheme(nextTheme);
  });
}

async function loadCourses() {
  try {
    const response = await fetch("./courses.json");
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    allCourses = await response.json();
    renderCourses();
  } catch (error) {
    gridEl.innerHTML = `<p role="alert">Unable to load courses. Please serve the project over a local or live server.</p>`;
    console.error("Failed to load courses.json:", error);
  }
}

function renderCourses() {
  const filtered =
    activeCategory === "All"
      ? allCourses
      : allCourses.filter((course) => course.category === activeCategory);

  if (filtered.length === 0) {
    gridEl.innerHTML = `<p>No courses available for this category.</p>`;
    return;
  }

  gridEl.innerHTML = filtered
    .map(
      (course) => `
      <article class="card">
        <img
          src="${course.image}"
          alt="${course.title} - ${course.category} course"
          class="card-img"
          loading="lazy"
        />
        <div class="card-body">
          <span class="badge">${course.category}</span>
          <h2>${course.title}</h2>
          <p class="meta">${course.level} • ${course.duration}</p>
        </div>
      </article>
    `
    )
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");
    activeCategory = btn.dataset.category;
    renderCourses();
  });
});

initTheme();
loadCourses();