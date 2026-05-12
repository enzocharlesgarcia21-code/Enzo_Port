const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");
const siteHeader = document.querySelector(".site-header");

function closeMobileMenu() {
  if (!menuToggle || !navLinks) {
    return;
  }

  navLinks.classList.remove("open");
  menuToggle.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}

function setActiveNavLink(sectionId) {
  navItems.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${sectionId}`;
    link.classList.toggle("active", isActive);
  });
}

function scrollToSection(hash) {
  const targetSection = document.querySelector(hash);

  if (!targetSection) {
    return;
  }

  const headerOffset = siteHeader ? siteHeader.offsetHeight : 0;
  const targetTop = targetSection.getBoundingClientRect().top + window.scrollY - headerOffset + 1;

  window.scrollTo({
    top: targetTop,
    behavior: "smooth"
  });
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

navItems.forEach((link) => {
  link.addEventListener("click", (event) => {
    const hash = link.getAttribute("href");

    if (!hash || !hash.startsWith("#")) {
      closeMobileMenu();
      return;
    }

    event.preventDefault();
    scrollToSection(hash);
    history.replaceState(null, "", hash);
    setActiveNavLink(hash.slice(1));
    closeMobileMenu();
  });
});

if (sections.length > 0) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visibleEntry = entries
        .filter((entry) => entry.isIntersecting)
        .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

      if (visibleEntry) {
        setActiveNavLink(visibleEntry.target.id);
      }
    },
    {
      rootMargin: "-35% 0px -45% 0px",
      threshold: [0.2, 0.4, 0.6]
    }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

window.addEventListener("load", () => {
  const initialHash = window.location.hash;

  if (initialHash && document.querySelector(initialHash)) {
    setActiveNavLink(initialHash.slice(1));
    scrollToSection(initialHash);
    return;
  }

  if (sections[0]) {
    setActiveNavLink(sections[0].id);
  }
});

const animatedElements = document.querySelectorAll(".fade-in");

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.15
  }
);

animatedElements.forEach((element) => fadeObserver.observe(element));

const cardData = [
  {
    title: "Polytechnic University of the Philippines",
    description: "Bachelor of Science in Information Technology\n\n2022 - 2026\n\nAdd your education details and upload an image of your degree or school badge."
  },
  {
    title: "Software Developer Intern",
    description: "Leads Agricultural Products Corporation\n\nFeb 2026 - Present\n\nAdd details about your internship experience, projects, and accomplishments."
  },
  {
    title: "Barista",
    description: "Starbucks Philippines\n\nOct 2023 - Present\n\nWorking as a barista while studying helped me improve my communication, time management, and customer service skills. It also taught me how to stay responsible, organized, and flexible in a fast-paced work environment.",
    images: ["images/barista_1.jpg", "images/barista_2.jpg"]
  }
];

const certificateData = [
  {
    title: "Starbucks Philippines Certificates",
    description: "Starbucks Philippines\n\nCertificate collection",
    images: [
      "images/Cert_1.PNG",
      "images/Cert_2.PNG",
      "images/Cert_3.PNG",
      "images/Cert_4.PNG"
    ]
  }
];

const cardButtons = document.querySelectorAll(".about-card-btn");
const certificateButtons = document.querySelectorAll(".certificate-card-btn");
const modal = document.getElementById("cardModal");
const modalClose = document.querySelector(".modal-close");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalNavPrev = document.querySelector(".modal-nav-prev");
const modalNavNext = document.querySelector(".modal-nav-next");
const imageIndicator = document.getElementById("imageIndicator");

let currentImageIndex = 0;
let currentImages = [];

function openModalCard(card) {
  if (!card || !modal || !modalTitle || !modalDescription || !modalImage || !modalNavPrev || !modalNavNext || !imageIndicator) {
    return;
  }

  modalTitle.textContent = card.title;
  modalDescription.textContent = card.description;

  if (card.images && card.images.length > 0) {
    currentImages = card.images;
    modalImage.classList.add("loaded");
    displayImage(0);
  } else if (card.image) {
    currentImages = [card.image];
    modalImage.classList.add("loaded");
    displayImage(0);
  } else {
    currentImages = [];
    modalImage.classList.remove("loaded");
    modalImage.src = "";
    modalNavPrev.style.display = "none";
    modalNavNext.style.display = "none";
    imageIndicator.textContent = "";
  }

  modal.classList.add("active");
}

function displayImage(index) {
  if (currentImages.length === 0 || !modalImage || !modalNavPrev || !modalNavNext || !imageIndicator) {
    return;
  }

  currentImageIndex = index;
  modalImage.src = currentImages[currentImageIndex];

  imageIndicator.textContent = currentImages.length > 1
    ? `${currentImageIndex + 1} / ${currentImages.length}`
    : "";

  const navDisplay = currentImages.length > 1 ? "flex" : "none";
  modalNavPrev.style.display = navDisplay;
  modalNavNext.style.display = navDisplay;
}

if (modalNavPrev) {
  modalNavPrev.addEventListener("click", () => {
    const newIndex = currentImageIndex === 0 ? currentImages.length - 1 : currentImageIndex - 1;
    displayImage(newIndex);
  });
}

if (modalNavNext) {
  modalNavNext.addEventListener("click", () => {
    const newIndex = currentImageIndex === currentImages.length - 1 ? 0 : currentImageIndex + 1;
    displayImage(newIndex);
  });
}

if (cardButtons.length > 0 && modal && modalTitle && modalDescription && modalImage && modalNavPrev && modalNavNext && imageIndicator) {
  cardButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const cardIndex = Number.parseInt(button.getAttribute("data-card-index"), 10);
      const card = cardData[cardIndex];

      if (!card) {
        return;
      }
      openModalCard(card);
    });
  });
}

if (certificateButtons.length > 0) {
  certificateButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const certificateIndex = Number.parseInt(button.getAttribute("data-certificate-index"), 10);
      const certificate = certificateData[certificateIndex];

      if (!certificate) {
        return;
      }

      openModalCard(certificate);
    });
  });
}

if (modalClose && modal) {
  modalClose.addEventListener("click", () => {
    modal.classList.remove("active");
  });
}

if (modal) {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.classList.remove("active");
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal && modal.classList.contains("active")) {
    modal.classList.remove("active");
  }
});
