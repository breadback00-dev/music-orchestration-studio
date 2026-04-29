/* ─── Session data ──────────────────────────────────────────── */

const session = {
  title: "Glass Alley, 128 BPM",
  intent: "Dark sample-led club record with a human hook",
  notes: "The seed comes from a dusty vocal loop and clipped drums. Emotional target is tension, not release for its own sake.",
  references: "Burial intimacy, club pressure, selective hook payoff",
  seed: {
    label: "Dusty vocal loop + clipped drums",
    bpm: 128,
    key: "D minor",
    character: "Grainy, mid-heavy, irregular swing",
  },
  protected: [
    "Original sample warmth — do not clean it up",
    "Vocal intimacy — never let it feel performed",
    "The tension must not fully resolve",
  ],
  canonical: {
    summary: "Delay the vocal payoff. Let the hook appear in fragments.",
    lane: "Restrained vocal drama with delayed emotional release.",
    structure: "Long pressure-building intro, delayed vocal reveal, disciplined drop.",
    palette: "Dusty vocal fragment, clipped percussion, metallic bass bloom.",
    arc: [
      { id: "intro",    label: "Intro",            bars: "1–16",  energy: 1, status: "committed", note: "Dusty vocal fragment as atmosphere only. No hook." },
      { id: "build",    label: "Verse Lift",        bars: "17–32", energy: 3, status: "committed", note: "Percussion tightens. Hook still withheld." },
      { id: "pre",      label: "Pre-Drop Contrast", bars: "33–40", energy: 2, status: "gap",       note: "Needs contrast move — Contrast Room investigating." },
      { id: "drop",     label: "Drop",              bars: "41–56", energy: 5, status: "committed", note: "Hook fragments only — never fully opens." },
      { id: "late",     label: "Late Bloom",        bars: "57–72", energy: 4, status: "gap",       note: "Most complete vocal expression. Not yet resolved." },
      { id: "outro",    label: "Outro",             bars: "73–88", energy: 2, status: "open",      note: "Not started." },
    ],
  },
  memory: [
    "Avoid obvious euphoric EDM lift.",
    "Keep the vocal intimate and rationed.",
    "The sample should feel like a secret, not a hook spammed everywhere.",
    "Contrast should come from arrangement and space, not bigger drums alone.",
  ],
};

/* ─── Room data ─────────────────────────────────────────────── */

const rooms = [
  {
    id: "direction",
    name: "Direction Room",
    type: "Direction",
    status: "ready",
    objective: "Decide what this track naturally wants to become without flattening its tension.",
    scope: "Whole-track direction",
    constraints: ["Preserve mystery", "No festival uplift", "Keep the sample central"],
    recommendation: "Commit to a restrained vocal-led turn. The strongest future is more intimate, not louder.",
    branches: [
      {
        id: "dir-a",
        title: "Ghost Hook",
        headline: "Delay the vocal payoff and let the hook appear in fragments.",
        rationale: "Keeps tension alive while giving the song a stronger human center. Feels expensive and modern without chasing trend tropes.",
        effect: "Canonical lane tightens around restrained vocal drama and delayed emotional release.",
        positive: true,
      },
      {
        id: "dir-b",
        title: "Peak-Time Lift",
        headline: "Push toward a larger synth release and more obvious chorus framing.",
        rationale: "Immediately legible, but collapses the intrigue that makes the seed distinctive.",
        effect: "Canonical lane becomes broader and less ownable.",
        positive: false,
      },
    ],
  },
  {
    id: "contrast",
    name: "Contrast Room",
    type: "Contrast",
    status: "live",
    objective: "Find a non-obvious contrast move that resets listener attention before the drop.",
    scope: "Pre-drop tension and release",
    constraints: ["No full breakdown", "Keep kick authority", "One bold move only"],
    recommendation: "Use absence instead of impact inflation. A nearly dry vocal cut with filtered bass removal is the cleanest move.",
    branches: [
      {
        id: "con-a",
        title: "Air Gap",
        headline: "Strip low-end for two bars and expose a nearly dry vocal phrase.",
        rationale: "The track feels suddenly intimate, which makes the return hit harder without becoming obvious.",
        effect: "Sharpens the arrangement language and supports the restrained direction.",
        positive: true,
      },
      {
        id: "con-b",
        title: "Percussion Fold",
        headline: "Fold the drums into a syncopated half-time illusion before snapping back.",
        rationale: "Strong energy trick, but pulls attention toward technique rather than emotion.",
        effect: "Makes the track more athletic and less haunted.",
        positive: false,
      },
    ],
  },
  {
    id: "arrangement",
    name: "Arrangement Room",
    type: "Arrangement",
    status: "ready",
    objective: "Map a structure that protects suspense while still feeling playable and DJ-friendly.",
    scope: "Macro arrangement",
    constraints: ["Club-usable", "Late vocal arrival", "No dead air"],
    recommendation: "Push the vocal reveal past expectation, but let motif fragments surface earlier so the song still feels guided.",
    branches: [
      {
        id: "arr-a",
        title: "Late Bloom",
        headline: "Hold the full hook until after the second energy crest.",
        rationale: "Best match for the product thesis of controlled reveal and authorship through restraint.",
        effect: "Canonical structure becomes more patient and memorable.",
        positive: true,
      },
      {
        id: "arr-b",
        title: "Early Signal",
        headline: "Tease the full topline before minute one and return to it quickly.",
        rationale: "More accessible but loses room for tension and mystery.",
        effect: "Canonical structure becomes clearer but less characterful.",
        positive: false,
      },
    ],
  },
];

/* ─── State ─────────────────────────────────────────────────── */

let currentView = "bench";
let selectedRoomId = "direction";
let promotedBranchId = "dir-a";
let reviewFilter = "all";
let editingCanonical = false;
let historyCounter = 3;

const decisionHistory = [
  {
    id: 2,
    kind: "promotion",
    title: "Ghost Hook promoted",
    detail: "Direction Room branch promoted fully into the canonical song state.",
  },
  {
    id: 1,
    kind: "session",
    title: "Session started",
    detail: "Started from a dark sample-led seed. Three specialist rooms opened.",
  },
];

/* ─── DOM refs ──────────────────────────────────────────────── */

const benchView       = document.getElementById("benchView");
const roomView        = document.getElementById("roomView");
const reviewView      = document.getElementById("reviewView");
const roomRail        = document.getElementById("roomRail");
const memoryList      = document.getElementById("memoryList");
const historyList     = document.getElementById("historyList");
const canonicalSummaryEl = document.getElementById("canonicalSummary");
const sessionIntentEl = document.getElementById("sessionIntent");
const navButtons      = document.querySelectorAll(".nav-button");
const notification    = document.getElementById("notification");
const notifText       = document.getElementById("notificationText");
const notifAction     = document.getElementById("notificationAction");
const notifDismiss    = document.getElementById("notificationDismiss");
const spawnOverlay    = document.getElementById("spawnOverlay");
const openSpawnBtn    = document.getElementById("openSpawn");
const closeSpawnBtn   = document.getElementById("closeSpawn");
const spawnForm       = document.getElementById("spawnForm");

/* ─── Helpers ───────────────────────────────────────────────── */

function getSelectedRoom() {
  return rooms.find(r => r.id === selectedRoomId) ?? rooms[0];
}

function findBranch(branchId) {
  for (const room of rooms) {
    const branch = room.branches.find(b => b.id === branchId);
    if (branch) return { room, branch };
  }
  return null;
}

function pushHistory(kind, title, detail) {
  decisionHistory.unshift({ id: historyCounter++, kind, title, detail });
}

function getRoomStatusLabel(status) {
  const map = {
    live: "Working…",
    ready: "Ready to review",
    merged: "Merged",
    parked: "Parked",
    "needs input": "Needs input",
  };
  return map[status] ?? status;
}

/* ─── Notification ──────────────────────────────────────────── */

let notifTimeout = null;

function showNotification(message, roomId) {
  if (notifTimeout) clearTimeout(notifTimeout);
  notifText.textContent = message;
  notifAction.textContent = "Go to room →";
  notifAction.onclick = () => {
    if (roomId) {
      selectedRoomId = roomId;
      switchView("room");
    }
    hideNotification();
  };
  notification.classList.remove("hidden");
  notifTimeout = setTimeout(hideNotification, 8000);
}

function hideNotification() {
  notification.classList.add("hidden");
  if (notifTimeout) clearTimeout(notifTimeout);
}

notifDismiss.addEventListener("click", hideNotification);

/* ─── Agent simulation ──────────────────────────────────────── */

// Called when a new room is spawned or on init for any "live" room
function scheduleSimulation(roomId) {
  const delay = 6000 + Math.random() * 6000; // 6–12 seconds
  setTimeout(() => {
    const room = rooms.find(r => r.id === roomId);
    if (!room || room.status !== "live") return;
    room.status = "ready";
    showNotification(`${room.name} has results ready for review.`, roomId);
    renderRail();
    renderContextPanel();
  }, delay);
}

// Start simulation for the contrast room which begins as "live"
scheduleSimulation("contrast");

/* ─── Promote / merge logic ─────────────────────────────────── */

function promoteBranch(branchId, type) {
  const result = findBranch(branchId);
  if (!result) return;
  const { room, branch } = result;

  if (type === "promote") {
    promotedBranchId = branchId;
    session.canonical.summary = branch.headline;
    session.canonical.lane = branch.effect;
    room.status = "merged";
    pushHistory("promotion", `${branch.title} promoted`, `${room.name}: ${branch.effect}`);
    showNotification(`"${branch.title}" promoted to canonical song state.`);
  } else if (type === "concept") {
    session.memory.unshift(`Merged from ${room.name}: ${branch.title} — ${branch.headline}`);
    pushHistory("merge", `${branch.title} concept merged`, `Concept accepted without replacing canonical branch.`);
    showNotification(`"${branch.title}" merged as concept into session memory.`);
  } else if (type === "park") {
    room.status = "parked";
    pushHistory("save", `${branch.title} parked`, `${room.name} saved for later.`);
  }

  canonicalSummaryEl.textContent = session.canonical.summary;
  render();
}

/* ─── Render: Rail ──────────────────────────────────────────── */

function renderRail() {
  roomRail.innerHTML = "";
  rooms.forEach(room => {
    const btn = document.createElement("button");
    btn.className = `room-tile ${room.id === selectedRoomId ? "is-selected" : ""} ${room.status === "ready" ? "ready" : ""}`;
    btn.innerHTML = `
      <div class="room-tile-header">
        <h3>${room.name}</h3>
        <span class="status-pill ${room.status === "live" ? "live" : room.status === "ready" ? "ready" : room.status === "merged" ? "merged" : "parked"}">
          ${getRoomStatusLabel(room.status)}
        </span>
      </div>
      <p class="room-brief">${room.objective}</p>
    `;
    btn.addEventListener("click", () => {
      selectedRoomId = room.id;
      switchView("room");
    });
    roomRail.appendChild(btn);
  });
}

/* ─── Render: Context panel ─────────────────────────────────── */

function renderContextPanel() {
  memoryList.innerHTML = session.memory
    .map(item => `<li>${item}</li>`)
    .join("");

  historyList.innerHTML = decisionHistory
    .slice(0, 6)
    .map(item => `
      <div class="history-item ${item.kind}">
        <p class="h-kind">${item.kind}</p>
        <strong>${item.title}</strong>
        <p>${item.detail}</p>
      </div>
    `)
    .join("");
}

/* ─── Render: Bench ─────────────────────────────────────────── */

function renderBench() {
  const promotedResult = findBranch(promotedBranchId);
  const promotedLabel = promotedResult
    ? `"${promotedResult.branch.title}" from ${promotedResult.room.name}`
    : "None yet";

  benchView.innerHTML = `
    <div class="bench-layout">

      <!-- Left: Canonical state -->
      <div>
        <div class="hero-panel">
          <div class="panel-header">
            <div>
              <p class="eyebrow">Canonical Song State</p>
              <h3>What the track is right now</h3>
            </div>
            <button class="edit-toggle" id="editToggleBtn">
              ${editingCanonical ? "Cancel" : "Edit"}
            </button>
          </div>

          <!-- Display mode -->
          <div id="canonicalDisplay" style="${editingCanonical ? "display:none" : ""}">

            <!-- Seed strip -->
            <div class="canonical-seed-strip">
              <div class="seed-info">
                <span class="eyebrow">Seed</span>
                <strong>${session.seed.label}</strong>
                <span class="seed-meta">${session.seed.bpm} BPM · ${session.seed.key} · ${session.seed.character}</span>
              </div>
            </div>

            <!-- Direction + lane -->
            <div class="canonical-direction-block">
              <p class="canonical-direction-statement">"${session.canonical.summary}"</p>
              <p class="canonical-lane-line">${session.canonical.lane}</p>
            </div>

            <!-- Arc sections -->
            <div class="arc-section">
              <p class="eyebrow" style="margin-bottom:10px">Arc</p>
              <div class="arc-grid">
                ${session.canonical.arc.map(sec => `
                  <div class="arc-node arc-${sec.status}" title="${sec.note}">
                    <div class="arc-node-top">
                      <span class="arc-label">${sec.label}</span>
                      <span class="arc-bars">${sec.bars}</span>
                    </div>
                    <div class="arc-energy">
                      <span class="arc-fill" style="width:${sec.energy * 20}%"></span>
                    </div>
                    <p class="arc-note">${sec.note}</p>
                  </div>
                `).join("")}
              </div>
            </div>

            <!-- Palette + protected -->
            <div class="canonical-bottom-row">
              <div class="canonical-col">
                <p class="eyebrow">Palette</p>
                <p class="canonical-small">${session.canonical.palette}</p>
              </div>
              <div class="canonical-col">
                <p class="eyebrow">Protected</p>
                <div class="protected-chips">
                  ${session.protected.map(p => `<span class="protected-chip">${p}</span>`).join("")}
                </div>
              </div>
            </div>

            <!-- Last applied -->
            <div class="canonical-last-applied">
              <span class="meta-label">Last promoted</span>
              <strong>${promotedLabel}</strong>
            </div>

          </div>

          <!-- Edit mode -->
          <form id="canonicalEditForm" class="canonical-edit-form ${editingCanonical ? "is-open" : ""}">
            <div class="field">
              <label>Direction summary</label>
              <textarea name="summary" id="editSummary">${session.canonical.summary}</textarea>
            </div>
            <div class="field">
              <label>Lane</label>
              <textarea name="lane" id="editLane">${session.canonical.lane}</textarea>
            </div>
            <div class="field">
              <label>Structure</label>
              <textarea name="structure" id="editStructure">${session.canonical.structure}</textarea>
            </div>
            <div class="field">
              <label>Palette</label>
              <textarea name="palette" id="editPalette">${session.canonical.palette}</textarea>
            </div>
            <div class="hero-actions">
              <button class="cta-button" type="submit">Save changes</button>
              <button class="secondary-button" type="button" id="cancelEditBtn">Cancel</button>
            </div>
          </form>
        </div>

        <!-- Decision timeline -->
        <div class="panel" style="margin-top:18px">
          <div class="panel-header">
            <div>
              <p class="eyebrow">Decision Timeline</p>
              <h3>Recent moves</h3>
            </div>
          </div>
          <div class="timeline">
            ${decisionHistory.slice(0, 4).map(item => `
              <div class="timeline-item ${item.kind}">
                <p class="tl-kind">${item.kind}</p>
                <p class="tl-title">${item.title}</p>
                <p class="tl-detail">${item.detail}</p>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      <!-- Right: Spawn + queue preview -->
      <div class="bench-sidebar-stack">

        <div class="panel">
          <div class="panel-header">
            <div>
              <p class="eyebrow">Open a Room</p>
              <h3>Send off an investigation</h3>
            </div>
          </div>
          <form id="inlinespawnForm" class="spawn-inline-form">
            <div class="field">
              <label for="inlineRoomType">Type</label>
              <select id="inlineRoomType">
                <option value="Direction">Direction</option>
                <option value="Contrast">Contrast</option>
                <option value="Arrangement">Arrangement</option>
                <option value="Lyrics">Lyrics</option>
                <option value="Sound Palette">Sound Palette</option>
              </select>
            </div>
            <div class="field">
              <label for="inlineRoomObjective">What do you want to find out?</label>
              <textarea id="inlineRoomObjective" placeholder="Describe the question you want the room to investigate..."></textarea>
            </div>
            <button class="cta-button" type="submit">Open Room</button>
          </form>
        </div>

        <div class="panel">
          <div class="panel-header">
            <div>
              <p class="eyebrow">Review Queue</p>
              <h3>${rooms.reduce((n, r) => n + r.branches.length, 0)} branches waiting</h3>
            </div>
            <button class="secondary-button" data-switch-view="review">See all</button>
          </div>
          <div style="display:grid;gap:10px">
            ${rooms.flatMap(r => r.branches.map(b => ({ room: r, branch: b }))).slice(0, 4).map(({ room, branch }) => `
              <div class="review-card ${branch.id === promotedBranchId ? "is-promoted" : ""}">
                <div class="review-card-header">
                  <div>
                    <p class="eyebrow">${room.name}</p>
                    <h4>${branch.title}</h4>
                  </div>
                  ${branch.id === promotedBranchId ? '<span class="promoted-badge">✓ Promoted</span>' : ""}
                </div>
                <p class="review-headline">${branch.headline}</p>
                ${branch.id !== promotedBranchId ? `
                  <div class="review-actions">
                    <button class="promote-button" data-promote="${branch.id}" data-type="promote">Promote</button>
                    <button class="save-button" data-promote="${branch.id}" data-type="park">Park</button>
                  </div>
                ` : ""}
              </div>
            `).join("")}
          </div>
        </div>

      </div>
    </div>
  `;

  // Edit toggle
  document.getElementById("editToggleBtn").addEventListener("click", () => {
    editingCanonical = !editingCanonical;
    renderBench();
  });

  document.getElementById("cancelEditBtn")?.addEventListener("click", () => {
    editingCanonical = false;
    renderBench();
  });

  // Save canonical edits
  document.getElementById("canonicalEditForm")?.addEventListener("submit", e => {
    e.preventDefault();
    session.canonical.summary = document.getElementById("editSummary").value;
    session.canonical.lane    = document.getElementById("editLane").value;
    session.canonical.structure = document.getElementById("editStructure").value;
    session.canonical.palette  = document.getElementById("editPalette").value;
    canonicalSummaryEl.textContent = session.canonical.summary;
    pushHistory("edit", "Canonical state edited directly", "Producer updated canonical fields from main bench.");
    editingCanonical = false;
    renderBench();
    renderContextPanel();
  });

  // Inline spawn form
  document.getElementById("inlinespawnForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const type = document.getElementById("inlineRoomType").value;
    const objective = document.getElementById("inlineRoomObjective").value.trim();
    if (!objective) return;
    spawnRoom(type, objective);
  });

  // See all → review view
  benchView.querySelector("[data-switch-view='review']")?.addEventListener("click", () => {
    switchView("review");
  });

  // Quick promote buttons in queue preview
  benchView.querySelectorAll("[data-promote]").forEach(btn => {
    btn.addEventListener("click", () => {
      promoteBranch(btn.dataset.promote, btn.dataset.type);
    });
  });
}

/* ─── Render: Room detail ───────────────────────────────────── */

function renderRoom() {
  const room = getSelectedRoom();

  roomView.innerHTML = `
    <div class="room-detail-layout">

      <div class="panel">
        <div class="room-detail-header">
          <div>
            <p class="eyebrow">${room.type} Room</p>
            <h3>${room.name}</h3>
            <p class="room-objective">${room.objective}</p>
            <div class="constraints-row">
              ${room.constraints.map(c => `<span class="constraint-chip">${c}</span>`).join("")}
            </div>
          </div>
          <span class="status-pill ${room.status === "live" ? "live" : room.status === "ready" ? "ready" : room.status === "merged" ? "merged" : "parked"}">
            ${getRoomStatusLabel(room.status)}
          </span>
        </div>
      </div>

      ${room.status === "live" ? `
        <div class="panel" style="text-align:center;padding:40px 24px">
          <p class="eyebrow">Room is working</p>
          <p style="color:var(--muted);margin:8px 0 0;line-height:1.5">
            The room is investigating your brief. The status rail will update when results are ready.<br>
            <strong style="color:var(--ink)">Go back to your bench and keep working.</strong>
          </p>
          <div style="margin-top:20px;display:flex;justify-content:center">
            <span class="status-pill live" style="font-size:0.85rem;padding:8px 16px">Working on it…</span>
          </div>
        </div>
      ` : `
        <div class="room-recommendation">
          <p class="eyebrow">Room recommendation</p>
          <p>${room.recommendation}</p>
        </div>

        <div>
          <p class="eyebrow" style="margin-bottom:14px">Branches — choose what to do with each</p>
          <div class="branches-grid">
            ${room.branches.map(branch => `
              <div class="branch-card ${branch.id === promotedBranchId ? "is-promoted" : ""}">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
                  <h4>${branch.title}</h4>
                  ${branch.id === promotedBranchId ? '<span class="promoted-badge">✓ Promoted</span>' : ""}
                </div>
                <p class="branch-headline">"${branch.headline}"</p>
                <p class="branch-rationale">${branch.rationale}</p>
                <p class="branch-effect ${branch.positive ? "" : "negative"}">
                  ${branch.positive ? "↑" : "↓"} ${branch.effect}
                </p>
                ${branch.id !== promotedBranchId ? `
                  <div class="branch-actions">
                    <button class="promote-button" data-promote="${branch.id}" data-type="promote">Promote fully</button>
                    <button class="secondary-button" data-promote="${branch.id}" data-type="concept">Merge concept</button>
                    <button class="save-button" data-promote="${branch.id}" data-type="park">Park</button>
                  </div>
                ` : `
                  <div class="branch-actions">
                    <span style="font-size:0.82rem;color:var(--signal)">This branch is currently in the canonical state.</span>
                  </div>
                `}
              </div>
            `).join("")}
          </div>
        </div>
      `}
    </div>
  `;

  roomView.querySelectorAll("[data-promote]").forEach(btn => {
    btn.addEventListener("click", () => {
      promoteBranch(btn.dataset.promote, btn.dataset.type);
    });
  });
}

/* ─── Render: Review queue ──────────────────────────────────── */

function renderReview() {
  const allBranches = rooms.flatMap(r =>
    r.branches.map(b => ({ room: r, branch: b }))
  );

  const filtered = reviewFilter === "all"
    ? allBranches
    : reviewFilter === "promoted"
      ? allBranches.filter(({ branch }) => branch.id === promotedBranchId)
      : allBranches.filter(({ room }) => room.status === reviewFilter);

  reviewView.innerHTML = `
    <div class="review-layout">
      <div class="panel">
        <div class="panel-header">
          <div>
            <p class="eyebrow">Review Queue</p>
            <h3>All branches across active rooms</h3>
          </div>
          <span class="status-pill">${allBranches.length} total</span>
        </div>

        <div class="review-filter-row">
          ${["all", "ready", "live", "promoted"].map(f => `
            <button class="filter-btn ${reviewFilter === f ? "is-active" : ""}" data-filter="${f}">
              ${f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          `).join("")}
        </div>
      </div>

      <div class="review-stack">
        ${filtered.length === 0 ? `<p style="color:var(--muted);padding:20px">No branches match this filter.</p>` : ""}
        ${filtered.map(({ room, branch }) => `
          <div class="review-card ${branch.id === promotedBranchId ? "is-promoted" : ""}">
            <div class="review-card-header">
              <div>
                <p class="eyebrow">${room.name} · ${room.type}</p>
                <h4>${branch.title}</h4>
              </div>
              ${branch.id === promotedBranchId ? '<span class="promoted-badge">✓ Promoted</span>' : `
                <span class="status-pill ${room.status === "live" ? "live" : room.status === "ready" ? "ready" : "merged"}">
                  ${getRoomStatusLabel(room.status)}
                </span>
              `}
            </div>
            <p class="review-headline">"${branch.headline}"</p>
            <p style="font-size:0.82rem;color:var(--muted);line-height:1.4;margin:0">${branch.rationale}</p>
            ${branch.id !== promotedBranchId ? `
              <div class="review-actions">
                <button class="promote-button" data-promote="${branch.id}" data-type="promote">Promote fully</button>
                <button class="secondary-button" data-promote="${branch.id}" data-type="concept">Merge concept</button>
                <button class="save-button" data-promote="${branch.id}" data-type="park">Park</button>
              </div>
            ` : ""}
          </div>
        `).join("")}
      </div>
    </div>
  `;

  reviewView.querySelectorAll("[data-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      reviewFilter = btn.dataset.filter;
      renderReview();
    });
  });

  reviewView.querySelectorAll("[data-promote]").forEach(btn => {
    btn.addEventListener("click", () => {
      promoteBranch(btn.dataset.promote, btn.dataset.type);
    });
  });
}

/* ─── Spawn room ────────────────────────────────────────────── */

let roomCounter = rooms.length + 1;

function spawnRoom(type, objective) {
  const id = `room-${roomCounter++}`;
  const newRoom = {
    id,
    name: `${type} Room`,
    type,
    status: "live",
    objective,
    scope: type,
    constraints: [],
    recommendation: "Awaiting results…",
    branches: [
      {
        id: `${id}-a`,
        title: `${type} Branch A`,
        headline: `First ${type.toLowerCase()} direction based on the brief.`,
        rationale: `Generated from objective: "${objective}". Strongest candidate aligned with current session intent.`,
        effect: `Would tighten the canonical direction around: ${objective.slice(0, 60)}…`,
        positive: true,
      },
      {
        id: `${id}-b`,
        title: `${type} Branch B`,
        headline: `A more oppositional ${type.toLowerCase()} move to challenge the obvious read.`,
        rationale: `Contrast branch — designed to surface the less expected direction.`,
        effect: `Would broaden the session and preserve creative optionality.`,
        positive: false,
      },
    ],
  };

  rooms.push(newRoom);
  selectedRoomId = id;
  pushHistory("spawn", `${type} Room opened`, `Brief: ${objective.slice(0, 80)}`);
  scheduleSimulation(id);
  render();
  switchView("bench");
}

/* ─── Spawn overlay ─────────────────────────────────────────── */

openSpawnBtn.addEventListener("click", () => {
  spawnOverlay.classList.remove("hidden");
});

closeSpawnBtn.addEventListener("click", () => {
  spawnOverlay.classList.add("hidden");
});

spawnOverlay.addEventListener("click", e => {
  if (e.target === spawnOverlay) spawnOverlay.classList.add("hidden");
});

spawnForm.addEventListener("submit", e => {
  e.preventDefault();
  const type = document.getElementById("roomType").value;
  const objective = document.getElementById("roomObjective").value.trim();
  if (!objective) return;
  spawnOverlay.classList.add("hidden");
  spawnForm.reset();
  spawnRoom(type, objective);
});

/* ─── View switching ────────────────────────────────────────── */

function switchView(view) {
  currentView = view;
  syncNav();
  render();
}

function syncNav() {
  navButtons.forEach(btn => {
    btn.classList.toggle("is-active", btn.dataset.view === currentView);
  });
  [benchView, roomView, reviewView].forEach(panel => panel.classList.remove("is-visible"));
  const panels = { bench: benchView, room: roomView, review: reviewView };
  panels[currentView]?.classList.add("is-visible");
}

navButtons.forEach(btn => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

/* ─── Main render ───────────────────────────────────────────── */

function render() {
  renderRail();
  renderContextPanel();
  if (currentView === "bench")  renderBench();
  if (currentView === "room")   renderRoom();
  if (currentView === "review") renderReview();
}

render();
