/* ─── Data ───────────────────────────────────────────────────── */

const session = {
  title: "Glass Alley, 128 BPM",
  intent: "Dark sample-led club record with a human hook",
  seed: {
    label: "Dusty vocal loop + clipped drums",
    tags: ["128 BPM", "D minor", "Grainy", "Mid-heavy"],
  },
  protected: [
    "Original sample warmth — do not clean it up",
    "Vocal intimacy — never let it feel performed",
    "The tension must not fully resolve",
  ],
  canonical: {
    direction: "Delay the vocal payoff. Let the hook appear in fragments.",
    lane: "Restrained vocal drama with delayed emotional release.",
    arc: [
      { id: "intro",  label: "Intro",      bars: "1–16",  energy: 1, status: "committed", note: "Vocal fragment enters as atmosphere. No hook yet." },
      { id: "build",  label: "Verse",      bars: "17–32", energy: 3, status: "committed", note: "Percussion tightens. Hook still withheld." },
      { id: "pre",    label: "Pre-Drop",   bars: "33–40", energy: 2, status: "gap",       note: "Needs a contrast move — Contrast Room is investigating." },
      { id: "drop",   label: "Drop",       bars: "41–56", energy: 5, status: "committed", note: "Hook fragments only. Never fully opens." },
      { id: "bloom",  label: "Late Bloom", bars: "57–72", energy: 4, status: "gap",       note: "Most complete vocal expression — not yet resolved." },
      { id: "outro",  label: "Outro",      bars: "73–88", energy: 1, status: "open",      note: "Not started." },
    ],
  },
  memory: [
    "Avoid obvious euphoric EDM lift.",
    "Keep the vocal intimate and rationed.",
    "The sample should feel like a secret, not a hook repeated everywhere.",
    "Contrast should come from arrangement and space, not just bigger drums.",
  ],
};

const rooms = [
  {
    id: "direction",
    name: "Direction",
    type: "Direction",
    sectionId: "intro",
    status: "ready",
    objective: "Decide what this track naturally wants to become without flattening its tension.",
    constraints: ["Preserve mystery", "No festival uplift", "Keep the sample central"],
    recommendation: "Commit to a restrained vocal-led turn. The strongest future is more intimate, not louder.",
    workingSteps: ["Reading session intent", "Analysing seed character", "Mapping possible directions", "Generating branches"],
    branches: [
      {
        id: "dir-a",
        title: "Ghost Hook",
        headline: "Delay the vocal payoff and let the hook appear in fragments.",
        rationale: "Keeps tension alive while giving the song a stronger human centre. Feels expensive and modern without chasing trend tropes.",
        effect: "Tightens the canonical lane around restrained vocal drama and delayed emotional release.",
        positive: true,
      },
      {
        id: "dir-b",
        title: "Peak-Time Lift",
        headline: "Push toward a larger synth release and a more obvious chorus framing.",
        rationale: "Immediately legible, but it collapses the intrigue that makes the seed distinctive.",
        effect: "Canonical lane becomes broader and less ownable.",
        positive: false,
      },
    ],
  },
  {
    id: "contrast",
    name: "Contrast",
    type: "Contrast",
    sectionId: "pre",
    status: "live",
    objective: "Find a non-obvious contrast move that resets listener attention before the drop.",
    constraints: ["No full breakdown", "Keep kick authority", "One bold move only"],
    recommendation: "Use absence instead of impact inflation.",
    workingSteps: ["Reading arc gap at Pre-Drop", "Evaluating tension state", "Testing contrast approaches", "Generating branches"],
    branches: [
      {
        id: "con-a",
        title: "Air Gap",
        headline: "Strip the low-end for two bars and expose a nearly dry vocal phrase.",
        rationale: "The track feels suddenly intimate, which makes the return hit harder without becoming obvious.",
        effect: "Sharpens the arrangement language and directly fills the Pre-Drop arc gap.",
        positive: true,
      },
      {
        id: "con-b",
        title: "Percussion Fold",
        headline: "Fold the drums into a syncopated half-time illusion before snapping back.",
        rationale: "Strong energy trick, but it pulls attention toward technique rather than emotion.",
        effect: "Makes the track more athletic and less haunted.",
        positive: false,
      },
    ],
  },
  {
    id: "arrangement",
    name: "Arrangement",
    type: "Arrangement",
    sectionId: "bloom",
    status: "ready",
    objective: "Map a structure that protects suspense while still feeling playable and DJ-friendly.",
    constraints: ["Club-usable", "Late vocal arrival", "No dead air"],
    recommendation: "Push the vocal reveal past expectation, but let motif fragments surface earlier.",
    workingSteps: ["Reading canonical arc", "Modelling DJ-friendly pacing", "Testing structural paths", "Generating branches"],
    branches: [
      {
        id: "arr-a",
        title: "Late Bloom",
        headline: "Hold the full hook until after the second energy crest.",
        rationale: "Best match for the controlled reveal philosophy. Rare enough to be memorable in a DJ set.",
        effect: "Fills the Late Bloom arc gap. Canonical structure becomes more patient and distinctive.",
        positive: true,
      },
      {
        id: "arr-b",
        title: "Early Signal",
        headline: "Tease the full topline before minute one and return to it quickly.",
        rationale: "More accessible but loses the room for tension and mystery.",
        effect: "Canonical structure becomes clearer but less characterful.",
        positive: false,
      },
    ],
  },
];

/* ─── State ─────────────────────────────────────────────────── */

let selectedRoomId = null;
let selectedSectionId = "pre";
let promotedBranchId = "dir-a";
let historyCounter = 3;
let roomCounter = rooms.length + 1;

const decisionHistory = [
  { id: 2, kind: "promotion", title: "Ghost Hook promoted", detail: "Direction Room: canonical direction set to restrained vocal-led approach." },
  { id: 1, kind: "session",   title: "Session started",    detail: "Three specialist rooms opened on Glass Alley seed." },
];

/* ─── DOM ────────────────────────────────────────────────────── */

const canonicalPane  = document.getElementById("canonicalPane");
const activePane     = document.getElementById("activePane");
const roomStripEl    = document.getElementById("roomStrip");
const notification   = document.getElementById("notification");
const notifText      = document.getElementById("notifText");
const notifGo        = document.getElementById("notifGo");
const notifClose     = document.getElementById("notifClose");
const spawnOverlay   = document.getElementById("spawnOverlay");
const memoryOverlay  = document.getElementById("memoryOverlay");
const spawnForm      = document.getElementById("spawnForm");
const roomSectionEl  = document.getElementById("roomSection");

/* ─── Notification ──────────────────────────────────────────── */

let notifTimer = null;

function showNotification(msg, roomId) {
  if (notifTimer) clearTimeout(notifTimer);
  notifText.textContent = msg;
  notifGo.textContent = "Review now →";
  notifGo.onclick = () => {
    if (roomId) selectRoom(roomId);
    hideNotification();
  };
  notification.classList.remove("hidden");
  notifTimer = setTimeout(hideNotification, 9000);
}

function hideNotification() {
  notification.classList.add("hidden");
}

notifClose.addEventListener("click", hideNotification);

/* ─── Arc helpers ───────────────────────────────────────────── */

function getSection(sectionId) {
  return session.canonical.arc.find(sec => sec.id === sectionId);
}

function getRoomsForSection(sectionId) {
  return rooms.filter(room => room.sectionId === sectionId);
}

function fillSectionSelect() {
  roomSectionEl.innerHTML = session.canonical.arc
    .map(sec => `<option value="${sec.id}">${sec.label} (${sec.bars})</option>`)
    .join("");
  roomSectionEl.value = selectedSectionId;
}

/* ─── Simulation ────────────────────────────────────────────── */

function scheduleSimulation(roomId) {
  const delay = 5000 + Math.random() * 7000;
  let step = 0;
  const stepInterval = delay / 4;

  // Advance working steps visually
  const stepTimer = setInterval(() => {
    step++;
    if (selectedRoomId === roomId) renderActivePane();
  }, stepInterval);

  setTimeout(() => {
    clearInterval(stepTimer);
    const room = rooms.find(r => r.id === roomId);
    if (!room || room.status !== "live") return;
    room.status = "ready";
    showNotification(`${room.name} Room has results ready.`, roomId);
    renderRoomStrip();
    if (selectedRoomId === roomId) renderActivePane();
  }, delay);
}

// Start simulation for the live room
scheduleSimulation("contrast");

/* ─── Promote logic ─────────────────────────────────────────── */

function promoteBranch(branchId, type) {
  let branch, room;
  for (const r of rooms) {
    const b = r.branches.find(b => b.id === branchId);
    if (b) { branch = b; room = r; break; }
  }
  if (!branch) return;

  if (type === "promote") {
    promotedBranchId = branchId;
    session.canonical.direction = branch.headline;
    session.canonical.lane = branch.effect;
    room.status = "merged";
    if (room.sectionId) {
      const section = getSection(room.sectionId);
      if (section) {
        section.status = "committed";
        section.note = `${room.name} Room committed: ${branch.headline}`;
      }
    }
    decisionHistory.unshift({ id: historyCounter++, kind: "promotion", title: `${branch.title} promoted`, detail: `${room.name} Room: ${branch.effect}` });
    showNotification(`"${branch.title}" promoted to canonical state.`);
    flashCanonical();
  } else if (type === "concept") {
    session.memory.unshift(`From ${room.name} Room: ${branch.title} — ${branch.headline}`);
    if (room.sectionId) {
      const section = getSection(room.sectionId);
      if (section && section.status === "open") {
        section.status = "gap";
      }
      if (section) {
        section.note = `${room.name} Room concept saved: ${branch.headline}`;
      }
    }
    decisionHistory.unshift({ id: historyCounter++, kind: "concept", title: `${branch.title} concept merged`, detail: "Concept added to session memory without replacing canonical direction." });
    showNotification(`"${branch.title}" merged into session memory.`);
  } else if (type === "park") {
    room.status = "parked";
    decisionHistory.unshift({ id: historyCounter++, kind: "park", title: `${branch.title} parked`, detail: `${room.name} Room parked for later review.` });
  }

  renderAll();
}

function flashCanonical() {
  canonicalPane.classList.remove("flash");
  void canonicalPane.offsetWidth; // reflow
  canonicalPane.classList.add("flash");
  setTimeout(() => canonicalPane.classList.remove("flash"), 800);
}

/* ─── Render: Canonical pane ────────────────────────────────── */

function renderCanonical() {
  const arc = session.canonical.arc;

  canonicalPane.innerHTML = `
    <!-- Seed -->
    <div class="seed-block">
      <p class="c-section-title">Seed</p>
      <p class="seed-name">${session.seed.label}</p>
      <div class="seed-tags">
        ${session.seed.tags.map(t => `<span class="seed-tag">${t}</span>`).join("")}
      </div>
    </div>

    <!-- Direction -->
    <div class="direction-block">
      <p class="c-section-title">Canonical direction</p>
      <p class="direction-statement">"${session.canonical.direction}"</p>
      <p class="direction-lane">${session.canonical.lane}</p>
    </div>

    <!-- Arc -->
    <div class="arc-block">
      <p class="arc-section-label">Arc</p>
      <div class="arc-viz">
        ${arc.map(sec => `
          <button class="arc-col ${sec.id === selectedSectionId ? "active" : ""}" data-section="${sec.id}">
            <div class="arc-bar-wrap">
              <div class="arc-tooltip">${sec.note}</div>
              <div class="arc-bar ${sec.status}" style="height:${Math.max(sec.energy * 14, 6)}px"></div>
            </div>
            <span class="arc-col-label">${sec.label}</span>
          </button>
        `).join("")}
      </div>
      <div class="arc-legend">
        <div class="arc-legend-item"><div class="arc-legend-dot committed"></div> Committed</div>
        <div class="arc-legend-item"><div class="arc-legend-dot gap"></div> Gap</div>
        <div class="arc-legend-item"><div class="arc-legend-dot open"></div> Open</div>
      </div>
    </div>

    <div class="arc-section-focus">
      ${renderSectionFocusCard()}
    </div>

    <!-- Protected -->
    <div class="protected-block">
      <p class="c-section-title">Protected</p>
      <ul class="protected-list">
        ${session.protected.map(p => `<li>${p}</li>`).join("")}
      </ul>
    </div>
  `;

  canonicalPane.querySelectorAll("[data-section]").forEach(btn => {
    btn.addEventListener("click", () => focusSection(btn.dataset.section));
  });
  canonicalPane.querySelectorAll("[data-linked-room]").forEach(btn => {
    btn.addEventListener("click", () => selectRoom(btn.dataset.linkedRoom));
  });
  canonicalPane.querySelectorAll("[data-action='open-room-from-section']").forEach(btn => {
    btn.addEventListener("click", () => openSpawnForSection(selectedSectionId));
  });
  canonicalPane.querySelectorAll("[data-action='jump-room']").forEach(btn => {
    btn.addEventListener("click", () => {
      const linkedRooms = getRoomsForSection(selectedSectionId);
      if (linkedRooms.length) selectRoom(linkedRooms[linkedRooms.length - 1].id);
    });
  });
}

function renderSectionFocusCard() {
  const section = getSection(selectedSectionId);
  const linkedRooms = getRoomsForSection(selectedSectionId);
  if (!section) return "";

  return `
    <div class="section-focus-card">
      <p class="c-section-title">Selected section</p>
      <div class="section-focus-header">
        <div>
          <p class="section-focus-name">${section.label}</p>
          <p class="section-focus-meta">${section.bars} · energy ${section.energy}/5</p>
        </div>
        <span class="section-focus-status ${section.status}">${section.status}</span>
      </div>
      <p class="section-focus-note">${section.note}</p>
      ${
        linkedRooms.length
          ? `
            <div class="section-room-links">
              ${linkedRooms
                .map(
                  room => `
                    <button class="section-room-link" data-linked-room="${room.id}">
                      ${room.name} Room · ${room.status}
                    </button>
                  `,
                )
                .join("")}
            </div>
          `
          : `<p class="section-focus-empty">No room is attached to this section yet.</p>`
      }
      <div class="section-focus-actions">
        <button class="btn-secondary" data-action="open-room-from-section">Open room for this section</button>
        ${
          linkedRooms.length
            ? `<button class="btn-secondary" data-action="jump-room">Jump to latest room</button>`
            : ""
        }
      </div>
    </div>
  `;
}

/* ─── Render: Room strip ────────────────────────────────────── */

function renderRoomStrip() {
  roomStripEl.innerHTML = rooms.map(room => `
    <button
      class="strip-room ${room.status} ${room.id === selectedRoomId ? "active" : ""}"
      data-room="${room.id}"
    >
      <span class="strip-dot ${room.status}"></span>
      ${room.name}
    </button>
  `).join("");

  roomStripEl.querySelectorAll("[data-room]").forEach(btn => {
    btn.addEventListener("click", () => selectRoom(btn.dataset.room));
  });
}

/* ─── Render: Active pane ───────────────────────────────────── */

function renderActivePane() {
  if (!selectedRoomId) {
    renderOverview();
    return;
  }
  const room = rooms.find(r => r.id === selectedRoomId);
  if (!room) { renderOverview(); return; }
  if (room.status === "live") {
    renderWorkingState(room);
  } else {
    renderRoomDetail(room);
  }
}

function renderOverview() {
  activePane.innerHTML = `
    <div class="empty-state">
      <h2>Your session is running</h2>
      <p>Select a room from the strip below, or click a section on the left arc to investigate a specific point in the song.</p>
      <div class="overview-grid" style="width:100%;max-width:480px;margin-top:8px">
        ${rooms.map(room => `
          <div class="overview-room-card ${room.status === "ready" ? "ready" : ""}" data-room="${room.id}">
            <span class="strip-dot ${room.status}"></span>
            <div class="overview-room-info">
              <p class="overview-room-name">${room.name} Room</p>
              <p class="overview-room-objective">${room.objective}</p>
              <p class="overview-room-section">Attached to ${getSection(room.sectionId)?.label || "session-wide"}.</p>
            </div>
            <span class="status-label" style="font-size:0.7rem;color:${room.status === "ready" ? "var(--signal)" : "var(--muted)"}">
              ${room.status === "ready" ? "Ready →" : room.status === "live" ? "Working…" : room.status}
            </span>
          </div>
        `).join("")}
      </div>
    </div>
  `;

  activePane.querySelectorAll("[data-room]").forEach(card => {
    card.addEventListener("click", () => selectRoom(card.dataset.room));
  });
}

function renderWorkingState(room) {
  // Determine how many steps to show as done based on time
  const totalSteps = room.workingSteps.length;
  // Use a stored start time or approximate with live rooms
  const activeStep = Math.min(Math.floor((Date.now() % 12000) / (12000 / totalSteps)), totalSteps - 1);

  activePane.innerHTML = `
    <div class="room-detail">
      <div class="room-detail-header">
        <p class="label">${room.type} Room · Working</p>
        <h2>${room.objective}</h2>
        <p class="room-objective-text">Attached to ${getSection(room.sectionId)?.label || "session-wide"} in the canonical progression.</p>
        <div class="room-constraint-row">
          ${room.constraints.map(c => `<span class="constraint-tag">${c}</span>`).join("")}
        </div>
      </div>

      <div class="working-state">
        <p class="c-section-title">Room progress</p>
        <div class="working-steps">
          ${room.workingSteps.map((step, i) => `
            <div class="working-step ${i < activeStep ? "done" : i === activeStep ? "active" : ""}">
              <span class="step-dot"></span>
              <span>${step}</span>
            </div>
          `).join("")}
        </div>
        <div class="working-cta">
          <p><strong>Go back to your bench.</strong> The room strip will show when results are ready — you'll see it turn green. Keep working on something else while this runs.</p>
        </div>
      </div>
    </div>
  `;
}

function renderRoomDetail(room) {
  activePane.innerHTML = `
    <div class="room-detail">

      <div class="room-detail-header">
        <p class="label">${room.type} Room · ${room.status === "merged" ? "Merged" : "Ready for review"}</p>
        <h2>${room.objective}</h2>
        <p class="room-objective-text">Attached to ${getSection(room.sectionId)?.label || "session-wide"} in the canonical progression.</p>
        <div class="room-constraint-row">
          ${room.constraints.map(c => `<span class="constraint-tag">${c}</span>`).join("")}
        </div>
      </div>

      <div class="room-recommendation">
        <p class="c-section-title">Room recommendation</p>
        <p>${room.recommendation}</p>
      </div>

      <div>
        <p class="branches-heading">Branches — what to do with each one</p>
        <div class="branches-grid">
          ${room.branches.map(branch => {
            const isPromoted = branch.id === promotedBranchId;
            return `
              <div class="branch-card ${isPromoted ? "is-live" : ""}">
                <div class="branch-card-header">
                  <h3 class="branch-title">${branch.title}</h3>
                  ${isPromoted ? '<span class="promoted-badge">✓ In canonical state</span>' : ""}
                </div>
                <p class="branch-headline">"${branch.headline}"</p>
                <p class="branch-rationale">${branch.rationale}</p>
                <p class="branch-effect ${branch.positive ? "positive" : "negative"}">
                  ${branch.positive ? "↑" : "↓"} ${branch.effect}
                </p>
                ${!isPromoted ? `
                  <div class="branch-actions">
                    <button class="btn-promote" data-id="${branch.id}" data-type="promote">Promote to canonical</button>
                    <button class="btn-secondary" data-id="${branch.id}" data-type="concept">Merge concept</button>
                    <button class="btn-park" data-id="${branch.id}" data-type="park">Park</button>
                  </div>
                ` : `
                  <p style="font-size:0.72rem;color:var(--signal);margin:0">This branch is currently in the canonical state — it shapes the direction shown on the left.</p>
                `}
              </div>
            `;
          }).join("")}
        </div>
      </div>

    </div>
  `;

  activePane.querySelectorAll("[data-id]").forEach(btn => {
    btn.addEventListener("click", () => promoteBranch(btn.dataset.id, btn.dataset.type));
  });
}

/* ─── Room selection ────────────────────────────────────────── */

function selectRoom(id) {
  selectedRoomId = id;
  const room = rooms.find(r => r.id === id);
  if (room?.sectionId) {
    selectedSectionId = room.sectionId;
  }
  renderRoomStrip();
  renderCanonical();
  renderActivePane();
}

function focusSection(sectionId) {
  selectedSectionId = sectionId;
  const linkedRooms = getRoomsForSection(sectionId);
  renderCanonical();
  if (linkedRooms.length) {
    selectRoom(linkedRooms[linkedRooms.length - 1].id);
  } else {
    selectedRoomId = null;
    renderRoomStrip();
    activePane.innerHTML = `
      <div class="empty-state">
        <h2>${getSection(sectionId)?.label} has no active room yet</h2>
        <p>This section is selected on the canonical arc. Open a room directly from here to investigate this exact musical gap.</p>
        <button class="btn-primary" id="spawnForSection">Open room for ${getSection(sectionId)?.label}</button>
      </div>
    `;
    activePane.querySelector("#spawnForSection")?.addEventListener("click", () => openSpawnForSection(sectionId));
  }
}

/* ─── Spawn ─────────────────────────────────────────────────── */

function openSpawnForSection(sectionId) {
  selectedSectionId = sectionId;
  fillSectionSelect();
  const section = getSection(sectionId);
  if (section) {
    document.getElementById("roomObjective").value =
      section.status === "gap"
        ? `Resolve the ${section.label} gap so this moment earns its place in the canonical progression.`
        : `Investigate how the ${section.label} section could become more distinctive without breaking the canonical direction.`;
  }
  spawnOverlay.classList.remove("hidden");
}

function openSpawn() {
  fillSectionSelect();
  spawnOverlay.classList.remove("hidden");
}
function closeSpawnFn() { spawnOverlay.classList.add("hidden"); }

document.getElementById("openSpawn").addEventListener("click", openSpawn);
document.getElementById("spawnFromStrip").addEventListener("click", openSpawn);
document.getElementById("closeSpawn").addEventListener("click", closeSpawnFn);
spawnOverlay.addEventListener("click", e => { if (e.target === spawnOverlay) closeSpawnFn(); });

spawnForm.addEventListener("submit", e => {
  e.preventDefault();
  const type = document.getElementById("roomType").value;
  const sectionId = document.getElementById("roomSection").value;
  const objective = document.getElementById("roomObjective").value.trim();
  if (!objective) return;

  const id = `room-${roomCounter++}`;
  rooms.push({
    id,
    name: type,
    type,
    sectionId,
    status: "live",
    objective,
    constraints: [],
    recommendation: "Awaiting results…",
    workingSteps: ["Reading session intent", "Analysing seed and canonical state", `Investigating: ${objective.slice(0, 40)}…`, "Generating branches"],
    branches: [
      {
        id: `${id}-a`,
        title: `${type} A`,
        headline: `First ${type.toLowerCase()} direction grounded in the brief.`,
        rationale: `Derived from objective: "${objective.slice(0, 60)}". Aligned with current session intent.`,
        effect: `Would tighten the ${getSection(sectionId)?.label || "selected"} section around: ${objective.slice(0, 50)}…`,
        positive: true,
      },
      {
        id: `${id}-b`,
        title: `${type} B`,
        headline: `A more oppositional ${type.toLowerCase()} move — less expected.`,
        rationale: "Contrast branch designed to surface a direction you might not have considered.",
        effect: "Would broaden the session and preserve creative optionality.",
        positive: false,
      },
    ],
  });

  const section = getSection(sectionId);
  if (section && section.status === "open") {
    section.status = "gap";
  }
  if (section) {
    section.note = `${type} Room investigating: ${objective.slice(0, 72)}${objective.length > 72 ? "…" : ""}`;
  }
  decisionHistory.unshift({ id: historyCounter++, kind: "spawn", title: `${type} Room opened`, detail: objective.slice(0, 80) });
  closeSpawnFn();
  spawnForm.reset();
  scheduleSimulation(id);
  selectRoom(id);
  renderRoomStrip();
});

/* ─── Memory overlay ────────────────────────────────────────── */

document.getElementById("openMemory").addEventListener("click", () => {
  document.getElementById("memoryListOverlay").innerHTML =
    session.memory.map(m => `<li>${m}</li>`).join("");
  document.getElementById("decisionLogOverlay").innerHTML =
    decisionHistory.slice(0, 8).map(item => `
      <div class="log-item">
        <p class="log-kind">${item.kind}</p>
        <p class="log-title">${item.title}</p>
        <p class="log-detail">${item.detail}</p>
      </div>
    `).join("");
  memoryOverlay.classList.remove("hidden");
});

document.getElementById("closeMemory").addEventListener("click", () => {
  memoryOverlay.classList.add("hidden");
});

memoryOverlay.addEventListener("click", e => {
  if (e.target === memoryOverlay) memoryOverlay.classList.add("hidden");
});

/* ─── Init ───────────────────────────────────────────────────── */

function renderAll() {
  fillSectionSelect();
  renderCanonical();
  renderRoomStrip();
  renderActivePane();
}

renderAll();
