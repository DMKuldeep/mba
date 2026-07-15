(function () {
  const {
    units,
    questions,
    cases,
    assessment,
    delivery,
    quadrants,
    weekPlan,
    course,
    ugcNorms
  } = window.HRM;

  const views = {
    home: document.getElementById("view-home"),
    syllabus: document.getElementById("view-syllabus"),
    record: document.getElementById("view-record"),
    econtent: document.getElementById("view-econtent"),
    notes: document.getElementById("view-notes"),
    questions: document.getElementById("view-questions"),
    cases: document.getElementById("view-cases")
  };

  const unitCards = document.getElementById("unit-cards");
  const homeStats = document.getElementById("home-stats");
  const syllabusList = document.getElementById("syllabus-list");
  const assessmentList = document.getElementById("assessment-list");
  const effortTotal = document.getElementById("effort-total");
  const creditRule = document.getElementById("credit-rule");
  const creditTableBody = document.querySelector("#credit-table tbody");
  const creditTotalHours = document.getElementById("credit-total-hours");
  const unitNavList = document.getElementById("unit-nav-list");
  const recordNavList = document.getElementById("record-nav-list");
  const notePanel = document.getElementById("note-panel");
  const recordPanel = document.getElementById("record-panel");
  const questionsPanel = document.getElementById("questions-panel");
  const casesPanel = document.getElementById("cases-panel");
  const quadrantDefs = document.getElementById("quadrant-defs");
  const deliveryMeta = document.getElementById("delivery-meta");
  const weekTableBody = document.querySelector("#week-table tbody");
  const topicQuadrantsPanel = document.getElementById("topic-quadrants");
  const topNavLinks = document.querySelectorAll("[data-nav]");

  let activeModuleId = null;

  function showView(name) {
    Object.entries(views).forEach(([key, el]) => {
      el.classList.toggle("is-active", key === name);
    });
    topNavLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("data-nav") === name);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function listHtml(items) {
    return `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
  }

  function findModule(moduleId) {
    for (const unit of units) {
      const mod = unit.modules.find((m) => m.id === moduleId);
      if (mod) return { unit, mod };
    }
    return null;
  }

  function openUnit(unitId) {
    showView("notes");
    renderNote(unitId);
    unitNavList.querySelectorAll("button").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.unit === unitId);
    });
  }

  function openModule(moduleId) {
    showView("record");
    activeModuleId = moduleId;
    renderRecord(moduleId);
    recordNavList.querySelectorAll("button").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.module === moduleId);
    });
  }

  function renderRecord(moduleId) {
    const found = findModule(moduleId);
    if (!found) return;
    const { unit, mod } = found;

    recordPanel.innerHTML = `
      <span class="unit-label">Record script · Unit ${unit.number} · ${mod.duration}</span>
      <h2>Module ${mod.code}: ${mod.title}</h2>
      <p class="summary">${unit.recordTip}</p>
      <div class="callout"><strong>Recording checklist:</strong> Quiet room · slides ready · speak the script in your own natural tone · aim ~${mod.duration} · keep syllabus LO in frame.</div>
      <section class="note-section">
        <h3>Module outline (time box)</h3>
        <ol>${mod.outline.map((item) => `<li>${item}</li>`).join("")}</ol>
      </section>
      <section class="note-section script-block">
        <h3>Speak-aloud lecture script</h3>
        ${mod.script}
      </section>
      <div class="cta-row" style="margin-top:1.2rem">
        <button type="button" class="btn btn-ghost" data-open-unit="${unit.id}">Open unit notes</button>
      </div>
    `;

    recordPanel.querySelector("[data-open-unit]").addEventListener("click", (e) => {
      openUnit(e.currentTarget.getAttribute("data-open-unit"));
    });
  }

  function renderNote(unitId) {
    const unit = units.find((u) => u.id === unitId);
    if (!unit) return;

    notePanel.innerHTML = `
      <span class="unit-label">Unit ${unit.number} notes · 4 hrs e-Tutorial + e-Content</span>
      <h2>${unit.title}</h2>
      <p class="summary">${unit.summary}</p>
      <p class="module-hours"><strong>Topics:</strong> ${unit.topics}</p>
      <section class="note-section">
        <h3>Recorded modules in this unit</h3>
        <ul>
          ${unit.modules
            .map(
              (m) =>
                `<li><button type="button" class="linkish" data-module="${m.id}">Module ${m.code}: ${m.title}</button> — ${m.duration}</li>`
            )
            .join("")}
        </ul>
      </section>
      ${unit.notes
        .map(
          (section) => `
        <section class="note-section">
          <h3>${section.heading}</h3>
          ${section.html}
        </section>`
        )
        .join("")}
      <section class="note-section econtent-inline">
        <h3>3-Quadrant framing for this unit</h3>
        <div class="inline-quadrants">
          <div><h4>Q1 — e-Tutorial</h4>${listHtml(unit.quadrants.q1)}</div>
          <div><h4>Q2 — e-Content</h4>${listHtml(unit.quadrants.q2)}</div>
          <div><h4>Q3 — Assessment</h4>${listHtml(unit.quadrants.q3)}</div>
        </div>
      </section>
    `;

    notePanel.querySelectorAll("[data-module]").forEach((btn) => {
      btn.addEventListener("click", () => openModule(btn.dataset.module));
    });
  }

  function renderHome() {
    homeStats.innerHTML = `
      <div><strong>4</strong><span>Credits</span></div>
      <div><strong>120</strong><span>Total study hrs</span></div>
      <div><strong>5 × 4</strong><span>Units to record</span></div>
      <div><strong>20</strong><span>e-Tutorial hrs</span></div>
    `;

    unitCards.innerHTML = units
      .map(
        (unit) => `
      <button type="button" class="unit-chip" data-unit="${unit.id}">
        <strong>Unit ${unit.number} · 4 hrs</strong>
        <span>${unit.title}</span>
      </button>`
      )
      .join("");

    unitCards.querySelectorAll("[data-unit]").forEach((btn) => {
      btn.addEventListener("click", () => openModule(units.find((u) => u.id === btn.dataset.unit).modules[0].id));
    });
  }

  function parseHours(value) {
    const match = String(value).match(/([\d.]+)/);
    return match ? Number(match[1]) : 0;
  }

  function renderSyllabus() {
    creditRule.textContent = course.creditRule;

    const total = ugcNorms.reduce((sum, row) => sum + row.hours, 0);
    creditTotalHours.textContent = `${total} hrs = ${course.credits} credits`;

    creditTableBody.innerHTML = ugcNorms
      .map(
        (row) => `
      <tr>
        <td>${row.component}</td>
        <td>${row.ugc}</td>
        <td>${row.institutional}</td>
        <td>${row.hours} hrs</td>
      </tr>`
      )
      .join("");

    const aTotal = assessment.reduce((sum, item) => sum + parseHours(item.hours), 0);
    effortTotal.textContent = `These ${aTotal} hrs sit inside UGC self-study/assessment band (44 hrs). Weightage confirm with Coordinators.`;

    assessmentList.innerHTML = assessment
      .map(
        (item) => `
      <li>
        <span class="assessment-label">${item.label}${
          item.weight && item.weight !== "—" ? ` · <em>${item.weight}</em>` : ""
        }</span>
        <span class="assessment-hours">${item.hours}</span>
      </li>`
      )
      .join("");

    syllabusList.innerHTML = units
      .map(
        (unit) => `
      <li>
        <div>
          <h3>Unit ${unit.number}: ${unit.title}</h3>
          <p>${unit.topics}</p>
          <p><em>Record: ${unit.hours} · Modules ${unit.modules.map((m) => m.code).join(", ")}</em></p>
        </div>
        <button type="button" class="open-unit" data-module="${unit.modules[0].id}">Record scripts</button>
      </li>`
      )
      .join("");

    syllabusList.querySelectorAll("[data-module]").forEach((btn) => {
      btn.addEventListener("click", () => openModule(btn.dataset.module));
    });
  }

  function renderRecordNav() {
    recordNavList.innerHTML = units
      .map(
        (unit) => `
      <li class="nav-group">
        <span class="nav-group-title">Unit ${unit.number} · 4 hrs</span>
        <ul>
          ${unit.modules
            .map(
              (m) => `
            <li>
              <button type="button" data-module="${m.id}">
                ${m.code} · ${m.duration}<br><small>${m.title}</small>
              </button>
            </li>`
            )
            .join("")}
        </ul>
      </li>`
      )
      .join("");

    recordNavList.querySelectorAll("[data-module]").forEach((btn) => {
      btn.addEventListener("click", () => openModule(btn.dataset.module));
    });
  }

  function renderEContent() {
    quadrantDefs.innerHTML = quadrants
      .map(
        (q) => `
      <article class="quadrant-card">
        <span class="quadrant-tag">${q.short}</span>
        <h3>${q.title}</h3>
        ${listHtml(q.items)}
      </article>`
      )
      .join("");

    deliveryMeta.innerHTML = `
      <div><strong>Credits</strong><span>${delivery.credits}</span></div>
      <div><strong>Total hours</strong><span>${delivery.totalHours} (UGC)</span></div>
      <div><strong>e-Tutorial to record</strong><span>${delivery.eTutorialHours} hrs (5×4)</span></div>
      <div><strong>Live planned</strong><span>1 hr × ${delivery.teachingWeeks} wks</span></div>
      <p class="delivery-note">${delivery.note}</p>
    `;

    weekTableBody.innerHTML = weekPlan
      .map(
        (row) => `
      <tr>
        <td>W${row.week}</td>
        <td><button type="button" class="linkish" data-unit="${row.unitId}">${row.topic}</button></td>
        <td>${row.live}</td>
        <td>${row.recordFocus}</td>
        <td>${row.forumHrs}</td>
      </tr>`
      )
      .join("");

    weekTableBody.querySelectorAll("[data-unit]").forEach((btn) => {
      btn.addEventListener("click", () => openUnit(btn.dataset.unit));
    });

    topicQuadrantsPanel.innerHTML = units
      .map(
        (unit) => `
      <article class="content-block topic-quad-block">
        <div class="topic-quad-head">
          <h3>Unit ${unit.number}: ${unit.title}</h3>
          <button type="button" class="open-unit" data-module="${unit.modules[0].id}">Open record scripts</button>
        </div>
        <div class="inline-quadrants">
          <div><h4>Q1 — e-Tutorial (record)</h4>${listHtml(unit.quadrants.q1)}</div>
          <div><h4>Q2 — e-Content</h4>${listHtml(unit.quadrants.q2)}</div>
          <div><h4>Q3 — Assessment & forum</h4>${listHtml(unit.quadrants.q3)}</div>
        </div>
      </article>`
      )
      .join("");

    topicQuadrantsPanel.querySelectorAll("[data-module]").forEach((btn) => {
      btn.addEventListener("click", () => openModule(btn.dataset.module));
    });
  }

  function renderUnitNav() {
    unitNavList.innerHTML = units
      .map(
        (unit) => `
      <li>
        <button type="button" data-unit="${unit.id}">
          ${unit.number}. ${unit.title}
        </button>
      </li>`
      )
      .join("");

    unitNavList.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => openUnit(btn.dataset.unit));
    });
  }

  function renderQuestions() {
    questionsPanel.innerHTML = questions
      .map(
        (block) => `
      <article class="content-block">
        <h3>${block.title}</h3>
        <ul>${block.items.map((q) => `<li>${q}</li>`).join("")}</ul>
      </article>`
      )
      .join("");
  }

  function renderCases() {
    casesPanel.innerHTML = cases
      .map(
        (c) => `
      <article class="content-block">
        <h3>${c.title}</h3>
        ${c.body}
      </article>`
      )
      .join("");
  }

  topNavLinks.forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      const target = el.getAttribute("data-nav");
      showView(target);
      if (target === "notes" && !notePanel.querySelector("h2")) {
        openUnit(units[0].id);
      }
      if (target === "record" && !activeModuleId) {
        openModule(units[0].modules[0].id);
      }
    });
  });

  renderHome();
  renderSyllabus();
  renderRecordNav();
  renderEContent();
  renderUnitNav();
  renderQuestions();
  renderCases();
  showView("home");
})();
