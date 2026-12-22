/**
 * ===================================================================
 * APPSPHERE — MODERN DARK NETFLIX-INSPIRED PORTFOLIO ENGINE
 * ===================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  let activeCategory = "All";
  let searchQuery = "";

  /* --------------------------------------------------------------------------
     1. Toast Notification System
     -------------------------------------------------------------------------- */
  const showToast = (message, type = "info") => {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  };

  /* --------------------------------------------------------------------------
     2. Navigation & Search Controller
     -------------------------------------------------------------------------- */
  const initNavbar = () => {
    const searchInput = document.getElementById("app-search-input");
    const clearSearchBtn = document.getElementById("clear-search-btn");
    const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (searchInput) {
      let debounceTimer = null;
      searchInput.addEventListener("input", (e) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          searchQuery = e.target.value;
          if (clearSearchBtn) {
            clearSearchBtn.classList.toggle("hidden", !searchQuery.trim());
          }
          renderAllProjectRows();
        }, 150);
      });
    }

    if (clearSearchBtn) {
      clearSearchBtn.onclick = () => {
        searchQuery = "";
        if (searchInput) searchInput.value = "";
        clearSearchBtn.classList.add("hidden");
        renderAllProjectRows();
      };
    }

    if (mobileMenuToggle && navMenu) {
      mobileMenuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        mobileMenuToggle.setAttribute("aria-expanded", navMenu.classList.contains("active"));
      });
    }

    // Keyboard Escape to close modals
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAppModal();
        if (navMenu) navMenu.classList.remove("active");
      }
    });
  };

  initNavbar();

  /* --------------------------------------------------------------------------
     3. Category Filter Tabs
     -------------------------------------------------------------------------- */
  const initCategoryTabs = () => {
    const tabs = document.querySelectorAll(".tab-pill");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activeCategory = tab.dataset.category;
        tabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        renderAllProjectRows();
      });
    });
  };

  initCategoryTabs();

  /* --------------------------------------------------------------------------
     4. Project Poster Card Creator
     -------------------------------------------------------------------------- */
  const createProjectCard = (app) => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View details for ${app.name}`);
    card.dataset.appId = app.id;

    const techChips = (app.techStack || [app.category]).slice(0, 3);
    const categoryLabel = app.category || "Project";
    const iconClass = app.category === "AI" ? "fa-brain text-purple" :
                      app.category === "Safety" ? "fa-shield-halved text-blue" :
                      app.category === "Mobile" ? "fa-mobile-screen text-blue" : "fa-laptop-code text-purple";

    card.innerHTML = `
      <div class="card-top-gradient">
        <div class="card-icon-box">
          <i class="fa-solid ${iconClass}"></i>
        </div>
        <span class="card-badge-category">${categoryLabel}</span>
      </div>

      <div class="card-body-content">
        <div>
          <h3 class="card-app-title">${app.name}</h3>
          <p class="card-app-impact">${app.impact || app.tagline || app.description}</p>

          <div class="card-tech-chips">
            ${techChips.map((t) => `<span class="tech-chip-item">${t}</span>`).join("")}
          </div>
        </div>

        <div class="card-action-bar">
          <span class="card-link-text">Explore Project <i class="fa-solid fa-arrow-right card-arrow-icon"></i></span>
          ${app.status ? `<span class="card-badge-category" style="font-size: 0.68rem;">${app.status}</span>` : ''}
        </div>
      </div>
    `;

    card.addEventListener("click", () => openAppModal(app));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openAppModal(app);
      }
    });

    return card;
  };

  /* --------------------------------------------------------------------------
     5. Render Horizontal Project Rows & Search Filtering
     -------------------------------------------------------------------------- */
  const getFilteredApps = () => {
    if (typeof APPS_DATA === "undefined" || !Array.isArray(APPS_DATA)) return [];

    return APPS_DATA.filter((app) => {
      const catMatch = activeCategory === "All" || app.category === activeCategory;
      if (!catMatch) return false;

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      return (
        app.name.toLowerCase().includes(q) ||
        (app.tagline || "").toLowerCase().includes(q) ||
        (app.category || "").toLowerCase().includes(q) ||
        (app.description || "").toLowerCase().includes(q) ||
        (app.techStack || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  };

  const renderAllProjectRows = () => {
    const aiTrack = document.getElementById("ai-powered-track");
    const appsTrack = document.getElementById("apps-platforms-track");
    const emptyState = document.getElementById("search-empty-state");

    const filtered = getFilteredApps();

    if (!filtered.length) {
      if (aiTrack) aiTrack.innerHTML = "";
      if (appsTrack) appsTrack.innerHTML = "";
      if (emptyState) emptyState.classList.remove("hidden");
      return;
    }

    if (emptyState) emptyState.classList.add("hidden");

    // Filter AI Apps
    const aiApps = filtered.filter((a) => a.category === "AI" || (a.tags && a.tags.includes("AI")));
    // Filter Apps & Platforms (Web, Mobile, Safety, Education, Frontend UI)
    const otherApps = filtered.filter((a) => a.category !== "AI" && (!a.tags || !a.tags.includes("AI")));

    if (aiTrack) {
      aiTrack.innerHTML = "";
      (aiApps.length ? aiApps : filtered).forEach((app) => {
        aiTrack.appendChild(createProjectCard(app));
      });
    }

    if (appsTrack) {
      appsTrack.innerHTML = "";
      (otherApps.length ? otherApps : filtered).forEach((app) => {
        appsTrack.appendChild(createProjectCard(app));
      });
    }
  };

  /* --------------------------------------------------------------------------
     6. Row Navigation Arrows Handler
     -------------------------------------------------------------------------- */
  const initRowArrows = () => {
    document.querySelectorAll(".project-row-section").forEach((section) => {
      const track = section.querySelector(".projects-horizontal-track");
      const prevBtn = section.querySelector(".row-prev");
      const nextBtn = section.querySelector(".row-next");

      if (track && prevBtn) {
        prevBtn.onclick = () => track.scrollBy({ left: -340, behavior: "smooth" });
      }
      if (track && nextBtn) {
        nextBtn.onclick = () => track.scrollBy({ left: 340, behavior: "smooth" });
      }
    });
  };

  renderAllProjectRows();
  initRowArrows();

  /* --------------------------------------------------------------------------
     7. Project Preview Window Modal
     -------------------------------------------------------------------------- */
  const modal = document.getElementById("app-detail-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalCloseBtn = document.getElementById("modal-close-btn");

  const openAppModal = (app) => {
    if (!modal || !app) return;

    document.getElementById("modal-hero-bg").src = app.heroImage || (app.screenshots && app.screenshots[0]) || app.icon;
    document.getElementById("modal-app-category").textContent = app.category;
    document.getElementById("modal-app-title").textContent = app.name;
    document.getElementById("modal-app-tagline").textContent = app.tagline;
    document.getElementById("modal-app-description").textContent = app.description || app.tagline;

    const downloadBtn = document.getElementById("modal-download-btn");
    const websiteBtn = document.getElementById("modal-website-btn");
    const githubBtn = document.getElementById("modal-github-btn");

    if (downloadBtn) {
      if (app.apkUrl && app.apkUrl.trim() !== "" && app.apkUrl !== "#") {
        downloadBtn.href = app.apkUrl;
        downloadBtn.classList.remove("hidden");
      } else {
        downloadBtn.classList.add("hidden");
      }
    }

    if (websiteBtn) {
      if (app.websiteUrl && app.websiteUrl.trim() !== "" && app.websiteUrl !== "#") {
        websiteBtn.href = app.websiteUrl;
        websiteBtn.classList.remove("hidden");
      } else {
        websiteBtn.classList.add("hidden");
      }
    }

    if (githubBtn) {
      if (app.githubUrl && app.githubUrl.trim() !== "" && app.githubUrl !== "#") {
        githubBtn.href = app.githubUrl;
        githubBtn.classList.remove("hidden");
      } else {
        githubBtn.classList.add("hidden");
      }
    }

    // Tech Stack Badges
    const techStackContainer = document.getElementById("modal-tech-pills");
    if (techStackContainer) {
      techStackContainer.innerHTML = (app.techStack || [app.category])
        .map((t) => `<span class="skill-pill"><i class="fa-solid fa-code text-blue"></i> ${t}</span>`)
        .join("");
    }

    // Key Highlights
    const featuresList = document.getElementById("modal-features-list");
    if (featuresList) {
      featuresList.innerHTML = (app.features || app.highlights || [])
        .map((f) => `<li>${f}</li>`)
        .join("");
    }

    // Screenshots
    const screenshotsSection = document.getElementById("modal-screenshots-section");
    const screenshotsTrack = document.getElementById("modal-screenshots-track");
    if (screenshotsTrack && screenshotsSection) {
      if (app.screenshots && app.screenshots.length) {
        screenshotsSection.classList.remove("hidden");
        screenshotsTrack.innerHTML = app.screenshots
          .map((img, i) => `<img src="${img}" alt="Screenshot ${i+1}" loading="lazy">`)
          .join("");
      } else {
        screenshotsSection.classList.add("hidden");
      }
    }

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  };

  const closeAppModal = () => {
    if (modal) {
      modal.classList.add("hidden");
      document.body.style.overflow = "";
    }
  };

  if (modalBackdrop) modalBackdrop.onclick = closeAppModal;
  if (modalCloseBtn) modalCloseBtn.onclick = closeAppModal;

  /* --------------------------------------------------------------------------
     8. Reset Search Button Handler
     -------------------------------------------------------------------------- */
  const resetSearchBtn = document.getElementById("reset-search-btn");
  if (resetSearchBtn) {
    resetSearchBtn.onclick = () => {
      searchQuery = "";
      activeCategory = "All";
      const searchInput = document.getElementById("app-search-input");
      if (searchInput) searchInput.value = "";
      document.querySelectorAll(".tab-pill").forEach((t) => t.classList.remove("active"));
      const allTab = document.querySelector('.tab-pill[data-category="All"]');
      if (allTab) allTab.classList.add("active");
      renderAllProjectRows();
    };
  }
});
