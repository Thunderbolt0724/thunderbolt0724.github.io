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
    "retail-kpi": {
      category: "Coursework • Analytics & SQL",
      title: "Retail Inventory & Sales KPI Dashboard",
      overview:
        "Built a structured analytical model to help store managers spot stockout risks, slow-moving SKUs, and margin drivers.",
      highlights: [
        "Normalized product, supplier, and transaction tables into a 3NF relational model before querying.",
        "Created SQL views for sell-through rate, days of inventory on hand, and category gross margin.",
        "Summarized findings in a clean executive dashboard with conditional alerts for reorder points."
      ],
      outcome: "Demonstrated end-to-end data literacy from raw tables to actionable business KPIs."
    },
    "campus-workflow": {
      category: "Coursework • Systems & Strategy",
      title: "Campus Organization Workflow Redesign",
      overview:
        "Analyzed a manual student-club onboarding and event attendance workflow to reduce duplicate data entry and missed follow-ups.",
      highlights: [
        "Interviewed stakeholders to document current pain points and build an As-Is BPMN process diagram.",
        "Proposed a To-Be workflow integrating digital check-in forms with a single member roster.",
        "Drafted an Entity-Relationship diagram and functional requirements specification."
      ],
      outcome: "Cut projected manual spreadsheet reconciliation steps by over 60% in the proposed design."
    },
    "portfolio-ai": {
      category: "MIS 3305 • Web & AI",
      title: "AI-Assisted Portfolio & Static Assistant",
      overview:
        "Designed and built this responsive personal portfolio website using pure HTML5, CSS3, and vanilla JavaScript hosted on GitHub Pages.",
      highlights: [
        "Implemented semantic HTML landmarks, skip links, keyboard shortcuts (Ctrl+K), and dark/light theme persistence.",
        "Added a zero-backend client-side Portfolio Assistant to let visitors query skills, projects, and contact info.",
        "Documented AI collaboration, verification checks, and accessibility trade-offs in a 700+ word reflection."
      ],
      outcome: "Meets all static hosting constraints (no backend or database) while delivering interactive UX."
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
        <p><strong>Result:</strong> ${data.outcome}</p>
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

    if (q.includes("skill") || q.includes("sql") || q.includes("html") || q.includes("excel")) {
      return "Kenny's core toolkit covers SQL & relational modeling, Excel/Power BI KPI dashboards, HTML5/CSS3/JavaScript, GitHub Pages, BPMN workflow design, and responsible AI-assisted prototyping.";
    }
    if (q.includes("project") || q.includes("work") || q.includes("portfolio") || q.includes("case")) {
      return "Featured projects include: (1) Retail Inventory & Sales KPI Dashboard (SQL & Excel), (2) Campus Organization Workflow Redesign (BPMN & ER modeling), and (3) this AI-Assisted Portfolio & Static Assistant on GitHub Pages.";
    }
    if (q.includes("education") || q.includes("school") || q.includes("goal") || q.includes("major") || q.includes("about")) {
      return "Kenny is pursuing a B.B.A. in Management Information Systems (MIS 3305, Database Management, Systems Analysis). His goal is an internship in Business Systems Analysis, Data Analytics, or IT Consulting.";
    }
    if (q.includes("contact") || q.includes("email") || q.includes("linkedin") || q.includes("github") || q.includes("resume") || q.includes("pdf")) {
      return "You can reach Kenny at kenny.yip.mis@example.com, visit github.com/Thunderbolt0724, or download his formatted PDF resume directly from the Resume buttons on this page.";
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
    return "Try asking about Kenny's skills, projects, education/goals, or contact & resume info—or use the quick buttons above!";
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
