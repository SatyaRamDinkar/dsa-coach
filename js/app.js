(function () {
  "use strict";

  const STORAGE_DONE_KEY = "dsa_coach_done";
  const STORAGE_THEME_KEY = "dsa_coach_theme";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
    }
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME_KEY) || "light";
    applyTheme(saved);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        localStorage.setItem(STORAGE_THEME_KEY, next);
        applyTheme(next);
      });
    }
  }

  function getDoneSet() {
    try {
      const raw = localStorage.getItem(STORAGE_DONE_KEY);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch (e) {
      return new Set();
    }
  }

  async function init() {
    initTheme();

    const grid = document.getElementById("problem-grid");
    const emptyState = document.getElementById("empty-state");
    const searchInput = document.getElementById("search-input");
    const sectionFilter = document.getElementById("section-filter");
    const dayFilter = document.getElementById("day-filter");
    const statusFilter = document.getElementById("status-filter");
    const progressLabel = document.getElementById("progress-label");
    const progressPercent = document.getElementById("progress-percent");
    const progressFill = document.getElementById("progress-fill");

    let problems = [];
    let duplicates = [];
    try {
      const res = await fetch("problems/index.json");
      if (!res.ok) throw new Error("Failed to load problems/index.json");
      problems = await res.json();

      const dupRes = await fetch("problems/duplicates.json");
      if (dupRes.ok) {
        duplicates = await dupRes.json();
      }
    } catch (err) {
      emptyState.textContent = "Could not load problem list. Open this site with: python -m http.server 8000";
      emptyState.classList.remove("hidden");
      return;
    }

    const byNum = new Map();
    const sections = [];
    problems.forEach(function (p) {
      byNum.set(p.sheetNumber, p);
      if (sections.indexOf(p.section) === -1) {
        sections.push(p.section);
      }
    });

    if (sectionFilter) {
      sections.forEach(function (sec) {
        const opt = document.createElement("option");
        opt.value = sec;
        opt.textContent = sec;
        sectionFilter.appendChild(opt);
      });
    }

    function updateProgress() {
      const doneSet = getDoneSet();
      const total = problems.length;
      const doneCount = problems.filter(function (p) {
        return doneSet.has(p.id);
      }).length;
      const pct = total === 0 ? 0 : Math.round((doneCount / total) * 100);
      progressLabel.textContent = doneCount + " of " + total + " done";
      progressPercent.textContent = pct + "%";
      progressFill.style.width = pct + "%";
    }

    function buildCard(entry) {
      const isDup = Boolean(entry.duplicateOf);
      const target = isDup ? byNum.get(entry.duplicateOf) : entry;
      const targetId = target ? target.id : "";
      const doneSet = getDoneSet();
      const isDone = target ? doneSet.has(target.id) : false;
      const isBuilt = target && target.status === "done";

      const card = document.createElement(targetId && (isBuilt || isDup) ? "a" : "div");
      card.className = "problem-card";
      if (targetId && (isBuilt || isDup)) {
        card.href = "lesson.html?id=" + encodeURIComponent(targetId);
      }

      const top = document.createElement("div");
      top.className = "card-top";

      const num = document.createElement("span");
      num.className = "pill pill-number";
      num.textContent = entry.sheetNumber;

      const badge = document.createElement("span");
      if (isDup) {
        badge.className = "pill pill-topic";
        badge.textContent = "Same as " + entry.duplicateOf;
      } else {
        badge.className = "pill " + (isBuilt ? "pill-easy" : "pill-todo");
        badge.textContent = isBuilt ? "Lesson Ready" : "Coming Soon";
      }

      top.appendChild(num);
      top.appendChild(badge);

      const title = document.createElement("h3");
      title.className = "card-title";
      title.textContent = entry.title;

      const sub = document.createElement("div");
      sub.className = "card-topic";
      sub.textContent = entry.subsection ? entry.section + " · " + entry.subsection : entry.section;

      const statusBadge = document.createElement("span");
      statusBadge.className = "pill " + (isDone ? "pill-done" : "pill-todo");
      statusBadge.textContent = isDup
        ? "Open " + entry.duplicateOf
        : (isDone ? "Done" : (isBuilt ? "Not done · Open" : "Next batch"));

      card.appendChild(top);
      card.appendChild(title);
      card.appendChild(sub);
      card.appendChild(statusBadge);
      return card;
    }

    function render() {
      const doneSet = getDoneSet();
      const query = (searchInput.value || "").trim().toLowerCase();
      const sec = sectionFilter ? sectionFilter.value : "all";
      const dayVal = dayFilter ? dayFilter.value : "all";
      const status = statusFilter ? statusFilter.value : "all";

      const allEntries = problems.concat(duplicates).sort(function (a, b) {
        return Number(a.sheetNumber) - Number(b.sheetNumber);
      });

      const filtered = allEntries.filter(function (entry) {
        const isDup = Boolean(entry.duplicateOf);
        const target = isDup ? byNum.get(entry.duplicateOf) : entry;
        const isDone = target ? doneSet.has(target.id) : false;

        const matchesQuery =
          !query ||
          entry.sheetNumber.indexOf(query) !== -1 ||
          entry.title.toLowerCase().indexOf(query) !== -1 ||
          entry.section.toLowerCase().indexOf(query) !== -1;
        const matchesSec = sec === "all" || entry.section === sec;
        const matchesDay = dayVal === "all" || (target && String(target.day) === dayVal);
        const matchesStatus =
          status === "all" ||
          (status === "done" && isDone) ||
          (status === "todo" && !isDone);
        return matchesQuery && matchesSec && matchesDay && matchesStatus;
      });

      grid.innerHTML = "";
      grid.className = "";
      if (filtered.length === 0) {
        emptyState.classList.remove("hidden");
        return;
      }
      emptyState.classList.add("hidden");

      const grouped = new Map();
      filtered.forEach(function (entry) {
        if (!grouped.has(entry.section)) {
          grouped.set(entry.section, []);
        }
        grouped.get(entry.section).push(entry);
      });

      grouped.forEach(function (items, secName) {
        const secWrap = document.createElement("div");
        secWrap.style.marginBottom = "28px";

        const heading = document.createElement("h2");
        heading.textContent = secName;
        heading.style.margin = "8px 0 14px";
        secWrap.appendChild(heading);

        const secGrid = document.createElement("div");
        secGrid.className = "problem-grid";
        items.forEach(function (entry) {
          secGrid.appendChild(buildCard(entry));
        });
        secWrap.appendChild(secGrid);
        grid.appendChild(secWrap);
      });
    }

    searchInput.addEventListener("input", render);
    if (sectionFilter) sectionFilter.addEventListener("change", render);
    if (dayFilter) dayFilter.addEventListener("change", render);
    if (statusFilter) statusFilter.addEventListener("change", render);

    updateProgress();
    render();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
