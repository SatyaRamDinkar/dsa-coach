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

  function saveDoneSet(set) {
    localStorage.setItem(STORAGE_DONE_KEY, JSON.stringify(Array.from(set)));
  }

  function showError(message) {
    document.getElementById("lesson-root").classList.add("hidden");
    const box = document.getElementById("error-box");
    document.getElementById("error-text").textContent = message;
    box.classList.remove("hidden");
  }

  function renderApproach(panel, approach) {
    panel.innerHTML = "";

    const title = document.createElement("h2");
    title.textContent = approach.label || approach.key;
    panel.appendChild(title);

    const ideaTitle = document.createElement("h3");
    ideaTitle.textContent = "The idea";
    panel.appendChild(ideaTitle);

    const ideaList = document.createElement("ul");
    ideaList.className = "clean-list";
    (approach.idea || []).forEach(function (line) {
      const li = document.createElement("li");
      li.textContent = line;
      ideaList.appendChild(li);
    });
    panel.appendChild(ideaList);

    const story = document.createElement("div");
    story.className = "story-box";
    const storyStrong = document.createElement("strong");
    storyStrong.textContent = "Real-life example: ";
    story.appendChild(storyStrong);
    story.appendChild(document.createTextNode(approach.real_life || ""));
    panel.appendChild(story);

    const vizHolder = document.createElement("div");
    panel.appendChild(vizHolder);
    window.DSAVisualizer.render(vizHolder, approach.steps || []);

    const comp = document.createElement("div");
    comp.className = "complexity-box";
    const timeP = document.createElement("p");
    timeP.style.margin = "0 0 6px";
    const timeB = document.createElement("strong");
    timeB.textContent = "Time complexity: ";
    timeP.appendChild(timeB);
    timeP.appendChild(document.createTextNode(approach.complexity.time || ""));
    const spaceP = document.createElement("p");
    spaceP.style.margin = "0";
    const spaceB = document.createElement("strong");
    spaceB.textContent = "Space complexity: ";
    spaceP.appendChild(spaceB);
    spaceP.appendChild(document.createTextNode(approach.complexity.space || ""));
    comp.appendChild(timeP);
    comp.appendChild(spaceP);
    panel.appendChild(comp);
  }

  function renderCodeTab(panel, lesson, lang) {
    window.DSAVisualizer.destroy();
    panel.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = lang === "java" ? "Java Code (Primary)" : "Python Code";
    panel.appendChild(heading);

    (lesson.approaches || []).forEach(function (app) {
      const h3 = document.createElement("h3");
      h3.textContent = app.label || app.key;
      panel.appendChild(h3);

      const pre = document.createElement("pre");
      pre.className = "code-block";
      const code = document.createElement("code");
      code.textContent = lang === "java" ? app.java : app.python;
      pre.appendChild(code);
      panel.appendChild(pre);
    });
  }

  function renderQuizTab(panel, lesson) {
    window.DSAVisualizer.destroy();
    panel.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = "3-Question Quiz";
    panel.appendChild(heading);

    (lesson.quiz || []).forEach(function (q, qIndex) {
      const card = document.createElement("div");
      card.className = "quiz-item";

      const question = document.createElement("strong");
      question.textContent = (qIndex + 1) + ". " + q.question;
      card.appendChild(question);

      const opts = document.createElement("div");
      opts.className = "quiz-options";

      const explain = document.createElement("div");
      explain.className = "quiz-explain hidden";
      explain.textContent = "Answer: " + q.explanation;

      (q.options || []).forEach(function (optText, optIndex) {
        const btn = document.createElement("button");
        btn.className = "quiz-option";
        btn.type = "button";
        btn.textContent = optText;
        btn.addEventListener("click", function () {
          Array.from(opts.children).forEach(function (b) {
            b.classList.remove("correct", "wrong");
          });
          if (optIndex === q.answer) {
            btn.classList.add("correct");
          } else {
            btn.classList.add("wrong");
            if (opts.children[q.answer]) {
              opts.children[q.answer].classList.add("correct");
            }
          }
          explain.classList.remove("hidden");
        });
        opts.appendChild(btn);
      });

      card.appendChild(opts);
      card.appendChild(explain);
      panel.appendChild(card);
    });
  }

  async function init() {
    initTheme();

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    if (!id) {
      showError("No problem id was given in the URL.");
      return;
    }

    let problems = [];
    let lesson = null;
    try {
      const idxRes = await fetch("problems/index.json");
      if (!idxRes.ok) throw new Error("Missing index.json");
      problems = await idxRes.json();

      const res = await fetch("problems/" + encodeURIComponent(id) + "/lesson.json");
      if (!res.ok) throw new Error("Lesson not found");
      lesson = await res.json();
    } catch (err) {
      showError("We could not load the lesson for '" + id + "'.");
      return;
    }

    document.title = "#" + lesson.number + " " + lesson.title + " — DSA Coach";
    document.getElementById("lesson-root").classList.remove("hidden");

    document.getElementById("lesson-number").textContent = "#" + String(lesson.number).padStart(4, "0");
    const diffEl = document.getElementById("lesson-difficulty");
    diffEl.textContent = lesson.difficulty;
    diffEl.className = "pill " + (lesson.difficulty === "Easy" ? "pill-easy" : lesson.difficulty === "Medium" ? "pill-medium" : "pill-hard");

    document.getElementById("lesson-topic").textContent = lesson.topic || "";
    document.getElementById("lesson-title").textContent = lesson.title;
    document.getElementById("lesson-statement").textContent = lesson.statement;
    document.getElementById("lesson-intuition").textContent = lesson.intuition;
    document.getElementById("lesson-remember").textContent = lesson.remember;

    const exList = document.getElementById("lesson-examples");
    exList.innerHTML = "";
    (lesson.examples || []).forEach(function (ex) {
      const li = document.createElement("li");
      li.textContent = ex;
      exList.appendChild(li);
    });

    const cList = document.getElementById("lesson-constraints");
    cList.innerHTML = "";
    (lesson.constraints || []).forEach(function (c) {
      const li = document.createElement("li");
      li.textContent = c;
      cList.appendChild(li);
    });

    const markBtn = document.getElementById("mark-done-btn");
    function updateDoneBtn() {
      const doneSet = getDoneSet();
      const isDone = doneSet.has(id);
      markBtn.textContent = isDone ? "Done ✓ (Undo)" : "Mark as done";
      markBtn.className = "btn mark-done-btn " + (isDone ? "btn-ghost" : "btn-success");
    }
    markBtn.addEventListener("click", function () {
      const doneSet = getDoneSet();
      if (doneSet.has(id)) {
        doneSet.delete(id);
      } else {
        doneSet.add(id);
      }
      saveDoneSet(doneSet);
      updateDoneBtn();
    });
    updateDoneBtn();

    const pos = problems.findIndex(function (p) {
      return p.id === id;
    });
    const prevLink = document.getElementById("prev-problem");
    const nextLink = document.getElementById("next-problem");
    if (pos > 0) {
      prevLink.href = "lesson.html?id=" + encodeURIComponent(problems[pos - 1].id);
      prevLink.textContent = "← " + problems[pos - 1].title;
      prevLink.classList.remove("hidden");
    }
    if (pos !== -1 && pos < problems.length - 1) {
      nextLink.href = "lesson.html?id=" + encodeURIComponent(problems[pos + 1].id);
      nextLink.textContent = problems[pos + 1].title + " →";
      nextLink.classList.remove("hidden");
    }

    const panel = document.getElementById("tab-content");
    const tabs = Array.from(document.querySelectorAll(".tab"));

    function openTab(tabName) {
      tabs.forEach(function (t) {
        t.classList.toggle("active", t.getAttribute("data-tab") === tabName);
      });
      if (tabName === "java" || tabName === "python") {
        renderCodeTab(panel, lesson, tabName);
      } else if (tabName === "quiz") {
        renderQuizTab(panel, lesson);
      } else {
        const approach = (lesson.approaches || []).find(function (a) {
          return a.key === tabName;
        });
        if (approach) {
          renderApproach(panel, approach);
        }
      }
    }

    tabs.forEach(function (t) {
      t.addEventListener("click", function () {
        openTab(t.getAttribute("data-tab"));
      });
    });

    openTab("brute");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
