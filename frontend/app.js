// ─────────────────────────────────────────
//   Career Discovery Platform — app.js
//   Connected to Spring Boot + MySQL
// ─────────────────────────────────────────

let selectedSkills = new Set();

// ── Render skill chips ──
function renderGrid(groupKey, containerId) {
  const container = document.getElementById(containerId);
  skillGroups[groupKey].forEach(skill => {
    const chip = document.createElement("div");
    chip.className = "skill-chip";
    chip.textContent = skill;
    chip.addEventListener("click", () => toggleSkill(skill, chip));
    container.appendChild(chip);
  });
}

// ── Toggle skill on/off ──
function toggleSkill(skill, chipEl) {
  if (selectedSkills.has(skill)) {
    selectedSkills.delete(skill);
    chipEl.classList.remove("selected");
  } else {
    selectedSkills.add(skill);
    chipEl.classList.add("selected");
  }

  const count = selectedSkills.size;
  document.getElementById("sel-count").textContent = count;
  document.getElementById("find-btn").disabled = count === 0;
}

// ── Rank config ──
const rankClasses = ["gold", "silver", "bronze"];
const rankLabels  = ["#1",   "#2",    "#3"];
const matchPcts   = [92, 74, 58];

// ── Build career card ──
function buildCard(career, index) {
  const card = document.createElement("div");
  card.className = "career-card";

  // Real match % from backend
  const pct = career.totalSkills > 0
    ? Math.round((career.matchCount / career.totalSkills) * 100)
    : 0;

  // Parse roadmap JSON string from MySQL
  let roadmapSteps = [];
  try {
    roadmapSteps = JSON.parse(career.roadmap);
  } catch (e) {
    roadmapSteps = [career.roadmap];
  }

  const roadmapHtml = roadmapSteps
    .map((step, i) => `
      <div class="roadmap-step">
        <div class="step-dot">${i + 1}</div>
        <span>${step}</span>
      </div>`)
    .join("");

  card.innerHTML = `
    <div class="card-top">
      <div class="rank-badge ${rankClasses[index]}">${rankLabels[index]}</div>
      <div class="card-body">
        <div class="career-title">${career.title}</div>
        <div class="career-desc">${career.description}</div>

        <div class="match-bar-wrap">
          <div class="match-label">
            <span>Match Score</span>
            <span>${pct}%</span>
          </div>
          <div class="match-bar-bg">
            <div class="match-bar-fill" data-pct="${pct}" style="width: 0%"></div>
          </div>
        </div>

        <div class="salary-pill">
          ${career.salary_india} &nbsp;·&nbsp; ${career.salary_global}
        </div>
      </div>
      <div class="chevron">▾</div>
    </div>

    <div class="card-detail">
      <div class="detail-label">Learning Roadmap</div>
      <div class="roadmap-steps">${roadmapHtml}</div>
    </div>
  `;

  card.addEventListener("click", () => card.classList.toggle("open"));
  return card;
}

// ── Show results (fetch from Spring Boot) ──
async function showResults() {
  const selected = Array.from(selectedSkills);

  // Switch page
  document.getElementById("page-skills").classList.remove("active");
  document.getElementById("page-results").classList.add("active");
  document.getElementById("results-sub").textContent =
    `Based on ${selected.length} skill${selected.length !== 1 ? "s" : ""} — click any card to see your roadmap`;

  // Show loading animation
  document.getElementById("results-list").innerHTML = `
    <div class="loading-text">
      <div class="loading-dot"></div>
      <div class="loading-dot"></div>
      <div class="loading-dot"></div>
    </div>`;

  try {
    const response = await fetch("http://localhost:8080/api/match", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ skills: selected })
    });

    const results = await response.json();
    const list = document.getElementById("results-list");
    list.innerHTML = "";

    if (results.length === 0) {
      list.innerHTML = `<div class="no-results">No strong matches found.<br/>Try selecting a few more skills!</div>`;
      return;
    }

    results.forEach((career, i) => {
      const card = buildCard(career, i);
      list.appendChild(card);
      // Stagger the bar animations
      setTimeout(() => {
        const bar = card.querySelector(".match-bar-fill");
        if (bar) bar.style.width = bar.dataset.pct + "%";
      }, 200 * (i + 1));
    });

  } catch (error) {
    console.error("Error:", error);
    document.getElementById("results-list").innerHTML =
      `<div class="no-results">Could not connect to server.<br/>Make sure Spring Boot is running on port 8080!</div>`;
  }
}

// ── Go back ──
function goBack() {
  document.getElementById("page-results").classList.remove("active");
  document.getElementById("page-skills").classList.add("active");
}

// ── Init grids ──
document.addEventListener("DOMContentLoaded", () => {
  renderGrid("tech",   "grid-tech");
  renderGrid("design", "grid-design");
  renderGrid("data",   "grid-data");
  renderGrid("soft",   "grid-soft");
});
