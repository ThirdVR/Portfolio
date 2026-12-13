(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const printBtn = document.getElementById("print-portfolio");
  const toastEl = document.getElementById("toast");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme initialization & toggle
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.setAttribute("data-theme", "dark");
  }

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });

  // Mobile menu toggle
  mobileToggle?.addEventListener("click", () => {
    const isHidden = mobileNav.hasAttribute("hidden");
    if (isHidden) {
      mobileNav.removeAttribute("hidden");
      mobileToggle.setAttribute("aria-expanded", "true");
    } else {
      mobileNav.setAttribute("hidden", "");
      mobileToggle.setAttribute("aria-expanded", "false");
    }
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.setAttribute("hidden", "");
      mobileToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Save as PDF
  printBtn?.addEventListener("click", () => {
    window.print();
  });

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.removeAttribute("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.setAttribute("hidden", "");
    }, 2400);
  }

  // Copy to clipboard
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        const temp = document.createElement("textarea");
        temp.value = value;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        showToast(`Copied: ${value}`);
      }
    });
  });

  // Project category filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";

      filterButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(/\s+/);
        const visible = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !visible);
      });
    });
  });

  // Case study modals
  let activeModal = null;
  let lastTrigger = null;

  function openModal(modalId, trigger) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    activeModal = modal;
    lastTrigger = trigger || null;
    modal.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-close")?.focus();
  }

  function closeModal() {
    if (!activeModal) return;
    activeModal.setAttribute("hidden", "");
    document.body.style.overflow = "";
    activeModal = null;
    lastTrigger?.focus();
    lastTrigger = null;
  }

  document.querySelectorAll(".open-modal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-modal");
      if (id) openModal(id, btn);
    });
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) closeModal();
    });
    backdrop.querySelector(".modal-close")?.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && activeModal) {
      closeModal();
    }
  });

  // BOTANIQ interactive gallery & fullscreen lightbox
  const thumbs = Array.from(document.querySelectorAll(".showcase-thumb"));
  const mainImg = document.getElementById("showcase-main-img");
  const mainCaption = document.getElementById("showcase-caption");
  const mainCounter = document.getElementById("showcase-counter");
  const prevBtn = document.getElementById("showcase-prev");
  const nextBtn = document.getElementById("showcase-next");
  const stageTrigger = document.getElementById("showcase-stage-trigger");
  const openLightboxBtn = document.getElementById("open-botaniq-lightbox");

  const lightbox = document.getElementById("botaniq-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  let currentSlide = 0;
  let lightboxOpen = false;
  let lastLightboxTrigger = null;

  function renderSlide(index) {
    if (!thumbs.length) return;
    currentSlide = (index + thumbs.length) % thumbs.length;
    const active = thumbs[currentSlide];
    const src = active.getAttribute("data-src") || "";
    const alt = active.getAttribute("data-alt") || "";
    const caption = active.getAttribute("data-caption") || "";
    const counterText = `${currentSlide + 1} / ${thumbs.length}`;

    if (mainImg) {
      mainImg.src = src;
      mainImg.alt = alt;
    }
    if (mainCaption) mainCaption.innerHTML = caption;
    if (mainCounter) mainCounter.textContent = counterText;

    if (lightboxImg) {
      lightboxImg.src = src;
      lightboxImg.alt = alt;
    }
    if (lightboxCaption) lightboxCaption.innerHTML = caption;
    if (lightboxCounter) lightboxCounter.textContent = counterText;

    thumbs.forEach((btn, idx) => {
      btn.classList.toggle("is-active", idx === currentSlide);
    });
  }

  function openLightbox(trigger) {
    if (!lightbox) return;
    renderSlide(currentSlide);
    lightboxOpen = true;
    lastLightboxTrigger = trigger || null;
    lightbox.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightboxOpen) return;
    lightbox.setAttribute("hidden", "");
    document.body.style.overflow = "";
    lightboxOpen = false;
    lastLightboxTrigger?.focus();
    lastLightboxTrigger = null;
  }

  thumbs.forEach((btn, idx) => {
    btn.addEventListener("click", () => renderSlide(idx));
  });

  prevBtn?.addEventListener("click", () => renderSlide(currentSlide - 1));
  nextBtn?.addEventListener("click", () => renderSlide(currentSlide + 1));
  stageTrigger?.addEventListener("click", () => openLightbox(stageTrigger));
  openLightboxBtn?.addEventListener("click", () => openLightbox(openLightboxBtn));

  lightboxPrev?.addEventListener("click", () => renderSlide(currentSlide - 1));
  lightboxNext?.addEventListener("click", () => renderSlide(currentSlide + 1));
  lightboxClose?.addEventListener("click", closeLightbox);

  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (!lightboxOpen) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") renderSlide(currentSlide - 1);
    if (event.key === "ArrowRight") renderSlide(currentSlide + 1);
  });
})();
