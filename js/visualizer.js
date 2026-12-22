(function () {
  "use strict";

  let activeTimer = null;
  let activeKeyHandler = null;

  function stopPlayback() {
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
  }

  function destroyVisualizer() {
    stopPlayback();
    if (activeKeyHandler) {
      document.removeEventListener("keydown", activeKeyHandler);
      activeKeyHandler = null;
    }
  }

  function renderVisualizer(container, steps) {
    destroyVisualizer();
    container.innerHTML = "";

    const wrap = document.createElement("div");
    wrap.className = "viz-wrap";

    if (!Array.isArray(steps) || steps.length === 0) {
      const msg = document.createElement("p");
      msg.className = "viz-caption";
      msg.textContent = "No animation steps for this approach yet.";
      wrap.appendChild(msg);
      container.appendChild(wrap);
      return;
    }

    let current = 0;

    const arrayRow = document.createElement("div");
    arrayRow.className = "viz-array";

    const caption = document.createElement("div");
    caption.className = "viz-caption";

    const controls = document.createElement("div");
    controls.className = "viz-controls";

    const prevBtn = document.createElement("button");
    prevBtn.className = "btn btn-ghost";
    prevBtn.type = "button";
    prevBtn.textContent = "Previous";

    const playBtn = document.createElement("button");
    playBtn.className = "btn btn-primary";
    playBtn.type = "button";
    playBtn.textContent = "Play";

    const nextBtn = document.createElement("button");
    nextBtn.className = "btn btn-ghost";
    nextBtn.type = "button";
    nextBtn.textContent = "Next";

    const resetBtn = document.createElement("button");
    resetBtn.className = "btn btn-ghost";
    resetBtn.type = "button";
    resetBtn.textContent = "Reset";

    const counter = document.createElement("div");
    counter.className = "viz-step-counter";

    function updateView() {
      const step = steps[current];
      arrayRow.innerHTML = "";

      const items = Array.isArray(step.array) ? step.array : [];
      const highlighted = Array.isArray(step.highlight) ? step.highlight : [];
      const found = Array.isArray(step.found) ? step.found : [];
      const pointers = Array.isArray(step.pointers) ? step.pointers : [];

      items.forEach(function (val, idx) {
        const cell = document.createElement("div");
        cell.className = "viz-cell";

        const box = document.createElement("div");
        box.className = "viz-box";
        if (found.indexOf(idx) !== -1) {
          box.classList.add("found");
        } else if (highlighted.indexOf(idx) !== -1) {
          box.classList.add("active");
        } else if (pointers.indexOf(idx) !== -1) {
          box.classList.add("pointer");
        }
        box.textContent = String(val);

        const indexLabel = document.createElement("span");
        indexLabel.className = "viz-index";
        indexLabel.textContent = String(idx);

        cell.appendChild(box);
        cell.appendChild(indexLabel);
        arrayRow.appendChild(cell);
      });

      caption.textContent = step.caption || "";
      counter.textContent = "Step " + (current + 1) + " of " + steps.length;
      prevBtn.disabled = current === 0;
      nextBtn.disabled = current === steps.length - 1;
    }

    function togglePlay() {
      if (activeTimer) {
        stopPlayback();
        playBtn.textContent = "Play";
        return;
      }
      if (current >= steps.length - 1) {
        current = 0;
        updateView();
      }
      playBtn.textContent = "Pause";
      activeTimer = setInterval(function () {
        if (current < steps.length - 1) {
          current += 1;
          updateView();
        } else {
          stopPlayback();
          playBtn.textContent = "Play";
        }
      }, 1500);
    }

    prevBtn.addEventListener("click", function () {
      if (current > 0) {
        current -= 1;
        updateView();
      }
    });

    nextBtn.addEventListener("click", function () {
      if (current < steps.length - 1) {
        current += 1;
        updateView();
      }
    });

    playBtn.addEventListener("click", togglePlay);

    resetBtn.addEventListener("click", function () {
      stopPlayback();
      playBtn.textContent = "Play";
      current = 0;
      updateView();
    });

    activeKeyHandler = function (e) {
      if (e.key === "ArrowRight" && current < steps.length - 1) {
        current += 1;
        updateView();
      } else if (e.key === "ArrowLeft" && current > 0) {
        current -= 1;
        updateView();
      }
    };
    document.addEventListener("keydown", activeKeyHandler);

    controls.appendChild(prevBtn);
    controls.appendChild(playBtn);
    controls.appendChild(nextBtn);
    controls.appendChild(resetBtn);

    wrap.appendChild(arrayRow);
    wrap.appendChild(caption);
    wrap.appendChild(controls);
    wrap.appendChild(counter);
    container.appendChild(wrap);

    updateView();
  }

  window.DSAVisualizer = {
    render: renderVisualizer,
    destroy: destroyVisualizer
  };
})();
