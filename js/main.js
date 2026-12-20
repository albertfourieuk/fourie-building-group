/**
 * Fourie Building Group — Navigation, Scroll Reveal, Service Pre-fill &
 * Switchable Contact Form Handler
 */

(function () {
  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    if (!menuBtn || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    menuBtn.addEventListener("click", function () {
      setOpen(!drawer.classList.contains("is-open"));
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setOpen(false);
      }
    });

    // Clicking the header or footer brand logo smoothly returns to the very top
    document.querySelectorAll('a[href="#top"]').forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        if (drawer.classList.contains("is-open")) {
          setOpen(false);
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
        if (window.history && window.history.replaceState && window.location.hash) {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Subtle Apple-Style Scroll Reveal
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    els.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     3. Pre-fill Contact Form from Project / School CTAs
     ------------------------------------------------------------------------ */
  function initServicePrefill() {
    document.addEventListener("click", function (e) {
      const trigger = e.target.closest("[data-prefill-service]");
      if (!trigger) return;

      const service = trigger.getAttribute("data-prefill-service");
      const note = trigger.getAttribute("data-prefill-note");
      const selectEl = document.getElementById("contact-service");
      const messageEl = document.getElementById("contact-message");

      if (selectEl && service) {
        for (let i = 0; i < selectEl.options.length; i++) {
          if (selectEl.options[i].value === service) {
            selectEl.selectedIndex = i;
            break;
          }
        }
      }
      if (messageEl && note && !messageEl.value.trim()) {
        messageEl.value = note;
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Switchable Contact Form Validation & Submission
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const statusBox = document.getElementById("form-status");
    const submitBtn = document.getElementById("contact-submit-btn");
    if (!form || !statusBox) return;

    function setFieldError(id, hasError) {
      const field = document.getElementById(id);
      if (field) field.closest(".form-field").classList.toggle("has-error", hasError);
    }

    function showStatus(type, message) {
      statusBox.className = "form-status is-visible form-status--" + type;
      statusBox.textContent = message;
    }

    function validate() {
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const phone = form.phone.value.trim();
      const message = form.message.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      setFieldError("contact-name", !name);
      setFieldError("contact-email", !emailValid);
      setFieldError("contact-phone", !phone);
      setFieldError("contact-message", !message);

      return Boolean(name && emailValid && phone && message);
    }

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      statusBox.className = "form-status";

      // Honeypot spam guard
      if (form.website && form.website.value) return;

      if (!validate()) {
        showStatus("error", "Please complete all required fields before sending your enquiry.");
        return;
      }

      const cfg = (window.FBG_CONFIG && window.FBG_CONFIG.contactForm) || { mode: "mailto" };
      const recipient = (window.FBG_CONFIG && window.FBG_CONFIG.email) || "office@fouriebg.co.nz";

      const payload = {
        name: form.name.value.trim(),
        company: form.company.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        service: form.service.value,
        message: form.message.value.trim()
      };

      // Mode 1: Mailto (zero-setup preview mode)
      if (cfg.mode === "mailto") {
        const subject = encodeURIComponent(
          "Website Enquiry (" + payload.service + ") — " + payload.name
        );
        const bodyLines = [
          "Name: " + payload.name,
          payload.company ? "Company / School: " + payload.company : null,
          "Email: " + payload.email,
          "Phone: " + payload.phone,
          "Project Type: " + payload.service,
          "",
          "Message:",
          payload.message
        ].filter(Boolean);
        const mailtoUrl =
          "mailto:" + recipient + "?subject=" + subject + "&body=" + encodeURIComponent(bodyLines.join("\n"));

        showStatus(
          "success",
          "Opening your email app to send your enquiry to " +
            recipient +
            ". You can also call us directly on 021 272 6724 or 027 212 8011."
        );
        window.location.href = mailtoUrl;
        return;
      }

      // Modes 2–4: Async POST (Formspree, Web3Forms, or Host PHP script)
      submitBtn.disabled = true;
      const originalLabel = submitBtn.textContent;
      submitBtn.textContent = "Sending enquiry…";

      try {
        let url = cfg.phpEndpoint || "./contact.php";
        let fetchOptions = {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        };

        if (cfg.mode === "formspree") {
          url = cfg.formspreeEndpoint;
        } else if (cfg.mode === "web3forms") {
          url = "https://api.web3forms.com/submit";
          fetchOptions.body = JSON.stringify(
            Object.assign({ access_key: cfg.web3formsKey, subject: "New Enquiry — Fourie Building Group" }, payload)
          );
        }

        const res = await fetch(url, fetchOptions);
        if (!res.ok) throw new Error("Request failed");

        form.reset();
        showStatus(
          "success",
          "Thank you, " +
            payload.name +
            ". Your message has been sent to the Fourie Building Group team — we will be in touch shortly."
        );
      } catch (_) {
        showStatus(
          "error",
          "We couldn't submit the form automatically right now. Please email " +
            recipient +
            " or call 021 272 6724 / 027 212 8011."
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  function initFooterYear() {
    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initScrollReveal();
    initServicePrefill();
    initContactForm();
    initFooterYear();
  });
})();
