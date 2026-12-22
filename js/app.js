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

  function slugify(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function difficultyClass(diff) {
    if (diff === "Easy") return "pill-easy";
    if (diff === "Medium") return "pill-medium";
    return "pill-hard";
  }

  async function loadAllProblems() {
    const indexRes = await fetch("problems/index.json");
    const readyLessons = indexRes.ok ? await indexRes.json() : [];
    const readyByTitle = new Map();
    readyLessons.forEach(function (item) {
      readyByTitle.set(String(item.title).toLowerCase(), item);
    });

    const sheetRes = await fetch("problems/bosscoder-211.json");
    if (!sheetRes.ok) {
      return readyLessons.map(function (item) {
        return Object.assign({ hasLesson: true }, item);
      });
    }

    const sheet = await sheetRes.json();
    const combined = [];
    const seenReadyIds = new Set();

    (sheet.topics || []).forEach(function (topicObj) {
      (topicObj.subtopics || []).forEach(function (sub) {
        (sub.problems || []).forEach(function (p) {
          const match = readyByTitle.get(String(p.title).toLowerCase());
          if (match) {
            seenReadyIds.add(match.id);
            combined.push({
              id: match.id,
              number: p.num,
              title: p.title,
              topic: topicObj.topic + " · " + sub.name,
              difficulty: match.difficulty || "Easy",
              hasLesson: true
            });
          } else {
            combined.push({
              id: String(p.num).padStart(4, "0") + "-" + slugify(p.title),
              number: p.num,
              title: p.title,
              topic: topicObj.topic + " · " + sub.name,
              difficulty: "Medium",
              hasLesson: false
            });
          }
        });
      });
    });

    readyLessons.forEach(function (item) {
      if (!seenReadyIds.has(item.id)) {
        combined.push(Object.assign({ hasLesson: true }, item));
      }
    });

    return combined;
  }

  async function init() {
    initTheme();

    const grid = document.getElementById("problem-grid");
    const emptyState = document.getElementById("empty-state");
    const searchInput = document.getElementById("search-input");
    const diffFilter = document.getElementById("difficulty-filter");
    const statusFilter = document.getElementById("status-filter");
    const progressLabel = document.getElementById("progress-label");
    const progressPercent = document.getElementById("progress-percent");
    const progressFill = document.getElementById("progress-fill");

    let problems = [];
    try {
      problems = await loadAllProblems();
    } catch (err) {
      emptyState.textContent = "Could not load problem list. Open this site with a local server (for example: python -m http.server 8000).";
      emptyState.classList.remove("hidden");
      return;
    }

    function updateProgress() {
      const doneSet = getDoneSet();
      const total = problems.length;
      const doneCount = problems.filter(function (p) {
        return doneSet.has(p.id);
      }).length;
      const pct = total === 0 ? 0 : Math.round((doneCount / total) * 100);
      progressLabel.textContent = doneCount + " of " + total + " problems done";
      progressPercent.textContent = pct + "%";
      progressFill.style.width = pct + "%";
    }

    function render() {
      const doneSet = getDoneSet();
      const query = (searchInput.value || "").trim().toLowerCase();
      const diff = diffFilter.value;
      const status = statusFilter.value;

      const filtered = problems.filter(function (p) {
        const isDone = doneSet.has(p.id);
        const matchesQuery =
          !query ||
          String(p.number).toLowerCase().indexOf(query) !== -1 ||
          String(p.title).toLowerCase().indexOf(query) !== -1 ||
          String(p.topic || "").toLowerCase().indexOf(query) !== -1;
        const matchesDiff = diff === "all" || p.difficulty === diff;
        const matchesStatus =
          status === "all" ||
          (status === "done" && isDone) ||
          (status === "todo" && !isDone);
        return matchesQuery && matchesDiff && matchesStatus;
      });

      grid.innerHTML = "";
      if (filtered.length === 0) {
        emptyState.classList.remove("hidden");
        return;
      }
      emptyState.classList.add("hidden");

      filtered.forEach(function (p) {
        const isDone = doneSet.has(p.id);
        const card = document.createElement(p.hasLesson ? "a" : "div");
        card.className = "problem-card";
        if (p.hasLesson) {
          card.href = "lesson.html?id=" + encodeURIComponent(p.id);
        }

        const top = document.createElement("div");
        top.className = "card-top";

        const num = document.createElement("span");
        num.className = "pill pill-number";
        num.textContent = "#" + String(p.number).padStart(3, "0");

        const badge = document.createElement("span");
        badge.className = "pill " + (p.hasLesson ? difficultyClass(p.difficulty) : "pill-todo");
        badge.textContent = p.hasLesson ? "Lesson Ready" : "Queued";

        top.appendChild(num);
        top.appendChild(badge);

        const title = document.createElement("h2");
        title.className = "card-title";
        title.textContent = p.title;

        const topic = document.createElement("div");
        topic.className = "card-topic";
        topic.textContent = p.topic || "";

        const statusBadge = document.createElement("span");
        statusBadge.className = "pill " + (isDone ? "pill-done" : "pill-todo");
        statusBadge.textContent = isDone
          ? "Done"
          : (p.hasLesson ? "Not done · Click to open" : "Ask in chat to build");

        card.appendChild(top);
        card.appendChild(title);
        card.appendChild(topic);
        card.appendChild(statusBadge);
        grid.appendChild(card);
      });
    }

    searchInput.addEventListener("input", render);
    diffFilter.addEventListener("change", render);
    statusFilter.addEventListener("change", render);

    updateProgress();
    render();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
