/* CiteSmart Application Logic (Offline-First, localStorage persisted) */
(function () {
  const DATA = window.CITESMART_DATA;
  const STORAGE_KEY = "citesmart_state_v1";

  const defaultState = {
    theme: "light",
    checksCount: 0,
    citations: [],
    activity: [],
    completedGuides: [],
    completedModules: [],
    feedbackList: [],
    bestQuizScore: null,
    tipIndex: 0,
    students: [],
    currentStudentId: null
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return { ...defaultState, ...parsed };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore quota errors */
    }
  }

  const state = loadState();

  /* Helpers */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function addActivity(label, detail, badgeClass = "badge-teal") {
    state.activity.unshift({
      label,
      detail,
      badgeClass,
      time: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric" })
    });
    state.activity = state.activity.slice(0, 6);
    saveState();
    renderDashboard();
  }

  /* Theme */
  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    const sideLabel = $("#theme-label-side");
    if (sideLabel) {
      sideLabel.textContent = state.theme === "dark" ? "Light mode" : "Dark mode";
    }
    saveState();
  }

  function toggleTheme() {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  }

  /* Navigation */
  function switchView(viewName) {
    $$(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${viewName}`));
    $$(".nav-btn, .bottom-btn").forEach((btn) => {
      const isActive = btn.dataset.view === viewName;
      btn.classList.toggle("active", isActive);
      if (isActive) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* Dashboard */
  function renderDashboard() {
    $("#stat-checks").textContent = state.checksCount;
    $("#stat-citations").textContent = state.citations.length;
    $("#stat-quiz").textContent = state.bestQuizScore === null ? "—" : `${state.bestQuizScore}/${DATA.quizQuestions.length}`;
    $("#stat-guides").textContent = `${state.completedGuides.length}/${DATA.guides.length}`;

    const pct = Math.round((state.completedGuides.length / DATA.guides.length) * 100);
    $("#sidebar-progress-pct").textContent = `${pct}%`;
    $("#sidebar-progress-bar").style.width = `${pct}%`;
    $("#sidebar-progress-label").textContent = `${state.completedGuides.length} of ${DATA.guides.length} guides read`;

    const tip = DATA.tips[state.tipIndex % DATA.tips.length];
    $("#tip-category").textContent = tip.category;
    $("#tip-title").textContent = tip.title;
    $("#tip-body").textContent = tip.body;

    const actList = $("#recent-activity-list");
    if (!state.activity.length) {
      actList.innerHTML = `<p class="empty-state">No activity yet. Try checking a scenario or saving a citation!</p>`;
    } else {
      actList.innerHTML = state.activity
        .map(
          (item) => `
          <div class="activity-item">
            <div>
              <strong>${escapeHtml(item.label)}</strong>
              <small>${escapeHtml(item.detail)}</small>
            </div>
            <span class="badge ${item.badgeClass}">${escapeHtml(item.time)}</span>
          </div>`
        )
        .join("");
    }

    renderDashboardLessonsAndProgress();
    renderProgress();
  }

  function renderDashboardLessonsAndProgress() {
    const guidesRatio = state.completedGuides.length / DATA.guides.length;
    const quizRatio = (state.bestQuizScore || 0) / DATA.quizQuestions.length;
    const checkRatio = Math.min(state.checksCount / 2, 1);
    const citeRatio = Math.min(state.citations.length / 2, 1);
    const overall = Math.round(((guidesRatio * 0.4) + (quizRatio * 0.4) + (checkRatio * 0.1) + (citeRatio * 0.1)) * 100);

    let level = "Getting Started";
    if (overall >= 85) level = "CiteSmart Champion";
    else if (overall >= 60) level = "Fair Use Explorer";
    else if (overall >= 30) level = "Attribution Apprentice";

    const overallEl = $("#dash-overall-pct");
    if (!overallEl) return;

    overallEl.textContent = `${overall}%`;
    $("#dash-overall-bar").style.width = `${overall}%`;
    $("#dash-level-badge").textContent = level;
    $("#dash-quiz-score").textContent = state.bestQuizScore === null ? "—" : `${state.bestQuizScore} / ${DATA.quizQuestions.length}`;
    $("#dash-quiz-bar").style.width = `${Math.round(quizRatio * 100)}%`;
    $("#dash-lessons-score").textContent = `${state.completedGuides.length} / ${DATA.guides.length}`;
    $("#dash-lessons-bar").style.width = `${Math.round(guidesRatio * 100)}%`;
    $("#dash-checks-score").textContent = state.checksCount;
    $("#dash-citations-score").textContent = state.citations.length;

    const listEl = $("#dash-lessons-list");
    if (!listEl) return;
    listEl.innerHTML = DATA.guides
      .map((g) => {
        const done = state.completedGuides.includes(g.id);
        return `
        <div class="lesson-row">
          <div class="lesson-row-info">
            <strong>${escapeHtml(g.title)}</strong>
            <small>${escapeHtml(g.tag)} • ${done ? "Completed" : "Not read yet"}</small>
          </div>
          <div class="lesson-row-actions">
            <button class="btn ${done ? "btn-secondary" : "btn-primary"} btn-sm" type="button" data-dash-guide="${g.id}">
              ${done ? "✓ Done" : "Mark Read"}
            </button>
          </div>
        </div>`;
      })
      .join("");

    listEl.querySelectorAll("[data-dash-guide]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.dashGuide;
        if (state.completedGuides.includes(id)) {
          state.completedGuides = state.completedGuides.filter((x) => x !== id);
        } else {
          state.completedGuides.push(id);
          const g = DATA.guides.find((x) => x.id === id);
          if (g) addActivity("Completed Lesson", g.title, "badge-teal");
        }
        saveState();
        renderGuides();
        renderDashboard();
      });
    });
  }

  /* Scenario Learning */
  const scenarioChoices = {};
  function renderScenarios() {
    const list = $("#scenarios-list");
    if (!list || !DATA.scenarios) return;

    const labels = {
      safe: "✓ Safe to Use",
      caution: "⚠ Check License & Cite",
      avoid: "✕ Ask Permission / Avoid"
    };

    const answered = Object.keys(scenarioChoices).length;
    const correctCount = DATA.scenarios.filter((s) => scenarioChoices[s.id] === s.answer).length;
    const scorePill = $("#scenario-score-pill");
    if (scorePill) {
      scorePill.textContent = answered
        ? `${correctCount}/${answered} right (${DATA.scenarios.length} total)`
        : `0 / ${DATA.scenarios.length} decided`;
    }

    list.innerHTML = DATA.scenarios
      .map((s) => {
        const picked = scenarioChoices[s.id];
        const isCorrect = picked && picked === s.answer;
        return `
        <div class="scenario-item">
          <div class="scenario-item-head">
            <span class="badge badge-teal">${escapeHtml(s.context)}</span>
            ${
              picked
                ? `<span class="badge ${isCorrect ? "badge-success" : "badge-danger"}">${isCorrect ? "Good Call" : "Try Again"}</span>`
                : ""
            }
          </div>
          <p>${escapeHtml(s.situation)}</p>
          <div class="scenario-actions">
            ${Object.entries(labels)
              .map(
                ([key, label]) =>
                  `<button class="chip ${picked === key ? "active" : ""}" type="button" data-sc-id="${s.id}" data-sc-choice="${key}">${label}</button>`
              )
              .join("")}
          </div>
          ${
            picked
              ? `<div class="scenario-feedback ${isCorrect ? "correct" : "wrong"}">
                   <strong>${isCorrect ? "✅ Spot on!" : `💡 Best choice: ${labels[s.answer]}`}</strong>
                   <div style="margin-top: 0.25rem;">${escapeHtml(s.explanation)}</div>
                 </div>`
              : ""
          }
        </div>`;
      })
      .join("");

    list.querySelectorAll("[data-sc-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        scenarioChoices[btn.dataset.scId] = btn.dataset.scChoice;
        renderScenarios();
      });
    });
  }

  /* Examples */
  let activeExampleFilter = "All";
  function renderExamples() {
    const grid = $("#examples-grid");
    if (!grid) return;
    const items = activeExampleFilter === "All"
      ? DATA.examples
      : DATA.examples.filter((ex) => ex.category === activeExampleFilter);

    grid.innerHTML = items
      .map(
        (ex) => `
        <article class="card example-card">
          <div class="example-card-head">
            <span class="badge badge-teal">${escapeHtml(ex.category)}</span>
            <span class="badge ${ex.badgeClass}">${escapeHtml(ex.verdict)}</span>
          </div>
          <h3>${escapeHtml(ex.title)}</h3>
          <div class="example-compare">
            <div class="compare-box dont">
              <strong>✕ Avoid</strong>
              ${escapeHtml(ex.dont)}
            </div>
            <div class="compare-box do">
              <strong>✓ Better Practice</strong>
              ${escapeHtml(ex.do)}
            </div>
          </div>
          <p class="example-why"><strong>Why:</strong> ${escapeHtml(ex.why)}</p>
        </article>`
      )
      .join("");
  }

  /* Resources */
  function renderResources() {
    const grid = $("#resources-grid");
    if (!grid) return;
    grid.innerHTML = DATA.resources
      .map(
        (res) => `
        <article class="card resource-card">
          <div><span class="badge badge-teal">${escapeHtml(res.type)}</span></div>
          <h3>${escapeHtml(res.name)}</h3>
          <p>${escapeHtml(res.desc)}</p>
          <a class="resource-link" href="${escapeHtml(res.url)}" target="_blank" rel="noopener noreferrer">
            Visit resource →
          </a>
        </article>`
      )
      .join("");
  }

  /* Searchable Copyright Glossary */
  function renderGlossary() {
    const grid = $("#glossary-grid");
    if (!grid || !DATA.glossary) return;
    const query = ($("#glossary-search")?.value || "").trim().toLowerCase();
    const items = DATA.glossary.filter(
      (g) => g.term.toLowerCase().includes(query) || g.def.toLowerCase().includes(query)
    );
    const pill = $("#glossary-count-pill");
    if (pill) {
      pill.textContent = `${items.length} ${items.length === 1 ? "term" : "terms"}`;
    }
    if (!items.length) {
      grid.innerHTML = `<p class="empty-state">No glossary terms match “${escapeHtml(query)}”.</p>`;
      return;
    }
    grid.innerHTML = items
      .map(
        (g) => `
        <div class="glossary-item">
          <strong>${escapeHtml(g.term)}</strong>
          <p>${escapeHtml(g.def)}</p>
        </div>`
      )
      .join("");
  }

  /* Progress & Achievements */
  function renderProgress() {
    const bigPct = $("#progress-big-pct");
    if (!bigPct) return;

    const guidesRatio = state.completedGuides.length / DATA.guides.length;
    const quizRatio = (state.bestQuizScore || 0) / DATA.quizQuestions.length;
    const checkRatio = Math.min(state.checksCount / 2, 1);
    const citeRatio = Math.min(state.citations.length / 2, 1);
    const overall = Math.round(((guidesRatio * 0.4) + (quizRatio * 0.4) + (checkRatio * 0.1) + (citeRatio * 0.1)) * 100);

    let level = "Getting Started";
    if (overall >= 85) level = "CiteSmart Champion";
    else if (overall >= 60) level = "Fair Use Explorer";
    else if (overall >= 30) level = "Attribution Apprentice";

    bigPct.textContent = `${overall}%`;
    $("#progress-overall-bar").style.width = `${overall}%`;
    $("#progress-level-badge").textContent = level;
    $("#prog-guides").textContent = `${state.completedGuides.length}/${DATA.guides.length}`;
    $("#prog-quiz").textContent = state.bestQuizScore === null ? "—" : `${state.bestQuizScore}/${DATA.quizQuestions.length}`;
    $("#prog-checks").textContent = state.checksCount;
    $("#prog-citations").textContent = state.citations.length;

    const completedModsCount = Array.isArray(state.completedModules) ? state.completedModules.length : 0;
    const totalModsCount = Math.max($$("#view-learn article[aria-labelledby]").length, 14);

    const badges = [
      {
        icon: "📖",
        title: "First Lesson",
        desc: "Complete 1 learning module",
        unlocked: completedModsCount >= 1
      },
      {
        icon: "🎓",
        title: "Module Master",
        desc: `Complete all ${totalModsCount} modules`,
        unlocked: completedModsCount >= totalModsCount
      },
      {
        icon: "📚",
        title: "Guide Scholar",
        desc: "Complete all 6 awareness guides",
        unlocked: state.completedGuides.length >= DATA.guides.length
      },
      {
        icon: "⚖️",
        title: "Fair Use Analyst",
        desc: "Check 1 scenario in Fair Use Checker",
        unlocked: state.checksCount >= 1
      },
      {
        icon: "✍️",
        title: "Smart Citer",
        desc: "Save your first citation",
        unlocked: state.citations.length >= 1
      },
      {
        icon: "🗂️",
        title: "Citation Pro",
        desc: "Save 3 or more citations",
        unlocked: state.citations.length >= 3
      },
      {
        icon: "🏆",
        title: "Quiz Champion",
        desc: "Score 8/10 or higher on quiz",
        unlocked: (state.bestQuizScore || 0) >= 8
      },
      {
        icon: "🌟",
        title: "All-Rounder",
        desc: "Complete 1 lesson, check, citation & quiz",
        unlocked:
          completedModsCount >= 1 &&
          state.checksCount >= 1 &&
          state.citations.length >= 1 &&
          state.bestQuizScore !== null
      }
    ];

    const unlockedCount = badges.filter((b) => b.unlocked).length;
    const pill = $("#badges-count-pill");
    if (pill) pill.textContent = `${unlockedCount} / ${badges.length} unlocked`;

    $("#achievements-grid").innerHTML = badges
      .map(
        (b) => `
        <article class="achievement-card ${b.unlocked ? "unlocked" : ""}">
          <span class="achievement-icon" aria-hidden="true">${b.icon}</span>
          <strong>${escapeHtml(b.title)}</strong>
          <small>${escapeHtml(b.desc)}</small>
          <span class="badge ${b.unlocked ? "badge-success" : "badge-teal"}" style="margin-top: 0.25rem;">
            ${b.unlocked ? "Unlocked" : "Locked"}
          </span>
        </article>`
      )
      .join("");
  }

  /* Fair Use & Risk Checker */
  function evaluateChecker() {
    const license = $("#license-type").value;
    const purpose = Number($('input[name="purpose"]:checked').value);
    const nature = Number($('input[name="nature"]:checked').value);
    const amount = Number($('input[name="amount"]:checked').value);
    const market = Number($('input[name="market"]:checked').value);
    const score = purpose + nature + amount + market;

    let badge = "Low Risk";
    let badgeClass = "badge-success";
    let heading = "Likely Safe with Proper Attribution";
    let summary = "Your selections lean favorably toward lawful reuse. Always document your source and credit the creator clearly.";
    let fillColor = "var(--success)";
    let meterPct = Math.round((score / 8) * 100);
    let steps = [];

    if (license === "cc0") {
      badge = "Public Domain / CC0";
      badgeClass = "badge-success";
      heading = "Free to Use & Remix";
      summary = "CC0 and Public Domain works waive copyright restrictions so you can copy, adapt, and share—even commercially.";
      meterPct = 100;
      steps = [
        "Double-check the source genuinely holds CC0 or Public Domain status.",
        "Credit the creator as good ethical practice (even if not legally required).",
        "Save the source URL for your records."
      ];
    } else if (license === "cc-by" || license === "cc-by-sa" || license === "cc-by-nc" || license === "cc-by-nd") {
      const isCommercial = purpose === 0;
      const isRestrictedNC = license === "cc-by-nc" && isCommercial;
      const isND = license === "cc-by-nd";

      if (isRestrictedNC) {
        badge = "License Conflict";
        badgeClass = "badge-danger";
        heading = "Non-Commercial Restriction Applies";
        summary = "You selected a commercial use with a CC BY-NC license. This violates the license unless you get direct permission.";
        fillColor = "var(--danger)";
        meterPct = 28;
        steps = [
          "Contact the creator to request a separate commercial license.",
          "Or replace the asset with a CC BY, CC0, or Public Domain alternative."
        ];
      } else {
        badge = isND ? "Caution — Verbatim Only" : "Permitted with License Terms";
        badgeClass = isND ? "badge-warning" : "badge-success";
        heading = `Allowed Under ${license.toUpperCase()}`;
        summary = isND
          ? "You may share this unedited with credit, but do NOT crop, remix, or distribute derivatives."
          : "Follow the license requirements closely and include a full TASL attribution.";
        fillColor = isND ? "var(--warning)" : "var(--success)";
        meterPct = isND ? 68 : 90;
        steps = [
          "Add a complete TASL attribution (Title, Author, Source, License).",
          "Link directly to the original license deed."
        ];
        if (license === "cc-by-sa") {
          steps.push("License your adapted work under the same ShareAlike terms.");
        }
        if (isND) {
          steps.push("Do not publish edited, translated, or remixed versions.");
        }
      }
    } else {
      // All Rights Reserved or Unknown
      if (score >= 6) {
        badge = "Lower Fair Use Risk";
        badgeClass = "badge-success";
        heading = "Factors Favor Fair Use";
        summary = "While the source is protected, your transformative/educational use and limited excerpt reduce infringement risk.";
        fillColor = "var(--success)";
        steps = [
          "Use only the smallest portion necessary to make your point.",
          "Cite the original work clearly in your bibliography or credits.",
          "Add original commentary, analysis, or critique."
        ];
      } else if (score >= 4) {
        badge = "Moderate Risk";
        badgeClass = "badge-warning";
        heading = "Proceed with Caution";
        summary = "Some factors weigh against fair use. Consider tightening the excerpt, asking permission, or using an open-licensed substitute.";
        fillColor = "var(--warning)";
        steps = [
          "Trim the amount used or avoid using the 'heart' of the work.",
          "Reach out to the rightsholder for written permission.",
          "Look for CC BY or CC0 alternatives first."
        ];
      } else {
        badge = "High Risk";
        badgeClass = "badge-danger";
        heading = "Ask Permission or Replace Source";
        summary = "Your planned reuse closely mirrors the original or serves a commercial purpose with high market overlap.";
        fillColor = "var(--danger)";
        steps = [
          "Do NOT publish without explicit written permission or a license.",
          "Search openly licensed repositories (e.g., Wikimedia Commons, Unsplash).",
          "Remember: giving credit alone does not prevent infringement."
        ];
      }
    }

    const badgeEl = $("#risk-badge");
    badgeEl.textContent = badge;
    badgeEl.className = `badge ${badgeClass}`;
    $("#risk-score").textContent = license.startsWith("cc") ? license.toUpperCase() : `${score} / 8`;
    $("#risk-heading").textContent = heading;
    $("#risk-summary").textContent = summary;

    const fill = $("#risk-meter-fill");
    fill.style.width = `${Math.max(12, meterPct)}%`;
    fill.style.background = fillColor;

    $("#risk-checklist").innerHTML = steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("");

    return { badge, badgeClass, heading, score, license };
  }

  function applyPreset(key) {
    const p = DATA.presets[key];
    if (!p) return;
    $("#scenario-title").value = p.title;
    $("#license-type").value = p.license;
    $(`input[name="purpose"][value="${p.purpose}"]`).checked = true;
    $(`input[name="nature"][value="${p.nature}"]`).checked = true;
    $(`input[name="amount"][value="${p.amount}"]`).checked = true;
    $(`input[name="market"][value="${p.market}"]`).checked = true;
    evaluateChecker();
    showToast("Preset loaded");
  }

  /* Citation Builder */
  function buildCitation() {
    const type = $("#cite-type").value;
    const format = $("#cite-format").value;
    const author = $("#cite-author").value.trim() || "Unknown Author";
    const year = $("#cite-year").value.trim() || "n.d.";
    const title = $("#cite-source-title").value.trim() || "Untitled Work";
    const site = $("#cite-site").value.trim();
    const license = $("#cite-license").value;
    const url = $("#cite-url").value.trim();

    const formatLabels = {
      apa: "APA 7th",
      mla: "MLA 9th",
      chicago: "Chicago",
      tasl: "CC TASL"
    };
    $("#preview-format-badge").textContent = formatLabels[format];

    let plain = "";
    let html = "";

    if (format === "tasl") {
      plain = `"${title}" by ${author}${site ? `, via ${site}` : ""}${url ? ` (${url})` : ""}. Licensed under ${license}.`;
      html = `&ldquo;${escapeHtml(title)}&rdquo; by ${escapeHtml(author)}${
        site ? `, via ${escapeHtml(site)}` : ""
      }${url ? ` (<a href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(url)}</a>)` : ""}. Licensed under ${escapeHtml(license)}.`;
    } else if (format === "mla") {
      const pubPart = site ? `${site}, ` : "";
      plain = `${author}. "${title}." ${pubPart}${year}${url ? `, ${url}` : ""}.`;
      html = `${escapeHtml(author)}. &ldquo;${escapeHtml(title)}.&rdquo; ${
        site ? `<em>${escapeHtml(site)}</em>, ` : ""
      }${escapeHtml(year)}${url ? `, ${escapeHtml(url)}` : ""}.`;
    } else if (format === "chicago") {
      const pubPart = site ? `${site}. ` : "";
      plain = `${author}. ${year}. "${title}." ${pubPart}${url}`;
      html = `${escapeHtml(author)}. ${escapeHtml(year)}. &ldquo;${escapeHtml(title)}.&rdquo; ${
        site ? `<em>${escapeHtml(site)}</em>. ` : ""
      }${escapeHtml(url)}`;
    } else {
      // APA 7th
      const typeTag = type === "image" ? " [Image]" : type === "video" ? " [Video]" : type === "ai" ? " [AI-assisted output]" : "";
      const pubPart = site ? `${site}. ` : "";
      plain = `${author}. (${year}). ${title}${typeTag}. ${pubPart}${url}`;
      html = `${escapeHtml(author)}. (${escapeHtml(year)}). <em>${escapeHtml(title)}</em>${escapeHtml(typeTag)}. ${escapeHtml(pubPart)}${escapeHtml(url)}`;
    }

    $("#citation-output").innerHTML = html;
    return { plain, html, formatLabel: formatLabels[format], title };
  }

  function renderLibrary() {
    const query = ($("#library-search").value || "").trim().toLowerCase();
    const list = $("#library-list");
    $("#library-count").textContent = state.citations.length;

    const filtered = state.citations.filter(
      (c) =>
        c.plain.toLowerCase().includes(query) ||
        c.formatLabel.toLowerCase().includes(query)
    );

    if (!filtered.length) {
      list.innerHTML = `<p class="empty-state">${
        state.citations.length ? "No citations match your search." : "No saved citations yet. Build one above and click “Save to Library”."
      }</p>`;
      return;
    }

    list.innerHTML = filtered
      .map(
        (c) => `
        <div class="library-item">
          <div>
            <div class="library-item-text">${c.html}</div>
            <div class="library-item-meta">${escapeHtml(c.formatLabel)} • Saved ${escapeHtml(c.savedAt)}</div>
          </div>
          <div class="library-item-actions">
            <button class="btn btn-secondary btn-sm" type="button" data-copy-id="${c.id}">Copy</button>
            <button class="btn btn-ghost btn-sm" type="button" data-del-id="${c.id}" aria-label="Delete citation">✕</button>
          </div>
        </div>`
      )
      .join("");

    list.querySelectorAll("[data-copy-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = state.citations.find((x) => x.id === btn.dataset.copyId);
        if (found) copyText(found.plain, "Citation copied!");
      });
    });

    list.querySelectorAll("[data-del-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.citations = state.citations.filter((x) => x.id !== btn.dataset.delId);
        saveState();
        renderLibrary();
        renderDashboard();
        showToast("Citation removed");
      });
    });
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(successMsg);
    }
  }

  /* Quiz */
  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let quizHistory = [];

  function renderQuiz() {
    const shell = $("#quiz-shell");
    const total = DATA.quizQuestions.length;

    if (quizIndex >= total) {
      const pct = Math.round((quizScore / total) * 100);
      let tier = "Copyright Novice";
      if (pct >= 90) tier = "CiteSmart Champion";
      else if (pct >= 70) tier = "Fair Use Explorer";
      else if (pct >= 50) tier = "Attribution Apprentice";

      if (state.bestQuizScore === null || quizScore > state.bestQuizScore) {
        state.bestQuizScore = quizScore;
        saveState();
        renderDashboard();
      }
      addActivity("Completed Quiz", `Scored ${quizScore}/${total} — ${tier}`, pct >= 70 ? "badge-success" : "badge-warning");

      const reviewHtml = quizHistory
        .map(
          (item, i) => `
          <div class="quiz-review-item ${item.isRight ? "right" : "wrong"}">
            <div class="quiz-review-head">
              <strong>Q${i + 1}. ${escapeHtml(item.question)}</strong>
              <span class="badge ${item.isRight ? "badge-success" : "badge-danger"}">${item.isRight ? "Correct" : "Review"}</span>
            </div>
            ${
              item.isRight
                ? ""
                : `<p class="quiz-review-ans">Your answer: ${escapeHtml(item.chosenText)}</p>`
            }
            <p class="quiz-review-ans"><strong>Correct answer:</strong> ${escapeHtml(item.correctText)}</p>
            <small>${escapeHtml(item.explanation)}</small>
          </div>`
        )
        .join("");

      const incorrectCount = total - quizScore;

      shell.innerHTML = `
        <div class="quiz-result-box">
          <span class="badge badge-teal">${escapeHtml(tier)}</span>
          <div class="quiz-result-score">${quizScore} / ${total}</div>
          <p class="muted">Automatic score calculated: ${pct}% accuracy across ${total} questions.</p>
          <div class="quiz-stats-row">
            <div class="quiz-stat-pill correct">
              <strong>${quizScore}</strong>
              <span>Correct</span>
            </div>
            <div class="quiz-stat-pill wrong">
              <strong>${incorrectCount}</strong>
              <span>Incorrect</span>
            </div>
            <div class="quiz-stat-pill">
              <strong>${pct}%</strong>
              <span>Accuracy</span>
            </div>
            <div class="quiz-stat-pill">
              <strong>${state.bestQuizScore}/${total}</strong>
              <span>Best Score</span>
            </div>
          </div>
          <div style="margin-top: 1.25rem; display: flex; justify-content: center; gap: 0.65rem; flex-wrap: wrap;">
            <button class="btn btn-primary" type="button" id="quiz-retry-btn">Retake Quiz</button>
            <button class="btn btn-secondary" type="button" data-goto-inner="learn">Review Modules</button>
          </div>
        </div>
        <div class="quiz-review-list">
          <h3>Correct Answers &amp; Explanations (${total} Questions)</h3>
          ${reviewHtml}
        </div>
      `;

      $("#quiz-retry-btn").addEventListener("click", () => {
        quizIndex = 0;
        quizScore = 0;
        quizAnswered = false;
        quizHistory = [];
        renderQuiz();
      });
      shell.querySelector("[data-goto-inner]").addEventListener("click", () => switchView("learn"));
      return;
    }

    const q = DATA.quizQuestions[quizIndex];
    const progressPct = Math.round((quizIndex / total) * 100);
    const letters = ["A", "B", "C", "D"];

    shell.innerHTML = `
      <div class="quiz-top">
        <span class="badge badge-teal">${escapeHtml(q.category)}</span>
        <span class="score-pill">Question ${quizIndex + 1} of ${total} • Score: ${quizScore}</span>
      </div>
      <div class="quiz-progress-track">
        <div class="progress-fill" style="width: ${progressPct}%"></div>
      </div>
      <p class="quiz-question">${escapeHtml(q.question)}</p>
      <div class="quiz-options">
        ${q.options
          .map(
            (opt, idx) =>
              `<button class="quiz-option" type="button" data-opt="${idx}"><span class="quiz-opt-letter">${letters[idx]}</span><span>${escapeHtml(opt)}</span></button>`
          )
          .join("")}
      </div>
      <div id="quiz-feedback-slot"></div>
    `;

    shell.querySelectorAll(".quiz-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const chosen = Number(btn.dataset.opt);
        const correct = q.answer;
        const isRight = chosen === correct;
        if (isRight) quizScore++;

        quizHistory.push({
          question: q.question,
          isRight,
          chosenText: q.options[chosen],
          correctText: q.options[correct],
          explanation: q.explanation
        });

        shell.querySelectorAll(".quiz-option").forEach((b, i) => {
          b.disabled = true;
          if (i === correct) b.classList.add("correct");
          else if (i === chosen) b.classList.add("wrong");
        });

        $("#quiz-feedback-slot").innerHTML = `
          <div class="quiz-feedback">
            <strong>${isRight ? "✅ Correct!" : "❌ Not quite."}</strong>
            <p style="margin: 0.3rem 0 0.85rem;">${escapeHtml(q.explanation)}</p>
            <button class="btn btn-primary btn-sm" type="button" id="quiz-next-btn">
              ${quizIndex + 1 === total ? "View Results" : "Next Question →"}
            </button>
          </div>
        `;
        $("#quiz-next-btn").addEventListener("click", () => {
          quizIndex++;
          quizAnswered = false;
          renderQuiz();
        });
      });
    });
  }

  /* Learn & Creative Commons Decoder */
  const ccState = { NC: false, SA: false, ND: false };

  function renderCCDecoder() {
    const parts = ["BY"];
    if (ccState.NC) parts.push("NC");
    if (ccState.SA) parts.push("SA");
    if (ccState.ND) parts.push("ND");

    $("#cc-combo-label").textContent = `CC ${parts.join("-")} 4.0`;

    $$(".cc-pill[data-cc]").forEach((btn) => {
      const code = btn.dataset.cc;
      if (code === "BY") return;
      const active = ccState[code];
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const allowed = ["Share (copy & redistribute)"];
    if (!ccState.ND) allowed.push("Adapt (remix, transform, build upon)");
    if (!ccState.NC) allowed.push("Commercial use permitted");

    const restricted = [];
    if (ccState.NC) restricted.push("No commercial use without permission");
    if (ccState.ND) restricted.push("Cannot distribute remixed/adapted versions");
    if (!restricted.length) restricted.push("No extra content restrictions beyond credit");

    const required = ["Credit the creator (TASL format)", "Indicate if changes were made"];
    if (ccState.SA) required.push("Share adaptations under the same CC license");

    $("#cc-result-grid").innerHTML = `
      <div class="cc-info-box">
        <h3>✅ Permitted</h3>
        <ul>${allowed.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
      </div>
      <div class="cc-info-box">
        <h3>⛔ Restricted</h3>
        <ul>${restricted.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
      </div>
      <div class="cc-info-box">
        <h3>📋 Required</h3>
        <ul>${required.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
      </div>
    `;
  }

  function renderGuides() {
    const query = ($("#guides-search").value || "").trim().toLowerCase();
    const grid = $("#guides-grid");
    const items = DATA.guides.filter(
      (g) =>
        g.title.toLowerCase().includes(query) ||
        g.body.toLowerCase().includes(query) ||
        g.tag.toLowerCase().includes(query)
    );

    if (!items.length) {
      grid.innerHTML = `<p class="empty-state">No guides match your filter.</p>`;
      return;
    }

    grid.innerHTML = items
      .map((g) => {
        const done = state.completedGuides.includes(g.id);
        return `
        <article class="card guide-card">
          <div><span class="badge badge-teal">${escapeHtml(g.tag)}</span></div>
          <h3>${escapeHtml(g.title)}</h3>
          <p>${escapeHtml(g.body)}</p>
          <div class="guide-card-foot">
            <span class="muted" style="font-size: 0.78rem;">${done ? "Completed" : "Unread guide"}</span>
            <button class="btn ${done ? "btn-secondary" : "btn-primary"} btn-sm" type="button" data-guide-toggle="${g.id}">
              ${done ? "✓ Read" : "Mark Read"}
            </button>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-guide-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.guideToggle;
        if (state.completedGuides.includes(id)) {
          state.completedGuides = state.completedGuides.filter((x) => x !== id);
        } else {
          state.completedGuides.push(id);
          const g = DATA.guides.find((x) => x.id === id);
          if (g) addActivity("Read Guide", g.title, "badge-teal");
        }
        saveState();
        renderGuides();
        renderDashboard();
      });
    });
  }

  /* Event Wiring */
  function initEvents() {
    $("#theme-toggle-side").addEventListener("click", toggleTheme);
    $("#theme-toggle-mobile").addEventListener("click", toggleTheme);

    $$(".nav-btn, .bottom-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    $$("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.goto));
    });

    $("#next-tip-btn").addEventListener("click", () => {
      state.tipIndex = (state.tipIndex + 1) % DATA.tips.length;
      saveState();
      renderDashboard();
    });

    $("#clear-history-btn").addEventListener("click", () => {
      state.activity = [];
      saveState();
      renderDashboard();
      showToast("Activity cleared");
    });

    /* Checker */
    $("#checker-form").addEventListener("change", evaluateChecker);
    $$("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => applyPreset(btn.dataset.preset));
    });
    $("#save-check-btn").addEventListener("click", () => {
      const res = evaluateChecker();
      const title = $("#scenario-title").value.trim() || "Untitled scenario";
      state.checksCount += 1;
      addActivity(`Checked: ${title}`, res.heading, res.badgeClass);
      showToast("Scenario saved to history");
    });

    /* Citation Builder */
    $("#cite-form").addEventListener("input", buildCitation);
    $("#cite-form").addEventListener("change", buildCitation);
    $("#cite-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const built = buildCitation();
      state.citations.unshift({
        id: String(Date.now()),
        plain: built.plain,
        html: built.html,
        formatLabel: built.formatLabel,
        savedAt: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric" })
      });
      saveState();
      renderLibrary();
      addActivity("Saved Citation", `${built.formatLabel} — ${built.title}`, "badge-success");
      showToast("Citation saved to library");
    });

    $("#cite-reset-btn").addEventListener("click", () => {
      $("#cite-author").value = "";
      $("#cite-year").value = "";
      $("#cite-source-title").value = "";
      $("#cite-site").value = "";
      $("#cite-url").value = "";
      buildCitation();
    });

    $("#copy-citation-btn").addEventListener("click", () => {
      const { plain } = buildCitation();
      copyText(plain, "Citation copied!");
    });

    $("#copy-html-btn").addEventListener("click", () => {
      const { html } = buildCitation();
      copyText(html, "HTML attribution copied!");
    });

    $("#library-search").addEventListener("input", renderLibrary);

    $("#export-citations-btn").addEventListener("click", () => {
      if (!state.citations.length) {
        showToast("No citations to export yet");
        return;
      }
      const text = state.citations.map((c, i) => `${i + 1}. [${c.formatLabel}] ${c.plain}`).join("\n\n");
      const blob = new Blob([text], { type: "text/plain" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "citesmart-citations.txt";
      a.click();
      URL.revokeObjectURL(a.href);
      showToast("Exported citesmart-citations.txt");
    });

    /* CC Decoder */
    $$(".cc-pill[data-cc]").forEach((btn) => {
      const code = btn.dataset.cc;
      if (code === "BY") return;
      btn.addEventListener("click", () => {
        if (code === "SA" && !ccState.SA) ccState.ND = false;
        if (code === "ND" && !ccState.ND) ccState.SA = false;
        ccState[code] = !ccState[code];
        renderCCDecoder();
      });
    });

    $("#guides-search").addEventListener("input", renderGuides);

    const glossarySearch = $("#glossary-search");
    if (glossarySearch) glossarySearch.addEventListener("input", renderGlossary);

    $$("[data-ex-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeExampleFilter = btn.dataset.exFilter;
        $$("[data-ex-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderExamples();
      });
    });

    /* Auth */
    $$("[data-auth-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchAuthTab(btn.dataset.authTab));
    });

    $$("[data-toggle-pwd]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const input = document.getElementById(btn.dataset.togglePwd);
        if (!input) return;
        const showing = input.type === "text";
        input.type = showing ? "password" : "text";
        btn.textContent = showing ? "Show" : "Hide";
      });
    });

    const registerForm = $("#register-form");
    if (registerForm) {
      registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = $("#reg-name").value.trim();
        const roll = $("#reg-roll").value.trim().toUpperCase();
        const dept = $("#reg-dept").value.trim();
        const email = $("#reg-email").value.trim().toLowerCase();
        const pwd = $("#reg-password").value;
        const confirm = $("#reg-confirm").value;

        if (!name || !roll || !dept || !email || !pwd) {
          setAuthAlert("Please fill in all required fields.");
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          setAuthAlert("Please enter a valid college email address.");
          return;
        }
        if (pwd.length < 6) {
          setAuthAlert("Password must be at least 6 characters long.");
          return;
        }
        if (pwd !== confirm) {
          setAuthAlert("Passwords do not match.");
          return;
        }
        const exists = state.students.some((s) => s.email === email || s.roll === roll);
        if (exists) {
          setAuthAlert("An account with this email or Student ID already exists.");
          return;
        }

        const hash = await hashPassword(pwd);
        const student = {
          id: String(Date.now()),
          name,
          roll,
          dept,
          email,
          passwordHash: hash,
          joinedAt: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })
        };
        state.students.push(student);
        state.currentStudentId = student.id;
        saveState();
        registerForm.reset();
        setAuthAlert("");
        addActivity("Student Registered", `${name} (${roll})`, "badge-success");
        renderAuthUI();
        showToast(`Welcome, ${name}!`);
      });
    }

    const loginForm = $("#login-form");
    if (loginForm) {
      loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const idInput = $("#login-identifier").value.trim();
        const pwd = $("#login-password").value;
        if (!idInput || !pwd) {
          setAuthAlert("Please enter your Email or Student ID and password.");
          return;
        }

        const match = state.students.find(
          (s) => s.email === idInput.toLowerCase() || s.roll === idInput.toUpperCase()
        );
        if (!match) {
          setAuthAlert("No student account found with that Email or Student ID.");
          return;
        }

        const hash = await hashPassword(pwd);
        if (hash !== match.passwordHash) {
          setAuthAlert("Incorrect password. Please try again.");
          return;
        }

        state.currentStudentId = match.id;
        saveState();
        loginForm.reset();
        setAuthAlert("");
        renderAuthUI();
        showToast(`Welcome back, ${match.name}!`);
      });
    }

    const logoutBtn = $("#logout-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        state.currentStudentId = null;
        saveState();
        switchAuthTab("login");
        renderAuthUI();
        showToast("Signed out");
      });
    }
  }

  /* Service Worker registration (safe on http/https only) */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {
        /* ignore registration errors in local preview */
      });
    });
  }

  /* Student Auth (Local Demo with SHA-256 hashing via Web Crypto) */
  async function hashPassword(password) {
    if (window.crypto && window.crypto.subtle) {
      const data = new TextEncoder().encode(`citesmart:${password}`);
      const buf = await window.crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    return `fallback:${btoa(unescape(encodeURIComponent(password)))}`;
  }

  function getCurrentStudent() {
    if (!state.currentStudentId) return null;
    return state.students.find((s) => s.id === state.currentStudentId) || null;
  }

  function setAuthAlert(message, type = "error") {
    const el = $("#auth-alert");
    if (!el) return;
    if (!message) {
      el.hidden = true;
      el.textContent = "";
      return;
    }
    el.textContent = message;
    el.className = `auth-alert ${type}`;
    el.hidden = false;
  }

  function switchAuthTab(tab) {
    setAuthAlert("");
    $$(".auth-tab").forEach((btn) => {
      const active = btn.dataset.authTab === tab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    const loginForm = $("#login-form");
    const regForm = $("#register-form");
    if (loginForm && regForm) {
      loginForm.hidden = tab !== "login";
      regForm.hidden = tab !== "register";
    }
  }

  function renderAuthUI() {
    const student = getCurrentStudent();
    const signedInPanel = $("#auth-signed-in");
    const formsWrap = $("#auth-forms-wrap");
    const sideAvatar = $("#sidebar-avatar");
    const sideName = $("#sidebar-user-name");
    const sideMeta = $("#sidebar-user-meta");
    const mobileBtn = $("#mobile-auth-btn");

    if (student) {
      const initial = (student.name || "S").trim().charAt(0).toUpperCase();
      if (sideAvatar) sideAvatar.textContent = initial;
      if (sideName) sideName.textContent = student.name;
      if (sideMeta) sideMeta.textContent = `${student.roll} • ${student.dept}`;
      if (mobileBtn) mobileBtn.textContent = initial;

      if (signedInPanel && formsWrap) {
        signedInPanel.hidden = false;
        formsWrap.hidden = true;
        $("#profile-avatar").textContent = initial;
        $("#profile-name").textContent = student.name;
        $("#profile-meta").textContent = `${student.dept} • Registered ${student.joinedAt}`;
        $("#profile-details").innerHTML = `
          <div class="profile-detail-box"><small>Student ID</small><strong>${escapeHtml(student.roll)}</strong></div>
          <div class="profile-detail-box"><small>Email</small><strong>${escapeHtml(student.email)}</strong></div>
        `;
      }

      const dashSub = $("#dash-level-sub");
      if (dashSub) dashSub.textContent = `Welcome back, ${student.name}! Track your lessons, scores, and progress.`;
    } else {
      if (sideAvatar) sideAvatar.textContent = "👤";
      if (sideName) sideName.textContent = "Student Login";
      if (sideMeta) sideMeta.textContent = "Sign in or register";
      if (mobileBtn) mobileBtn.textContent = "Login";

      if (signedInPanel && formsWrap) {
        signedInPanel.hidden = true;
        formsWrap.hidden = false;
      }

      const dashSub = $("#dash-level-sub");
      if (dashSub) dashSub.textContent = "Track your lessons, quiz scores, and overall progress.";
    }
  }

  /* Global Search across Lessons, Modules, Resources & Glossary */
  function initGlobalSearch() {
    const input = $("#global-search-input");
    const clearBtn = $("#global-search-clear");
    const panel = $("#global-search-results");
    if (!input || !clearBtn || !panel) return;

    function buildIndex() {
      const items = [];

      // Guides / Lessons
      DATA.guides.forEach((g) => {
        items.push({
          group: "Lessons & Guides",
          badge: g.tag,
          title: g.title,
          desc: g.body.slice(0, 88) + "…",
          action: () => {
            switchView("learn");
            const gs = $("#guides-search");
            if (gs) {
              gs.value = g.title;
              renderGuides();
            }
          }
        });
      });

      // Learn view modules (Copyright Basics -> Safe Image Usage)
      $$("#view-learn article[aria-labelledby]").forEach((card) => {
        const heading = card.querySelector("h2");
        if (!heading) return;
        const badge = card.querySelector(".badge")?.textContent || "Module";
        const bodyText = card.querySelector(".basics-lead, .muted")?.textContent || "";
        items.push({
          group: "Lessons & Guides",
          badge,
          title: heading.textContent.trim(),
          desc: bodyText.trim().slice(0, 88) + (bodyText.trim().length > 88 ? "…" : ""),
          action: () => {
            switchView("learn");
            setTimeout(() => card.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
          }
        });
      });

      // Resources
      DATA.resources.forEach((r) => {
        items.push({
          group: "Resources",
          badge: r.type,
          title: r.name,
          desc: r.desc.slice(0, 88) + (r.desc.length > 88 ? "…" : ""),
          action: () => {
            switchView("resources");
            setTimeout(() => $("#resources-grid")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
          }
        });
      });

      // Glossary terms
      (DATA.glossary || []).forEach((g) => {
        items.push({
          group: "Glossary",
          badge: "Dictionary",
          title: g.term,
          desc: g.def.slice(0, 88) + (g.def.length > 88 ? "…" : ""),
          action: () => {
            switchView("resources");
            const gl = $("#glossary-search");
            if (gl) {
              gl.value = g.term;
              renderGlossary();
              setTimeout(() => gl.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
            }
          }
        });
      });

      return items;
    }

    const searchIndex = buildIndex();

    function closePanel() {
      panel.hidden = true;
    }

    function runSearch() {
      const q = input.value.trim().toLowerCase();
      clearBtn.hidden = !q;
      if (!q) {
        closePanel();
        return;
      }

      const matches = searchIndex.filter(
        (it) =>
          it.title.toLowerCase().includes(q) ||
          it.desc.toLowerCase().includes(q) ||
          it.badge.toLowerCase().includes(q)
      );

      if (!matches.length) {
        panel.innerHTML = `<div class="gs-empty">No lessons or resources found for “${escapeHtml(q)}”.</div>`;
        panel.hidden = false;
        return;
      }

      const groups = {};
      matches.slice(0, 12).forEach((m) => {
        if (!groups[m.group]) groups[m.group] = [];
        groups[m.group].push(m);
      });

      let html = "";
      let flatIdx = 0;
      const flatActions = [];
      Object.entries(groups).forEach(([groupName, groupItems]) => {
        html += `<div class="gs-group-label">${escapeHtml(groupName)}</div>`;
        groupItems.forEach((m) => {
          flatActions.push(m.action);
          html += `
            <button type="button" class="gs-item" data-gs-idx="${flatIdx++}">
              <div>
                <strong>${escapeHtml(m.title)}</strong>
                <small>${escapeHtml(m.desc)}</small>
              </div>
              <span class="badge badge-teal">${escapeHtml(m.badge)}</span>
            </button>`;
        });
      });

      panel.innerHTML = html;
      panel.hidden = false;

      panel.querySelectorAll("[data-gs-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.gsIdx);
          closePanel();
          if (flatActions[idx]) flatActions[idx]();
        });
      });
    }

    input.addEventListener("input", runSearch);
    input.addEventListener("focus", () => {
      if (input.value.trim()) runSearch();
    });
    clearBtn.addEventListener("click", () => {
      input.value = "";
      clearBtn.hidden = true;
      closePanel();
      input.focus();
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".global-search-wrap")) closePanel();
    });
  }

  /* Local Lesson / Module Progress Tracking */
  function getLearnModules() {
    return $$("#view-learn article[aria-labelledby]").map((card) => {
      const id = card.getAttribute("aria-labelledby");
      const title = card.querySelector("h2")?.textContent.trim() || id;
      const badge = card.querySelector(".badge")?.textContent.trim() || "Module";
      return { id, title, badge, card };
    });
  }

  function toggleModuleComplete(modId, modTitle) {
    if (!Array.isArray(state.completedModules)) state.completedModules = [];
    const exists = state.completedModules.includes(modId);
    if (exists) {
      state.completedModules = state.completedModules.filter((x) => x !== modId);
    } else {
      state.completedModules.push(modId);
      addActivity("Completed Lesson", modTitle, "badge-success");
    }
    saveState();
    syncModuleButtons();
    renderProgress();
    renderDashboard();
  }

  function syncModuleButtons() {
    const mods = getLearnModules();
    const completed = state.completedModules || [];
    mods.forEach(({ id, card }) => {
      const done = completed.includes(id);
      const statusEl = card.querySelector(".module-track-status");
      const btn = card.querySelector("[data-mod-toggle]");
      if (statusEl) {
        statusEl.textContent = done ? "✓ Saved as completed locally" : "Not completed yet";
        statusEl.classList.toggle("done", done);
      }
      if (btn) {
        btn.textContent = done ? "✓ Completed" : "Mark Complete";
        btn.className = `btn ${done ? "btn-secondary" : "btn-primary"} btn-sm`;
      }
    });

    const checklist = $("#prog-modules-checklist");
    const countEl = $("#prog-modules-count");
    const barEl = $("#prog-modules-bar");
    if (checklist && countEl && barEl) {
      const doneCount = mods.filter((m) => completed.includes(m.id)).length;
      countEl.textContent = `${doneCount} / ${mods.length}`;
      barEl.style.width = `${mods.length ? Math.round((doneCount / mods.length) * 100) : 0}%`;
      checklist.innerHTML = mods
        .map((m) => {
          const done = completed.includes(m.id);
          return `
          <div class="module-check-item ${done ? "done" : ""}">
            <label>
              <input type="checkbox" ${done ? "checked" : ""} data-prog-mod="${escapeHtml(m.id)}" data-prog-title="${escapeHtml(m.title)}" />
              <span>${escapeHtml(m.title)}</span>
            </label>
          </div>`;
        })
        .join("");

      checklist.querySelectorAll("[data-prog-mod]").forEach((cb) => {
        cb.addEventListener("change", () => {
          toggleModuleComplete(cb.dataset.progMod, cb.dataset.progTitle);
        });
      });
    }
  }

  function initModuleTracking() {
    const mods = getLearnModules();
    mods.forEach(({ id, title, card }) => {
      if (card.querySelector(".module-track-footer")) return;
      const footer = document.createElement("div");
      footer.className = "module-track-footer";
      footer.innerHTML = `
        <span class="module-track-status">Not completed yet</span>
        <button class="btn btn-primary btn-sm" type="button" data-mod-toggle="${escapeHtml(id)}">Mark Complete</button>
      `;
      footer.querySelector("[data-mod-toggle]").addEventListener("click", () => {
        toggleModuleComplete(id, title);
      });
      card.appendChild(footer);
    });

    const resetBtn = $("#reset-progress-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.completedModules = [];
        state.completedGuides = [];
        saveState();
        syncModuleButtons();
        renderGuides();
        renderDashboard();
        showToast("Local lesson progress cleared");
      });
    }

    syncModuleButtons();
  }

  /* Student Feedback System */
  let feedbackRating = 5;
  function updateStarUI(val) {
    feedbackRating = val;
    $$("#fb-stars .star-btn").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.star) <= val);
    });
    const lbl = $("#fb-rating-label");
    if (lbl) lbl.textContent = `${val} / 5`;
  }

  function renderFeedback() {
    const list = $("#feedback-list");
    const pill = $("#feedback-count-pill");
    if (!list) return;
    if (!Array.isArray(state.feedbackList)) state.feedbackList = [];
    if (pill) pill.textContent = `${state.feedbackList.length} submitted`;

    if (!state.feedbackList.length) {
      list.innerHTML = `<p class="empty-state">No feedback submitted yet. Be the first to share your thoughts!</p>`;
      return;
    }

    list.innerHTML = state.feedbackList
      .map(
        (fb) => `
        <div class="feedback-item">
          <div class="feedback-item-head">
            <div>
              <strong>${escapeHtml(fb.name)}</strong>
              <span class="badge badge-teal" style="margin-left: 0.4rem;">${escapeHtml(fb.category)}</span>
            </div>
            <div style="display:flex; align-items:center; gap:0.5rem;">
              <span style="color:#f59e0b; font-size:0.9rem;">${"★".repeat(fb.rating)}${"☆".repeat(5 - fb.rating)}</span>
              <button class="btn btn-ghost btn-sm" type="button" data-del-fb="${escapeHtml(fb.id)}" aria-label="Delete feedback">✕</button>
            </div>
          </div>
          <p>${escapeHtml(fb.message)}</p>
          <small>Submitted ${escapeHtml(fb.createdAt)}</small>
        </div>`
      )
      .join("");

    list.querySelectorAll("[data-del-fb]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.feedbackList = state.feedbackList.filter((x) => x.id !== btn.dataset.delFb);
        saveState();
        renderFeedback();
        showToast("Feedback removed");
      });
    });
  }

  function initFeedback() {
    const form = $("#feedback-form");
    if (!form) return;

    $$("#fb-stars .star-btn").forEach((btn) => {
      btn.addEventListener("click", () => updateStarUI(Number(btn.dataset.star)));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const message = $("#fb-message").value.trim();
      if (!message) {
        showToast("Please write a short feedback message");
        $("#fb-message").focus();
        return;
      }
      const student = getCurrentStudent();
      const name = $("#fb-name").value.trim() || (student ? student.name : "Anonymous Student");
      const category = $("#fb-category").value;

      if (!Array.isArray(state.feedbackList)) state.feedbackList = [];
      state.feedbackList.unshift({
        id: String(Date.now()),
        name,
        category,
        rating: feedbackRating,
        message,
        createdAt: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })
      });
      saveState();
      form.reset();
      updateStarUI(5);
      renderFeedback();
      addActivity("Submitted Feedback", `${category} (${feedbackRating}/5★)`, "badge-success");
      showToast("Thank you for your feedback!");
    });

    renderFeedback();
  }

  /* Boot */
  applyTheme(state.theme);
  initEvents();
  evaluateChecker();
  buildCitation();
  renderLibrary();
  renderQuiz();
  renderCCDecoder();
  renderGuides();
  renderExamples();
  renderScenarios();
  renderResources();
  renderGlossary();
  renderDashboard();
  renderAuthUI();
  initModuleTracking();
  initFeedback();
  initGlobalSearch();
})();
