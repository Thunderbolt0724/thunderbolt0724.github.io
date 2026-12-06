(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileLinks = document.querySelectorAll(".mobile-link");
  const navLinks = document.querySelectorAll(".nav-link");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const emailLink = document.getElementById("email-link");
  const toastEl = document.getElementById("toast");

  // Project case study modal elements
  const projectModal = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalCategory = document.getElementById("modal-category");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  // Portfolio assistant modal elements
  const assistantModal = document.getElementById("assistant-modal");
  const cmdPaletteBtn = document.getElementById("cmd-palette-btn");
  const heroAiTrigger = document.getElementById("hero-ai-trigger");
  const assistantClose = document.getElementById("assistant-close");
  const assistantForm = document.getElementById("assistant-form");
  const assistantInput = document.getElementById("assistant-input");
  const assistantLog = document.getElementById("assistant-log");
  const chipButtons = document.querySelectorAll(".chip-btn");

  let lastFocusedEl = null;
  let toastTimer = null;

  // 1. Theme Persistence
  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  const initialTheme = savedTheme || (prefersLight ? "light" : "dark");
  applyTheme(initialTheme);

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      const isLight = theme === "light";
      themeToggle.setAttribute("aria-pressed", String(isLight));
      themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("portfolio-theme", next);
    });
  }

  // 2. Mobile Navigation Drawer
  function setMobileMenu(open) {
    if (!mobileDrawer || !mobileMenuToggle) return;
    mobileDrawer.hidden = !open;
    mobileMenuToggle.setAttribute("aria-expanded", String(open));
  }

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener("click", () => {
      const isOpen = mobileMenuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });
  }

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setMobileMenu(false));
  });

  // 3. Scroll Reveal & Active Navigation
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const sections = document.querySelectorAll("main section[id]");
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((section) => navObserver.observe(section));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // 4. Project Filtering
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.hidden = !matches;
      });
    });
  });

  // 5. Case Study Modal Data & Handlers
  const caseStudies = {
    "inventory-erp": {
      category: "Custom Made Inventory • Operations & ERP",
      title: "Automated Inventory & Odoo 17 Freight Buildout",
      overview:
        "Delivered three high-impact operational systems initiatives during my Summer 2026 Operations Internship in St. Petersburg, FL.",
      highlights: [
        "Engineered an automated inventory replenishment worksheet integrated into Claude Enterprise, giving leadership full visibility across 12,000 SKUs and reducing stockouts by 20%.",
        "Architected freight services buildout in Odoo 17 ERP, achieving 100% coverage of freight lanes across 18 domestic and international carriers with 2 years of cost history.",
        "Analyzed vendor shipping datasets to uncover a 22% lead-time variance discrepancy and implemented a fix that boosted forecasting accuracy by 55%."
      ],
      outcome: "Improved inventory visibility, carrier rate comparisons, and supply chain forecast reliability."
    },
    "procurement-db": {
      category: "Trinity Services Group • Procurement & Data",
      title: "Procurement Database & Contract Consolidation",
      overview:
        "Modernized purchasing data and contract visibility across multi-facility foodservice operations during my Winter 2025–2026 Procurement Internship in Oldsmar, FL.",
      highlights: [
        "Researched and transformed 1,400+ product descriptions into a clear decision-making tool, driving $80,000 in monthly savings and a 24% increase in contract utilization.",
        "Consolidated distributor and account data in Smartsheet, integrating internal business unit details across 360 facilities and 71 distribution centers.",
        "Validated and consolidated 480 contracts into one unified spreadsheet detailing products, pricing, and rebate structures."
      ],
      outcome: "Enabled order guide optimization and reduced net pricing across all 360 facilities."
    },
    "wags-for-tags": {
      category: "501(c)(3) Nonprofit • Leadership",
      title: "Wags For Tags — National Rescue Impact",
      overview:
        "Founded and led a 501(c)(3) nonprofit organization providing free custom pet ID tags for dogs and cats awaiting adoption nationwide (Jan 2023 – Dec 2025).",
      highlights: [
        "Structured the nonprofit from the ground up, forming a board of directors, securing funding, and completing all state and federal filings.",
        "Distributed 10,000+ custom pet ID tags to 76+ animal shelters, rescue groups, and foster homes across 30 states.",
        "Raised over $5,500 through community outreach, merchandise sales, and donation campaigns."
      ],
      outcome: "Created lasting operational infrastructure supporting animal welfare across 30 U.S. states."
    },
    "portfolio-ai": {
      category: "MIS 3305 • Web & AI",
      title: "AI-Assisted Portfolio & Static Assistant",
      overview:
        "Designed and deployed this personal portfolio website using pure HTML5, CSS3, and vanilla JavaScript hosted on GitHub Pages.",
      highlights: [
        "Implemented semantic HTML landmarks, skip links, keyboard shortcuts (Ctrl+K), and dark/light theme persistence.",
        "Added a zero-backend client-side Portfolio Assistant so visitors can query skills, internships, education, and contact info.",
        "Documented AI collaboration, verification checks, and accessibility trade-offs in a 650+ word reflection."
      ],
      outcome: "Meets all static GitHub Pages constraints (no backend or database) with accessible interactive UX."
    }
  };

  function openModal(modal, opener) {
    lastFocusedEl = opener || document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector("button");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal) {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = caseStudies[btn.dataset.project];
      if (!data || !projectModal) return;
      modalCategory.textContent = data.category;
      modalTitle.textContent = data.title;
      modalBody.innerHTML = `
        <p>${data.overview}</p>
        <h4>Key Contributions</h4>
        <ul>${data.highlights.map((item) => `<li>${item}</li>`).join("")}</ul>
        <p><strong>Impact:</strong> ${data.outcome}</p>
      `;
      openModal(projectModal, btn);
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", () => closeModal(projectModal));
  }
  if (projectModal) {
    projectModal.addEventListener("click", (e) => {
      if (e.target === projectModal) closeModal(projectModal);
    });
  }

  // 6. Copy Email & Toast
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  if (copyEmailBtn && emailLink) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = emailLink.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  // 7. Client-Side Portfolio Assistant (Zero-Backend)
  function openAssistant(opener) {
    if (!assistantModal) return;
    openModal(assistantModal, opener);
    if (assistantInput) assistantInput.focus();
  }

  if (cmdPaletteBtn) {
    cmdPaletteBtn.addEventListener("click", () => openAssistant(cmdPaletteBtn));
  }
  if (heroAiTrigger) {
    heroAiTrigger.addEventListener("click", () => openAssistant(heroAiTrigger));
  }
  if (assistantClose) {
    assistantClose.addEventListener("click", () => closeModal(assistantModal));
  }
  if (assistantModal) {
    assistantModal.addEventListener("click", (e) => {
      if (e.target === assistantModal) closeModal(assistantModal);
    });
  }

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (assistantModal && assistantModal.hidden) {
        openAssistant(document.activeElement);
      } else if (assistantModal) {
        closeModal(assistantModal);
      }
    }
    if (e.key === "Escape") {
      if (projectModal && !projectModal.hidden) closeModal(projectModal);
      if (assistantModal && !assistantModal.hidden) closeModal(assistantModal);
      setMobileMenu(false);
    }
  });

  function appendMessage(text, sender) {
    const div = document.createElement("div");
    div.className = `assistant-msg ${sender}`;
    div.textContent = text;
    assistantLog.appendChild(div);
    assistantLog.scrollTop = assistantLog.scrollHeight;
  }

  function getAssistantReply(query) {
    const q = query.toLowerCase();

    if (q.includes("skill") || q.includes("cert") || q.includes("odoo") || q.includes("excel") || q.includes("smartsheet")) {
      return "Kenny's technical toolkit includes Odoo 17 (ERP), Smartsheet, Claude Enterprise AI workflows, Microsoft Office (MOS 2019 certified in Excel, PowerPoint, Word; Recertified Excel Associate 2025), Adobe Photoshop, Final Cut Pro X, and HTML/CSS/JS.";
    }
    if (q.includes("project") || q.includes("intern") || q.includes("work") || q.includes("wags") || q.includes("custom made") || q.includes("trinity")) {
      return "Highlights include: (1) Operations Intern at Custom Made Inventory (12,000-SKU replenishment in Claude Enterprise, Odoo 17 freight buildout across 18 carriers, +55% forecast accuracy), (2) Procurement Intern at Trinity Services Group ($80K/mo savings across 360 facilities), and (3) Founder of Wags For Tags (10,000+ pet ID tags across 30 states).";
    }
    if (q.includes("education") || q.includes("baylor") || q.includes("gpa") || q.includes("honor") || q.includes("goal") || q.includes("major")) {
      return "Kenny attends Baylor University (Expected Graduation: May 2029) in Baylor Business Scholars, studying Finance, MIS, and Supply Chain Management with a 3.84 GPA (1460 SAT), Dean's List (Fall 2025, Spring 2026), Baylor Distinction Award, and Baylor Faculty Scholarship.";
    }
    if (q.includes("interest") || q.includes("hobby") || q.includes("hobbies")) {
      return "Outside of business and technology, Kenny enjoys Volleyball, the NBA, Sports Cards, Star Wars, Baldur's Gate 3, LEGO, Pokémon, Hunger Games, and Batman.";
    }
    if (q.includes("contact") || q.includes("email") || q.includes("linkedin") || q.includes("github") || q.includes("resume") || q.includes("pdf")) {
      return "Reach Kenny at kennethcarlyip@gmail.com, connect on LinkedIn (linkedin.com/in/kenneth-c-yip), visit github.com/Thunderbolt0724, or download his official resume PDF directly from this page.";
    }
    if (q.includes("jump") || q.includes("go to")) {
      const targets = ["home", "about", "skills", "projects", "experience", "contact"];
      const match = targets.find((t) => q.includes(t));
      if (match) {
        closeModal(assistantModal);
        document.getElementById(match)?.scrollIntoView({ behavior: "smooth" });
        return `Navigating to the ${match} section.`;
      }
    }
    return "Try asking about Kenny's Baylor education, Odoo 17 & procurement internships, Wags For Tags, certifications, interests, or contact & resume info!";
  }

  function handleQuery(text) {
    const clean = text.trim();
    if (!clean) return;
    appendMessage(clean, "user");
    const reply = getAssistantReply(clean);
    setTimeout(() => appendMessage(reply, "bot"), 140);
  }

  if (assistantForm) {
    assistantForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleQuery(assistantInput.value);
      assistantInput.value = "";
    });
  }

  chipButtons.forEach((chip) => {
    chip.addEventListener("click", () => {
      handleQuery(chip.textContent);
    });
  });

  // Dynamic footer year
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
