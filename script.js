console.log("HASSAN.DEV - JavaScript is working!");
// Mobile Navigation Menu

const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu when clicking a navigation link

const mobileNavLinks = mobileNav.querySelectorAll("a");

mobileNavLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
// Close menu when clicking outside

document.addEventListener("click", (event) => {
  const clickedInsideMenu = mobileNav.contains(event.target);
  const clickedToggle = menuToggle.contains(event.target);

  if (!clickedInsideMenu && !clickedToggle) {
    mobileNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});
// Projects Data

const projects = [
  {
    title: "GameStoreKawasaki",
    description:
      "An online gaming top-up store for PUBG Mobile and Free Fire, featuring product listings, shopping cart, currency switching, and WhatsApp ordering.",
    image: "./images/gamestore.jpg",
    imageAlt: "GameStoreKawasaki website preview",
    tags: ["React", "Vite", "JavaScript", "CSS"],
    category: ["javascript"],
    className: "gamestorekawasaki",
    link: "https://kawasakihassan.github.io/GameStoreKawasaki/",
    github: "https://github.com/KAWASAKIhassan/GameStoreKawasaki",
  },

  {
    title: "RedStoreHTML-CSS",
    description:
      "A responsive e-commerce website built with HTML and CSS, featuring a clean product layout and a modern shopping interface.",
    image: "./images/redstore.jpg",
    imageAlt: "RedStoreHTML-CSS website preview",
    tags: ["HTML", "CSS"],
    category: ["html-css"],
    className: "redstore",
    link: "https://kawasakihassan.github.io/RedStoreHTML-CSS/index.html",
    github: "https://github.com/KAWASAKIhassan/RedStoreHTML-CSS",
  },

  {
    title: "Hassan Portfolio",
    description:
      "A personal portfolio website built to showcase my skills, projects, and background as a Junior Web Developer.",
    image: "./images/profil.jpg",
    imageAlt: "Hassan Portfolio website preview",
    tags: ["HTML", "CSS", "JavaScript"],
    category: ["html-css", "javascript"],
    className: "hassan-portfolio",
    link: "https://kawasakihassan.github.io/Hassan-Portfolio/",
    github: "https://github.com/KAWASAKIhassan/Hassan-Portfolio",
  },
];
// Render Projects

const projectsContainer = document.querySelector("#projects-container");

function renderProjects(projectsToRender) {
  projectsContainer.innerHTML = projectsToRender
    .map((project, index) => {
      return `
        <article class="${project.className}">
          <img
            src="${project.image}"
            alt="${project.imageAlt}"
          />

          <div class="project-content">
            <h3>${project.title}</h3>

            <p>${project.description}</p>

            <div class="technecale-${index + 1}">
              ${project.tags
                .map((tag) => `<h6>${tag}</h6>`)
                .join("")}
            </div>

            <div class="flex flex-col bg-[#193f80] w-full max-w-64 mx-auto p-2 rounded-3xl gap-1">
              <a
                class="special-link bg-[#225bc3] hover:bg-[#2564da] hover:scale-[1.065] hover:-translate-y-1.75 hover:rounded-[23px] hover:rounded-bl-none hover:rounded-br-none px-6 py-2 rounded-2xl rounded-bl-lg rounded-br-lg transition-all text-center text-[#d8e5f9] hover:text-[#a8c1f0] font-medium cursor-pointer"
                href="${project.link}"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Web
              </a>

              <a
                class="special-link bg-[#5350c6] hover:bg-[#25228a] hover:scale-[1.065] hover:translate-y-1.75 hover:rounded-[23px] hover:rounded-tl-none hover:rounded-tr-none px-6 py-2 rounded-2xl rounded-tl-lg rounded-tr-lg transition-all text-center text-[#d8e5f9] hover:text-[#b3aaee] font-medium cursor-pointer"
                href="${project.github}"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// Display all projects initially
renderProjects(projects);
// Project Filters

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    // Update active filter button
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    // Filter projects
    const filteredProjects =
      selectedFilter === "all"
        ? projects
        : projects.filter((project) =>
            project.category.includes(selectedFilter)
          );

    // Render filtered projects
    renderProjects(filteredProjects);
  });
});
// Back to Top Button
const backToTopButton = document.querySelector("#back-to-top");

// Show button when scrolling down
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTopButton.classList.add("visible");
  } else {
    backToTopButton.classList.remove("visible");
  }
});

// Smooth scroll to top
backToTopButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Active Navigation Link

const navLinks = document.querySelectorAll('header a[href^="#"]');

const sections = Array.from(navLinks)
  .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
  .filter((section, index, self) =>
    section && self.indexOf(section) === index
  );

function updateActiveNav() {
  const currentPosition = window.scrollY + 150;
  let currentSection = sections[0];

  sections.forEach((section) => {
    if (section.offsetTop <= currentPosition) {
      currentSection = section;
    }
  });

  if (!currentSection) return;

  navLinks.forEach((link) => {
    const isActive =
      link.getAttribute("href") === `#${currentSection.id}`;

    link.classList.toggle("active", isActive);
  });
}

window.addEventListener("scroll", updateActiveNav);
window.addEventListener("load", updateActiveNav);
