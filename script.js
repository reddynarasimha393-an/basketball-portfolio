(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("PORTFOLIO_DATA not found. Ensure data.js is loaded before script.js.");
    return;
  }

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  // 1. Hydrate Player / Roster Section
  function renderPlayer() {
    const p = data.player;
    document.title = `${p.name} #${p.jerseyNumber} | Basketball Portfolio`;

    $("#nav-name").textContent = p.shortName || p.name;
    $("#nav-jersey").textContent = `#${p.jerseyNumber}`;
    $("#hero-name").textContent = p.name;
    $("#hero-position").textContent = p.position;
    $("#hero-location").textContent = p.location;
    $("#hero-tagline").textContent = p.tagline;
    $("#hero-bio").textContent = p.bio;
    $("#card-team-tag").textContent = p.teamTag;
    $("#card-jersey").textContent = `#${p.jerseyNumber}`;
    $("#card-status-badge").textContent = p.statusBadge;
    $("#contact-email").textContent = p.email;
    if (p.phone && $("#contact-phone")) {
      $("#contact-phone").textContent = p.phone;
    }
    $("#footer-copy").textContent = `© ${new Date().getFullYear()} ${p.name} #${p.jerseyNumber} · ${p.location.toUpperCase()}`;

    const avatarFrame = $("#avatar-frame");
    if (p.avatarImage) {
      avatarFrame.innerHTML = "";
      const img = document.createElement("img");
      img.src = p.avatarImage;
      img.alt = `${p.name} portrait`;
      avatarFrame.appendChild(img);
    } else {
      $("#avatar-initials").textContent = p.avatarInitials || "AJ";
    }

    const statsGrid = $("#career-stats-grid");
    statsGrid.innerHTML = "";
    p.careerStats.forEach((stat) => {
      const tile = el("div", "stat-tile");
      const top = el("div", "stat-top");
      top.appendChild(el("span", "stat-val", stat.value));
      top.appendChild(el("span", "stat-unit", stat.unit));
      tile.appendChild(top);
      tile.appendChild(el("span", "stat-label", stat.label));
      statsGrid.appendChild(tile);
    });

    const socialsList = $("#socials-list");
    socialsList.innerHTML = "";
    p.socials.forEach((s) => {
      const link = el("a", "social-link");
      link.href = s.url;
      if (s.url.startsWith("http")) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      link.appendChild(el("strong", "", s.label));
      link.appendChild(el("span", "", s.handle));
      socialsList.appendChild(link);
    });

    const eduGrid = $("#education-grid");
    if (eduGrid && Array.isArray(data.education)) {
      eduGrid.innerHTML = "";
      data.education.forEach((edu) => {
        const card = el("article", "edu-card");
        const top = el("div", "edu-top");
        top.appendChild(el("span", "edu-stage", edu.stage));
        top.appendChild(el("span", "edu-period", edu.period));
        card.appendChild(top);
        card.appendChild(el("h3", "edu-school", edu.institution));
        card.appendChild(el("div", "edu-degree", edu.degree));
        const footer = el("div", "edu-footer");
        footer.appendChild(el("span", "mono-label", edu.location));
        footer.appendChild(el("span", "edu-score", edu.score));
        card.appendChild(footer);
        eduGrid.appendChild(card);
      });
    }
  }

  // 2. Interactive Court Shot Chart & Skills
  let activeZoneId = data.courtZones[0]?.id || "three-point";
  let shotAnimFrame = null;

  const ZONE_ORIGINS = {
    "three-point": { x: 112, y: 272 },
    paint: { x: 250, y: 152 },
    "mid-range": { x: 356, y: 162 },
    coach: { x: 250, y: 374 }
  };

  function shootBallToRim(zoneId) {
    const ball = $("#court-shot-ball");
    const spin = $("#court-shot-ball-spin");
    const rim = $("#court-rim");
    if (!ball || !spin) return;

    const from = ZONE_ORIGINS[zoneId] || { x: 250, y: 260 };
    const to = { x: 250, y: 58 };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ball.setAttribute("transform", `translate(${from.x}, ${from.y})`);
      return;
    }

    if (shotAnimFrame) cancelAnimationFrame(shotAnimFrame);
    const duration = 680;
    const start = performance.now();

    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 2.4);
      const x = from.x + (to.x - from.x) * eased;
      const arcLift = Math.sin(t * Math.PI) * 55;
      const scale = 1 + Math.sin(t * Math.PI) * 0.32 - eased * 0.14;
      const y = from.y + (to.y - from.y) * eased - arcLift;

      ball.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(2)})`);
      spin.setAttribute("transform", `rotate(${(t * 420).toFixed(1)})`);

      if (t < 1) {
        shotAnimFrame = requestAnimationFrame(step);
      } else {
        if (rim) {
          rim.classList.add("is-swish");
          setTimeout(() => rim.classList.remove("is-swish"), 320);
        }
      }
    }

    shotAnimFrame = requestAnimationFrame(step);
  }

  function renderZoneTabs() {
    const tabsContainer = $("#zone-tabs");
    tabsContainer.innerHTML = "";
    data.courtZones.forEach((zone) => {
      const btn = el("button", "zone-tab");
      btn.type = "button";
      btn.dataset.zone = zone.id;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(zone.id === activeZoneId));
      if (zone.id === activeZoneId) btn.classList.add("is-active");

      btn.appendChild(el("span", "", zone.shortLabel));
      btn.appendChild(el("span", "", zone.fgPct));
      btn.addEventListener("click", () => selectZone(zone.id));
      tabsContainer.appendChild(btn);
    });
  }

  function selectZone(zoneId, shouldShoot = true) {
    const zone = data.courtZones.find((z) => z.id === zoneId) || data.courtZones[0];
    if (!zone) return;
    activeZoneId = zone.id;
    if (shouldShoot) shootBallToRim(zone.id);

    // Update SVG court highlights
    $$(".court-zone").forEach((g) => {
      g.classList.toggle("is-active", g.dataset.zone === zone.id);
    });

    // Update tabs
    $$(".zone-tab").forEach((tab) => {
      const active = tab.dataset.zone === zone.id;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    // Update detail panel
    const ovrBadge = $("#active-zone-ovr");
    ovrBadge.textContent = zone.fgPct;
    ovrBadge.classList.remove("is-pop");
    void ovrBadge.offsetWidth;
    ovrBadge.classList.add("is-pop");
    setTimeout(() => ovrBadge.classList.remove("is-pop"), 240);
    $("#active-zone-title").textContent = zone.name;
    $("#active-zone-summary").textContent = zone.summary;

    const barsContainer = $("#skills-bars");
    barsContainer.innerHTML = "";
    zone.skills.forEach((skill) => {
      const row = el("div", "skill-row");

      const meta = el("div", "skill-meta");
      meta.appendChild(el("span", "skill-name", skill.name));

      const badges = el("div", "skill-badges");
      badges.appendChild(el("span", "skill-tag", skill.tag));
      badges.appendChild(el("span", "skill-score", `${skill.rating} OVR`));
      meta.appendChild(badges);

      const track = el("div", "skill-track");
      const fill = el("div", "skill-fill");
      fill.style.width = "0%";
      track.appendChild(fill);

      row.appendChild(meta);
      row.appendChild(track);
      barsContainer.appendChild(row);

      requestAnimationFrame(() => {
        fill.style.width = `${Math.min(100, Math.max(0, skill.rating))}%`;
      });
    });
  }

  function bindCourtSvg() {
    $$(".court-zone").forEach((g) => {
      g.addEventListener("click", () => selectZone(g.dataset.zone));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectZone(g.dataset.zone);
        }
      });
    });
  }

  // 3. Works / Highlight Reel + Filter + Box Score Modal
  let activeCategory = "All";

  function renderWorkFilters() {
    const categories = ["All", ...new Set(data.works.map((w) => w.category))];
    const bar = $("#work-filters");
    bar.innerHTML = "";
    categories.forEach((cat) => {
      const btn = el("button", "filter-btn", cat);
      btn.type = "button";
      if (cat === activeCategory) btn.classList.add("is-active");
      btn.addEventListener("click", () => {
        activeCategory = cat;
        $$(".filter-btn", bar).forEach((b) => b.classList.toggle("is-active", b.textContent === cat));
        renderWorks();
        observeRevealTargets();
      });
      bar.appendChild(btn);
    });
  }

  function renderWorks() {
    const grid = $("#works-grid");
    grid.innerHTML = "";
    const filtered = activeCategory === "All"
      ? data.works
      : data.works.filter((w) => w.category === activeCategory);

    filtered.forEach((work) => {
      const card = el("article", "work-card");

      const body = el("div");
      const top = el("div", "work-card-top");
      top.appendChild(el("span", "quarter-pill", work.quarterTag));
      top.appendChild(el("span", "mono-label", `${work.season} · ${work.category}`));
      body.appendChild(top);

      body.appendChild(el("h3", "work-title", work.title));
      body.appendChild(el("p", "work-summary", work.summary));
      body.appendChild(el("div", "work-impact", `★ ${work.impact}`));

      const stackWrap = el("div", "work-stack");
      work.stack.forEach((tech) => stackWrap.appendChild(el("span", "stack-chip", tech)));

      const footer = el("div", "work-footer");
      const btn = el("button", "btn btn-secondary btn-sm", "View Box Score");
      btn.type = "button";
      btn.addEventListener("click", () => openWorkModal(work));

      const links = el("div", "work-links");
      if (work.liveUrl) {
        const live = el("a", "", "Live ↗");
        live.href = work.liveUrl;
        live.target = "_blank";
        live.rel = "noopener noreferrer";
        links.appendChild(live);
      }
      if (work.repoUrl) {
        const repo = el("a", "", "Code ↗");
        repo.href = work.repoUrl;
        repo.target = "_blank";
        repo.rel = "noopener noreferrer";
        links.appendChild(repo);
      }

      footer.appendChild(btn);
      footer.appendChild(links);

      card.appendChild(body);
      card.appendChild(stackWrap);
      card.appendChild(footer);
      grid.appendChild(card);
    });
  }

  const modal = $("#work-modal");
  function openWorkModal(work) {
    $("#modal-quarter").textContent = work.quarterTag;
    $("#modal-season").textContent = `${work.season} · ${work.category}`;
    $("#modal-title").textContent = work.title;
    $("#modal-role").textContent = `ROLE: ${work.role}`;
    $("#modal-summary").textContent = work.summary;
    $("#modal-challenge").textContent = work.challenge;
    $("#modal-solution").textContent = work.solution;

    const metricsEl = $("#modal-metrics");
    metricsEl.innerHTML = "";
    work.metrics.forEach((m) => metricsEl.appendChild(el("span", "metric-badge", m)));

    const stackEl = $("#modal-stack");
    stackEl.innerHTML = "";
    work.stack.forEach((t) => stackEl.appendChild(el("span", "stack-chip", t)));

    const actionsEl = $("#modal-actions");
    actionsEl.innerHTML = "";
    if (work.liveUrl) {
      const liveBtn = el("a", "btn btn-primary btn-sm", "Open Live Project ↗");
      liveBtn.href = work.liveUrl;
      liveBtn.target = "_blank";
      liveBtn.rel = "noopener noreferrer";
      actionsEl.appendChild(liveBtn);
    }
    if (work.repoUrl) {
      const repoBtn = el("a", "btn btn-secondary btn-sm", "Inspect Source ↗");
      repoBtn.href = work.repoUrl;
      repoBtn.target = "_blank";
      repoBtn.rel = "noopener noreferrer";
      actionsEl.appendChild(repoBtn);
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $("#modal-close").focus();
  }

  function closeWorkModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  // 4. Achievements / Championship Banners
  function renderAchievements() {
    const grid = $("#achievements-grid");
    grid.innerHTML = "";
    data.achievements.forEach((item) => {
      const card = el("article", "banner-card");
      const top = el("div", "banner-top");
      top.appendChild(el("span", "banner-year", item.year));
      top.appendChild(el("span", "banner-tier", item.tier));

      card.appendChild(top);
      card.appendChild(el("h3", "banner-title", item.title));
      card.appendChild(el("div", "banner-org", item.org));
      card.appendChild(el("div", "banner-metric", item.metric));
      card.appendChild(el("p", "banner-desc", item.description));
      grid.appendChild(card);
    });
  }

  // 5. Theme Toggle, Mobile Menu, Copy Email & Contact Form
  const THEMES = ["dynasty", "arena", "hardwood"];
  const THEME_ICONS = { dynasty: "★", arena: "☾", hardwood: "☀" };
  const THEME_NAMES = {
    dynasty: "90s Bulls Dynasty",
    arena: "Arena Dark",
    hardwood: "Hardwood Light"
  };

  function initTheme() {
    const saved = localStorage.getItem("hoops-portfolio-theme-v2");
    const theme = THEMES.includes(saved) ? saved : "dynasty";
    applyTheme(theme);

    $("#theme-toggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const nextIdx = (THEMES.indexOf(current) + 1) % THEMES.length;
      applyTheme(THEMES[nextIdx]);
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("hoops-portfolio-theme-v2", theme);
    const btn = $("#theme-toggle");
    $("#theme-icon").textContent = THEME_ICONS[theme] || "★";
    if (btn) {
      btn.title = `Theme: ${THEME_NAMES[theme] || theme} (click to switch)`;
    }
  }

  function initControls() {
    const menuBtn = $("#menu-toggle");
    const navLinks = $("#nav-links");
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    $$("a", navLinks).forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    $("#modal-close").addEventListener("click", closeWorkModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeWorkModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeWorkModal();
    });

    const copyBtn = $("#copy-email-btn");
    copyBtn.addEventListener("click", async () => {
      const email = data.player.email;
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied!";
      } catch {
        copyBtn.textContent = email;
      }
      setTimeout(() => {
        copyBtn.textContent = "Copy Email";
      }, 2000);
    });

    const form = $("#contact-form");
    const feedback = $("#form-feedback");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const sender = String(formData.get("name") || "").trim();
      const senderEmail = String(formData.get("email") || "").trim();
      const topic = String(formData.get("topic") || "").trim();
      const message = String(formData.get("message") || "").trim();
      const subject = encodeURIComponent(`[Portfolio] ${topic} from ${sender}`);
      const body = encodeURIComponent(`From: ${sender} (${senderEmail})\nTopic: ${topic}\n\n${message}`);
      window.location.href = `mailto:${data.player.email}?subject=${subject}&body=${body}`;
      feedback.textContent = `Opening your mail app to send "${topic}" to ${data.player.email}.`;
      form.reset();
    });
  }

  // 6. Scroll Reveal, Career Stat Count-Up & Trading Card 3D Tilt
  let revealObserver = null;

  function observeRevealTargets() {
    const targets = $$(
      ".section-header, .edu-card, .court-panel, .skills-detail-panel, .work-card, .banner-card, .contact-card, .presser-form"
    );
    if (!targets.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      targets.forEach((node) => node.classList.add("reveal-item", "is-visible"));
      return;
    }

    document.documentElement.classList.add("reveal-ready");
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
    }

    targets.forEach((node, idx) => {
      if (!node.classList.contains("reveal-item")) {
        node.classList.add("reveal-item");
        node.style.setProperty("--reveal-delay", `${(idx % 4) * 70}ms`);
        revealObserver.observe(node);
      }
    });
  }

  function animateCareerStats() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    $$(".stat-val").forEach((elNode) => {
      const raw = elNode.textContent.trim();
      const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
      if (!match) return;
      const target = parseFloat(match[1]);
      const suffix = match[2] || "";
      const decimals = (match[1].split(".")[1] || "").length;
      const duration = 850;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        elNode.textContent = `${decimals > 0 ? current.toFixed(decimals) : Math.round(current)}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          elNode.textContent = raw;
        }
      }
      requestAnimationFrame(tick);
    });
  }

  function initCardTilt() {
    const card = $(".player-card");
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    card.addEventListener("mousemove", (e) => {
      if (window.innerWidth < 960) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.classList.add("is-tilting");
      card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("is-tilting");
      card.style.transform = "";
    });
  }

  // Initialize
  renderPlayer();
  renderZoneTabs();
  bindCourtSvg();
  selectZone(activeZoneId, false);
  renderWorkFilters();
  renderWorks();
  renderAchievements();
  initTheme();
  initControls();
  observeRevealTargets();
  animateCareerStats();
  initCardTilt();
})();
