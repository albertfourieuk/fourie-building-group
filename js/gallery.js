/**
 * Fourie Building Group — Interactive Project Gallery & Dedicated School
 * Showcase Renderer + Full-Screen Frosted Lightbox
 */

(function () {
  const CHECK_ICON =
    '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4.5 10.5L8.2 14.2L15.8 6.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  let activeLightboxItems = [];
  let activeLightboxIndex = 0;
  let activeFilter = "all";
  let touchStartX = 0;

  /* ------------------------------------------------------------------------
     1. Render Standout Dedicated School Sections (#schools-list)
     ------------------------------------------------------------------------ */
  function renderSchools() {
    const container = document.getElementById("schools-list");
    const schools = window.FBG_SCHOOLS || [];
    if (!container || !schools.length) return;

    container.innerHTML = schools
      .map(function (school, schoolIdx) {
        const firstImg = school.images[0];
        const thumbsHtml = school.images
          .map(function (img, imgIdx) {
            return `
              <button
                type="button"
                class="school-thumb-btn ${imgIdx === 0 ? "is-active" : ""}"
                data-school-idx="${schoolIdx}"
                data-img-idx="${imgIdx}"
                aria-label="View ${img.label} for ${school.name}"
              >
                <img src="${img.src}" alt="${img.alt}" loading="lazy" />
                <span class="school-thumb-caption">${img.label}</span>
              </button>
            `;
          })
          .join("");

        const specsHtml = school.specs
          .map(function (spec) {
            return `
              <div>
                <span class="school-spec-label">${spec.label}</span>
                <span class="school-spec-val">${spec.value}</span>
              </div>
            `;
          })
          .join("");

        const highlightsHtml = school.highlights
          .map(function (item) {
            return `<li>${CHECK_ICON}<span>${item}</span></li>`;
          })
          .join("");

        return `
          <article class="school-feature reveal" id="school-${school.id}">
            <div class="school-media-col">
              <div
                class="school-stage"
                role="button"
                tabindex="0"
                data-school-open="${schoolIdx}"
                aria-label="Open full-screen gallery for ${school.name}"
              >
                <img
                  id="school-stage-img-${schoolIdx}"
                  src="${firstImg.src}"
                  alt="${firstImg.alt}"
                  loading="lazy"
                />
                <span class="school-expand-hint">View photos (${school.images.length})</span>
              </div>
              <div class="school-thumbs">
                ${thumbsHtml}
              </div>
            </div>

            <div class="school-info-col">
              <div>
                <div class="school-meta-top">
                  <span class="school-index">${school.badge}</span>
                  <span class="school-location">· ${school.location}</span>
                </div>
                <h3 class="school-name">${school.name}</h3>
                <p class="school-subtitle">${school.subtitle}</p>
                <p class="school-summary">${school.summary}</p>
                <div class="school-specs">${specsHtml}</div>
                <ul class="school-highlights">${highlightsHtml}</ul>
              </div>
              <div class="school-actions">
                <a
                  href="#contact"
                  class="btn btn--primary btn--sm"
                  data-prefill-service="${school.enquiryTopic}"
                  data-prefill-note="Enquiry regarding a school project similar to ${school.name}"
                >
                  Enquire About School Works
                </a>
                <button
                  type="button"
                  class="text-link"
                  style="background:none;border:0;padding:0;"
                  data-school-open="${schoolIdx}"
                >
                  Inspect gallery &rsaquo;
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Track active image per school card
    const schoolActiveImg = schools.map(function () {
      return 0;
    });

    // Thumbnail switching
    container.querySelectorAll(".school-thumb-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const sIdx = Number(btn.getAttribute("data-school-idx"));
        const iIdx = Number(btn.getAttribute("data-img-idx"));
        const school = schools[sIdx];
        const img = school.images[iIdx];
        schoolActiveImg[sIdx] = iIdx;

        const stageImg = document.getElementById("school-stage-img-" + sIdx);
        if (stageImg) {
          stageImg.src = img.src;
          stageImg.alt = img.alt;
        }

        const card = btn.closest(".school-feature");
        card.querySelectorAll(".school-thumb-btn").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
      });
    });

    // Open Lightbox for a specific school's photo set
    function openSchoolLightbox(sIdx) {
      const school = schools[sIdx];
      const items = school.images.map(function (img) {
        return {
          title: school.name + " — " + img.label,
          categoryLabel: "School & Kura Builds",
          location: school.location,
          image: img.src,
          alt: img.alt,
          fullDesc: school.summary,
          deliverables: school.highlights,
          serviceValue: "School Projects"
        };
      });
      openLightbox(items, schoolActiveImg[sIdx] || 0);
    }

    container.querySelectorAll("[data-school-open]").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        openSchoolLightbox(Number(trigger.getAttribute("data-school-open")));
      });
      trigger.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openSchoolLightbox(Number(trigger.getAttribute("data-school-open")));
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Interactive Filterable Project Gallery (#gallery-grid)
     ------------------------------------------------------------------------ */
  function getFilteredProjects() {
    const all = window.FBG_PROJECTS || [];
    if (activeFilter === "all") return all;
    return all.filter(function (p) {
      return p.category === activeFilter;
    });
  }

  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    const countEl = document.getElementById("gallery-count");
    if (!grid) return;

    const list = getFilteredProjects();
    if (countEl) {
      countEl.textContent =
        list.length === 1 ? "1 featured project" : list.length + " featured projects";
    }

    grid.innerHTML = list
      .map(function (proj, idx) {
        return `
          <button
            type="button"
            class="project-card is-entering"
            style="animation-delay: ${Math.min(idx * 45, 220)}ms;"
            data-gallery-idx="${idx}"
            aria-label="Inspect project: ${proj.title}"
          >
            <div class="project-card-media">
              <img src="${proj.image}" alt="${proj.alt}" loading="lazy" />
              <span class="project-card-cat">${proj.categoryLabel}</span>
            </div>
            <div class="project-card-body">
              <span class="project-card-location">${proj.location}</span>
              <h3 class="project-card-title">${proj.title}</h3>
              <p class="project-card-desc">${proj.shortDesc}</p>
              <span class="project-card-cta">View project details &rsaquo;</span>
            </div>
          </button>
        `;
      })
      .join("");

    grid.querySelectorAll(".project-card").forEach(function (card) {
      card.addEventListener("click", function () {
        const idx = Number(card.getAttribute("data-gallery-idx"));
        const items = list.map(function (p) {
          return {
            title: p.title,
            categoryLabel: p.categoryLabel,
            location: p.location,
            image: p.image,
            alt: p.alt,
            fullDesc: p.fullDesc,
            deliverables: p.deliverables,
            serviceValue: mapCategoryToService(p.category)
          };
        });
        openLightbox(items, idx);
      });
    });
  }

  function mapCategoryToService(cat) {
    if (cat === "schools") return "School Projects";
    if (cat === "planning") return "Planning & Project Management";
    return "Renovations & Additions";
  }

  function initFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFilter = btn.getAttribute("data-filter") || "all";
        filterButtons.forEach(function (b) {
          const isCurrent = b === btn;
          b.classList.toggle("is-active", isCurrent);
          b.setAttribute("aria-pressed", String(isCurrent));
        });
        renderGallery();
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Full-Screen Frosted Lightbox Modal
     ------------------------------------------------------------------------ */
  function openLightbox(items, index) {
    const modal = document.getElementById("project-lightbox");
    if (!modal || !items.length) return;
    activeLightboxItems = items;
    activeLightboxIndex = index;
    updateLightboxView();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    const closeBtn = document.getElementById("lightbox-close-btn");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const modal = document.getElementById("project-lightbox");
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    if (!activeLightboxItems.length) return;
    activeLightboxIndex =
      (activeLightboxIndex + delta + activeLightboxItems.length) %
      activeLightboxItems.length;
    updateLightboxView();
  }

  function updateLightboxView() {
    const item = activeLightboxItems[activeLightboxIndex];
    if (!item) return;

    const imgEl = document.getElementById("lightbox-img");
    const catEl = document.getElementById("lightbox-cat");
    const titleEl = document.getElementById("lightbox-title");
    const descEl = document.getElementById("lightbox-desc");
    const listEl = document.getElementById("lightbox-deliverables");
    const counterEl = document.getElementById("lightbox-counter");
    const enquireBtn = document.getElementById("lightbox-enquire-btn");
    const prevBtn = document.getElementById("lightbox-prev-btn");
    const nextBtn = document.getElementById("lightbox-next-btn");

    if (imgEl) {
      imgEl.src = item.image;
      imgEl.alt = item.alt;
    }
    if (catEl) {
      catEl.textContent = item.categoryLabel + " · " + item.location;
    }
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.fullDesc;
    if (listEl) {
      listEl.innerHTML = (item.deliverables || [])
        .map(function (d) {
          return "<li>" + CHECK_ICON + "<span>" + d + "</span></li>";
        })
        .join("");
    }
    if (counterEl) {
      counterEl.textContent =
        activeLightboxIndex + 1 + " / " + activeLightboxItems.length;
    }
    const multi = activeLightboxItems.length > 1;
    if (prevBtn) prevBtn.style.display = multi ? "inline-flex" : "none";
    if (nextBtn) nextBtn.style.display = multi ? "inline-flex" : "none";

    if (enquireBtn) {
      enquireBtn.setAttribute("data-prefill-service", item.serviceValue || "Renovations & Additions");
      enquireBtn.setAttribute(
        "data-prefill-note",
        "Hi team, I'd like to discuss a project similar to: " + item.title + "."
      );
    }
  }

  function initLightboxEvents() {
    const modal = document.getElementById("project-lightbox");
    if (!modal) return;

    const closeBtn = document.getElementById("lightbox-close-btn");
    const prevBtn = document.getElementById("lightbox-prev-btn");
    const nextBtn = document.getElementById("lightbox-next-btn");
    const enquireBtn = document.getElementById("lightbox-enquire-btn");

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", function () { stepLightbox(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { stepLightbox(1); });

    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeLightbox();
    });

    if (enquireBtn) {
      enquireBtn.addEventListener("click", function () {
        closeLightbox();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });

    // Mobile swipe navigation
    modal.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    modal.addEventListener(
      "touchend",
      function (e) {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 48) {
          stepLightbox(diff < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderSchools();
    initFilters();
    renderGallery();
    initLightboxEvents();
  });
})();
