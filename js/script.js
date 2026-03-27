const images = [
  { src: "assets/product-1.svg", alt: "Origin - Bottle view", fragranceKey: "ocean-mist" },
  { src: "assets/product-2.svg", alt: "Gio - Bottle view", fragranceKey: "amber-night" },
  { src: "assets/product-3.svg", alt: "Rose - Bottle view", fragranceKey: "citrus-bloom" },
  { src: "assets/product-1.svg", alt: "Origin - Detail view", fragranceKey: "ocean-mist" },
  { src: "assets/product-2.svg", alt: "Gio - Detail view", fragranceKey: "amber-night" },
  { src: "assets/product-3.svg", alt: "Rose - Detail view", fragranceKey: "citrus-bloom" },
  { src: "assets/product-1.svg", alt: "Origin - Lifestyle view", fragranceKey: "ocean-mist" },
  { src: "assets/product-2.svg", alt: "Gio - Lifestyle view", fragranceKey: "amber-night" }
];

const mainImage = document.getElementById("mainImage");
const dotsContainer = document.getElementById("galleryDots");
const thumbsContainer = document.getElementById("galleryThumbs");
const prevBtn = document.getElementById("prevSlide");
const nextBtn = document.getElementById("nextSlide");
const addToCart = document.getElementById("addToCart");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentIndex = 0;
let isLightboxOpen = false;

function openLightbox() {
  if (!lightbox) return;
  isLightboxOpen = true;
  lightbox.hidden = false;
  lightbox.setAttribute("aria-hidden", "false");
  updateLightboxImage();
}

function closeLightbox() {
  if (!lightbox) return;
  isLightboxOpen = false;
  lightbox.hidden = true;
  lightbox.setAttribute("aria-hidden", "true");
}

function updateLightboxImage() {
  if (!lightboxImage) return;
  const selected = images[currentIndex];
  lightboxImage.src = selected.src;
  lightboxImage.alt = selected.alt;
}

function renderPagination() {
  dotsContainer.innerHTML = "";
  thumbsContainer.innerHTML = "";

  images.forEach((img, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = index === currentIndex ? "active" : "";
    dot.setAttribute("aria-label", `Go to image ${index + 1}`);
    dot.addEventListener("click", () => setImage(index));
    dotsContainer.appendChild(dot);

    const thumbBtn = document.createElement("button");
    thumbBtn.type = "button";
    thumbBtn.className = index === currentIndex ? "active" : "";
    thumbBtn.setAttribute("aria-label", `Select thumbnail ${index + 1}`);

    const thumbImg = document.createElement("img");
    thumbImg.src = img.src;
    thumbImg.alt = img.alt;
    thumbImg.loading = "lazy";

    thumbBtn.appendChild(thumbImg);
    thumbBtn.addEventListener("click", () => setImage(index));
    thumbsContainer.appendChild(thumbBtn);
  });
}

function setImage(index) {
  currentIndex = (index + images.length) % images.length;
  const selected = images[currentIndex];
  mainImage.src = selected.src;
  mainImage.alt = selected.alt;
  renderPagination();
  if (isLightboxOpen) updateLightboxImage();
}

function setupGallery() {
  prevBtn.addEventListener("click", () => setImage(currentIndex - 1));
  nextBtn.addEventListener("click", () => setImage(currentIndex + 1));
  renderPagination();

  if (mainImage) {
    mainImage.style.cursor = "pointer";
    mainImage.addEventListener("click", () => openLightbox());
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => setImage(currentIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => setImage(currentIndex + 1));

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target && e.target.getAttribute && e.target.getAttribute("data-close") === "true") {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!isLightboxOpen) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") setImage(currentIndex - 1);
    if (e.key === "ArrowRight") setImage(currentIndex + 1);
  });
}

function getSelectedValue(name) {
  const selected = document.querySelector(`input[name="${name}"]:checked`);
  return selected ? selected.value : "";
}

function updateAddToCartLink() {
  const fragrance = getSelectedValue("fragrance");
  const purchase = getSelectedValue("purchase");

  // Supports all 9 combinations of 3x3 radio values.
  addToCart.href = `https://example.com/cart?fragrance=${fragrance}&purchase=${purchase}`;
}

function updateSubscriptionPanels() {
  const purchase = getSelectedValue("purchase");
  const singlePlan = document.getElementById("singlePlan");
  const doublePlan = document.getElementById("doublePlan");

  singlePlan.classList.toggle("expanded", purchase === "single");
  doublePlan.classList.toggle("expanded", purchase === "double");
}

function setupProductOptions() {
  const radioButtons = document.querySelectorAll('input[name="fragrance"], input[name="purchase"]');

  radioButtons.forEach((radio) => {
    radio.addEventListener("change", () => {
      updateAddToCartLink();
      updateSubscriptionPanels();
      syncGalleryToFragrance();
      updatePlanActiveButtons();
      updateIncludedImages();
    });
  });

  updateAddToCartLink();
  updateSubscriptionPanels();
  syncGalleryToFragrance();
  updatePlanActiveButtons();
  updateIncludedImages();
}

function syncGalleryToFragrance() {
  const fragrance = getSelectedValue("fragrance");
  if (!fragrance) return;

  const idx = images.findIndex((img) => img.fragranceKey === fragrance);
  if (idx >= 0) {
    currentIndex = idx;
    const selected = images[currentIndex];
    mainImage.src = selected.src;
    mainImage.alt = selected.alt;
    renderPagination();
  }
}

const fragranceToSvgSrc = {
  "ocean-mist": "assets/product-1.svg",
  "amber-night": "assets/product-2.svg",
  "citrus-bloom": "assets/product-3.svg"
};

function updatePlanActiveButtons() {
  const selected = getSelectedValue("fragrance");
  const buttons = document.querySelectorAll(".plan-fragrance-btn");
  buttons.forEach((btn) => {
    const val = btn.getAttribute("data-value");
    btn.classList.toggle("active", val === selected);
  });
}

function updateIncludedImages() {
  const selected = getSelectedValue("fragrance");
  const src = fragranceToSvgSrc[selected];
  if (!src) return;

  document.querySelectorAll("img.included-img").forEach((img) => {
    img.src = src;
  });
}

function setupPlanFragranceButtons() {
  document.querySelectorAll(".plan-fragrance-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-value");
      const radio = document.querySelector(`input[name="fragrance"][value="${val}"]`);
      if (!radio) return;
      radio.checked = true;
      radio.dispatchEvent(new Event("change", { bubbles: true }));
    });
  });

  updatePlanActiveButtons();
  updateIncludedImages();
}

function animateCounter(counter) {
  const target = Number(counter.dataset.target) || 0;
  let current = 0;
  const increment = Math.max(1, Math.ceil(target / 60));

  function step() {
    current += increment;
    if (current >= target) {
      counter.textContent = `${target}%`;
      return;
    }
    counter.textContent = `${current}%`;
    requestAnimationFrame(step);
  }

  step();
}

function setupCounters() {
  const counters = document.querySelectorAll(".counter");
  const section = document.getElementById("stats");
  let hasAnimated = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasAnimated) {
          hasAnimated = true;
          counters.forEach((counter) => animateCounter(counter));
          observer.disconnect();
        }
      });
    },
    { threshold: 0.35 }
  );

  observer.observe(section);
}

function setupMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function setupCollectionAccordion() {
  const accordion = document.getElementById("collectionAccordion");
  if (!accordion) return;

  const items = accordion.querySelectorAll(".acc-item");

  items.forEach((item) => {
    const btn = item.querySelector(".acc-btn");
    const panel = item.querySelector(".acc-panel");
    const plus = item.querySelector(".acc-plus");
    if (!btn || !panel || !plus) return;

    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
      plus.textContent = expanded ? "+" : "-";
    });
  });
}

function init() {
  setupMobileMenu();
  setupGallery();
  setupProductOptions();
  setupCounters();
  setupCollectionAccordion();
  setupPlanFragranceButtons();
}

init();
