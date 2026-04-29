/* ─── Session data ───────────────────────────────────────────── */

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
      { id: "verse",  label: "Verse",      bars: "17–32", energy: 3, status: "committed", note: "Percussion tightens. Hook still withheld. Arrangement is tight." },
      { id: "pre",    label: "Pre-Drop",   bars: "33–40", energy: 2, status: "gap",       note: "Needs a contrast move — resets listener attention without killing tension." },
      { id: "drop",   label: "Drop",       bars: "41–56", energy: 5, status: "committed", note: "Hook fragments only. Never fully opens. Kick authority holds." },
      { id: "bloom",  label: "Late Bloom", bars: "57–72", energy: 4, status: "gap",       note: "Most complete vocal expression — the payoff moment. Not yet resolved." },
      { id: "outro",  label: "Outro",      bars: "73–88", energy: 1, status: "open",      note: "Not started. No direction set for this section." },
    ],
  },
  memory: [
    "Avoid obvious euphoric EDM lift.",
    "Keep the vocal intimate and rationed.",
    "The sample should feel like a secret, not a hook repeated everywhere.",
    "Contrast should come from arrangement and space, not just bigger drums.",
  ],
};

/* ─── Rooms ──────────────────────────────────────────────────── */

const rooms = [
  {
    id: "direction",
    name: "Direction",
    type: "Direction",
    sectionId: "intro",
    parentRoomId: null,
    status: "ready",
    objective: "Decide what this track naturally wants to become without flattening its tension.",
    constraints: ["Preserve mystery", "No festival uplift", "Keep the sample central"],
    recommendation: "Commit to a restrained vocal-led turn. The strongest future is more intimate, not louder.",
    pushback: false,
    pushbackMessage: null,
    workingSteps: ["Reading session intent", "Analysing seed character", "Mapping possible directions", "Generating branches"],
    branches: [
      {
        id: "dir-a",
        title: "Ghost Hook",
        headline: "Delay the vocal payoff and let the hook appear in fragments.",
        rationale: "Keeps tension alive while giving the song a stronger human centre. Feels expensive and modern without chasing trend tropes.",
        musicalChanges: ["Vocal fragment enters bar 3", "Hook withheld past 60%", "Low-end anchors full weight"],
        effect: "Tightens canonical lane around restrained vocal drama and delayed emotional release.",
        positive: true,
      },
      {
        id: "dir-b",
        title: "Peak-Time Lift",
        headline: "Push toward a larger synth release and a more obvious chorus framing.",
        rationale: "Immediately legible, but collapses the intrigue that makes the seed distinctive. The sample becomes decoration, not identity.",
        musicalChanges: ["Synth pad introduced bar 8", "Full hook unlocks bar 16", "Kick density doubles at drop"],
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
    parentRoomId: null,
    status: "live",
    objective: "Find a non-obvious contrast move that resets listener attention before the drop.",
    constraints: ["No full breakdown", "Keep kick authority", "One bold move only"],
    recommendation: "Use absence instead of impact inflation.",
    pushback: true,
    pushbackMessage: "The 'keep kick authority' constraint is too restrictive for genuine contrast. Both branches below are credible moves — but with this limitation, neither creates the full reset this Pre-Drop needs. Consider loosening this one constraint before rerunning, or this moment will always feel like a minor variation rather than a real turn.",
    workingSteps: ["Reading arc gap at Pre-Drop", "Evaluating tension state", "Testing contrast approaches", "Generating branches"],
    iterationCount: 2,
    iterationMax: 3,
    iterationPhase: "Evaluating quality (Critic pass)",
    branches: [
      {
        id: "con-a",
        title: "Air Gap",
        headline: "Strip the low-end for two bars and expose a nearly dry vocal phrase.",
        rationale: "The track feels suddenly intimate. Makes the return hit harder without becoming obvious. The absence does the work.",
        musicalChanges: ["Sub-bass removed bars 33–34", "Dry vocal exposed 2 bars", "Reverb tail isolated", "Kick authority maintained"],
        effect: "Sharpens arrangement language and directly fills the Pre-Drop arc gap.",
        positive: true,
      },
      {
        id: "con-b",
        title: "Percussion Fold",
        headline: "Fold the drums into a syncopated half-time feel before snapping back.",
        rationale: "Strong energy trick, but pulls attention toward technique rather than emotion. The track becomes more athletic and less haunted.",
        musicalChanges: ["Hi-hat pattern halved", "Ghost snare syncopated +16th", "Full snap-back bar 40"],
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
    parentRoomId: "direction",
    status: "ready",
    objective: "Map a structure that protects suspense while still feeling playable and DJ-friendly.",
    constraints: ["Club-usable", "Late vocal arrival", "No dead air"],
    recommendation: "Push the vocal reveal past expectation, but let motif fragments surface earlier to signal what's coming.",
    pushback: false,
    pushbackMessage: null,
    workingSteps: ["Reading canonical arc", "Modelling DJ-friendly pacing", "Testing structural paths", "Generating branches"],
    branches: [
      {
        id: "arr-a",
        title: "Late Bloom",
        headline: "Hold the full hook until after the second energy crest.",
        rationale: "Best match for the controlled reveal philosophy. Rare enough to be memorable in a DJ set. Pays off the patience the track asks for.",
        musicalChanges: ["Full vocal first appears bar 57", "Harmonic density increases bar 61", "Sample loop extends +4 bars"],
        effect: "Fills the Late Bloom arc gap. Canonical structure becomes patient and distinctive.",
        positive: true,
      },
      {
        id: "arr-b",
        title: "Early Signal",
        headline: "Tease the full topline before minute one and return to it quickly.",
        rationale: "More accessible but loses the room for tension. The mystery is sacrificed for clarity.",
        musicalChanges: ["Vocal teased from bar 20", "Hook repeated 3× before drop", "Tension resolves bar 48"],
        effect: "Canonical structure becomes clearer but less characterful.",
        positive: false,
      },
    ],
  },
];

/* ─── State ──────────────────────────────────────────────────── */

let selectedRoomId  = null;
let selectedSectionId = "pre";
let promotedBranchId  = "dir-a";
let previewBranchId   = null;
let chainFromBranchId = null;
let historyCounter = 3;
let roomCounter    = rooms.length + 1;
let readyRoomCount = 2; // direction + arrangement start ready

const decisionHistory = [
  { id: 2, kind: "promotion", title: "Ghost Hook promoted",  detail: "Direction Room: canonical direction set to restrained vocal-led, delayed payoff approach." },
  { id: 1, kind: "session",   title: "Session started",      detail: "Three specialist rooms opened on Glass Alley seed." },
];

/* ─── DOM refs ───────────────────────────────────────────────── */

const canonicalPane  = document.getElementById("canonicalPane");
const activePane     = document.getElementById("activePane");
const roomStripEl    = document.getElementById("roomStrip");
const notification   = document.getElementById("notification");
const notifText      = document.getElementById("notifText");
const notifBadge     = document.getElementById("notifBadge");
const notifGo        = document.getElementById("notifGo");
const notifClose     = document.getElementById("notifClose");
const spawnOverlay   = document.getElementById("spawnOverlay");
const memoryOverlay  = document.getElementById("memoryOverlay");
const intentOverlay  = document.getElementById("intentOverlay");
const spawnForm      = document.getElementById("spawnForm");
const roomSectionEl  = document.getElementById("roomSection");
const chainContextRow   = document.getElementById("chainContextRow");
const chainContextLabel = document.getElementById("chainContextLabel");

/* ─── Utilities ──────────────────────────────────────────────── */

function getSection(id) {
  return session.canonical.arc.find(s => s.id === id);
}

function getRoomsForSection(sectionId) {
  return rooms.filter(r => r.sectionId === sectionId);
}

function getAllProposalsForSection(sectionId) {
  return rooms.flatMap(room =>
    room.sectionId === sectionId
      ? room.branches.map(b => ({ ...b, room }))
      : []
  );
}

function getBranchById(branchId) {
  for (const r of rooms) {
    const b = r.branches.find(b => b.id === branchId);
    if (b) return { branch: b, room: r };
  }
  return null;
}

function getRoomById(id) {
  return rooms.find(r => r.id === id);
}

function getSongHealth() {
  const arc = session.canonical.arc;
  const committed = arc.filter(s => s.status === "committed").length;
  const gaps      = arc.filter(s => s.status === "gap").length;
  const open      = arc.filter(s => s.status === "open").length;
  return { committed, gaps, open, total: arc.length, pct: Math.round(committed / arc.length * 100) };
}

function fillSectionSelect() {
  roomSectionEl.innerHTML = session.canonical.arc
    .map(s => `<option value="${s.id}">${s.label} (${s.bars})${s.status === "gap" ? " — gap" : s.status === "open" ? " — open" : ""}</option>`)
    .join("");
  roomSectionEl.value = selectedSectionId;
}

/* ─── Notification ───────────────────────────────────────────── */

let notifTimer = null;

function showNotification(msg, roomId, readyCount) {
  if (notifTimer) clearTimeout(notifTimer);
  notifText.textContent = msg;
  notifGo.textContent = "Review now →";
  notifGo.onclick = () => { if (roomId) selectRoom(roomId); hideNotification(); };

  if (readyCount && readyCount > 1) {
    notifBadge.textContent = `${readyCount} rooms ready`;
    notifBadge.classList.remove("hidden");
  } else {
    notifBadge.classList.add("hidden");
  }

  notification.classList.remove("hidden");
  notifTimer = setTimeout(hideNotification, 10000);
}

function hideNotification() { notification.classList.add("hidden"); }

notifClose.addEventListener("click", hideNotification);

/* ─── Simulation ─────────────────────────────────────────────── */

function scheduleSimulation(roomId) {
  const room = getRoomById(roomId);
  if (!room) return;
  room.startedAt = Date.now();
  const delay = 5000 + Math.random() * 7000;
  room._delay = delay;

  setTimeout(() => {
    if (!room || room.status !== "live") return;
    room.status = "ready";
    readyRoomCount = rooms.filter(r => r.status === "ready").length;
    const msg = readyRoomCount > 1
      ? `${room.name} Room has results ready.`
      : `${room.name} Room has results ready.`;
    showNotification(msg, roomId, readyRoomCount);
    renderRoomStrip();
    if (selectedRoomId === roomId) renderActivePane();
  }, delay);
}

scheduleSimulation("contrast");

/* ─── Promote / merge logic ──────────────────────────────────── */

function promoteBranch(branchId, type) {
  const found = getBranchById(branchId);
  if (!found) return;
  const { branch, room } = found;

  clearPreview();

  if (type === "promote") {
    promotedBranchId = branchId;
    session.canonical.direction = branch.headline;
    session.canonical.lane = branch.effect;
    room.status = "merged";
    const sec = getSection(room.sectionId);
    if (sec) {
      sec.status = "committed";
      sec.note = `${room.name} Room committed: ${branch.headline}`;
    }
    decisionHistory.unshift({
      id: historyCounter++,
      kind: "promotion",
      title: `${branch.title} promoted`,
      detail: `${room.name} Room: ${branch.effect}`,
    });
    showNotification(`"${branch.title}" promoted to canonical state.`);
    flashCanonical();
  } else if (type === "concept") {
    session.memory.unshift(`From ${room.name} Room: ${branch.title} — ${branch.headline}`);
    const sec = getSection(room.sectionId);
    if (sec && sec.status === "open") sec.status = "gap";
    if (sec) sec.note = `Concept from ${room.name} Room: ${branch.headline}`;
    decisionHistory.unshift({
      id: historyCounter++,
      kind: "concept",
      title: `${branch.title} concept merged`,
      detail: "Concept added to session memory without replacing canonical direction.",
    });
    showNotification(`"${branch.title}" merged into session memory.`);
  } else if (type === "park") {
    room.status = "parked";
    decisionHistory.unshift({
      id: historyCounter++,
      kind: "park",
      title: `${branch.title} parked`,
      detail: `${room.name} Room parked for later review.`,
    });
    showNotification(`"${branch.title}" parked.`);
  }

  renderAll();
}

/* ─── Chain ──────────────────────────────────────────────────── */

function chainBranch(branchId) {
  const found = getBranchById(branchId);
  if (!found) return;
  const { branch, room } = found;
  chainFromBranchId = branchId;
  chainContextLabel.textContent = `"${branch.title}" from ${room.name} Room — ${branch.headline}`;
  chainContextRow.classList.remove("hidden");
  document.getElementById("roomObjective").value =
    `Develop "${branch.title}" further: ${branch.headline}`;
  if (room.sectionId) {
    fillSectionSelect();
    roomSectionEl.value = room.sectionId;
  }
  spawnOverlay.classList.remove("hidden");
}

/* ─── Preview ────────────────────────────────────────────────── */

function previewBranch(branchId) {
  if (previewBranchId === branchId) {
    clearPreview();
    return;
  }
  previewBranchId = branchId;
  renderCanonical();
  renderActivePane();
}

function clearPreview() {
  if (!previewBranchId) return;
  previewBranchId = null;
  renderCanonical();
  renderActivePane();
}

/* ─── Flash ──────────────────────────────────────────────────── */

function flashCanonical() {
  canonicalPane.classList.remove("flash");
  void canonicalPane.offsetWidth;
  canonicalPane.classList.add("flash");
  setTimeout(() => canonicalPane.classList.remove("flash"), 800);
}

/* ─── Render: canonical pane ─────────────────────────────────── */

function renderCanonical() {
  const arc    = session.canonical.arc;
  const health = getSongHealth();
  const pvBranch = previewBranchId ? getBranchById(previewBranchId) : null;
  const isPreview = !!pvBranch;
  const previewRoom = pvBranch?.room;

  canonicalPane.classList.toggle("previewing", isPreview);

  const directionHTML = isPreview
    ? `<div class="direction-block is-preview">
        <div class="preview-pill-row">
          <span class="preview-pill">Preview</span>
          <span class="preview-from">← ${pvBranch.branch.title}</span>
        </div>
        <p class="direction-statement">"${pvBranch.branch.headline}"</p>
        <p class="direction-lane">${pvBranch.branch.effect}</p>
      </div>`
    : `<div class="direction-block">
        <p class="c-section-title">Canonical direction</p>
        <p class="direction-statement">"${session.canonical.direction}"</p>
        <p class="direction-lane">${session.canonical.lane}</p>
      </div>`;

  canonicalPane.innerHTML = `
    <!-- Health bar -->
    <div class="song-health">
      <div class="health-track"><div class="health-fill" style="width:${health.pct}%"></div></div>
      <span class="health-label">${health.committed}/${health.total} committed</span>
      ${health.gaps ? `<span class="health-gaps">${health.gaps} gap${health.gaps > 1 ? "s" : ""}</span>` : ""}
    </div>

    <!-- Seed -->
    <div class="seed-block">
      <p class="c-section-title">Seed</p>
      <p class="seed-name">${session.seed.label}</p>
      <div class="seed-tags">
        ${session.seed.tags.map(t => `<span class="seed-tag">${t}</span>`).join("")}
      </div>
    </div>

    <!-- Direction -->
    ${directionHTML}

    <!-- Arc -->
    <div class="arc-block">
      <p class="arc-section-label">Arc</p>
      <div class="arc-viz">
        ${arc.map(sec => {
          const proposals = getRoomsForSection(sec.id);
          const isPreviewTarget = isPreview && previewRoom?.sectionId === sec.id;
          const hasReady = proposals.some(r => r.status === "ready");
          return `
            <button
              class="arc-col ${sec.id === selectedSectionId ? "active" : ""} ${isPreviewTarget ? "preview-target" : ""}"
              data-section="${sec.id}"
            >
              <div class="arc-bar-wrap">
                ${proposals.length > 0
                  ? `<div class="arc-badge">${proposals.length} ${proposals.length === 1 ? "room" : "rooms"}</div>`
                  : ""}
                <div class="arc-tooltip">${sec.note}</div>
                <div class="arc-bar ${sec.status}" style="height:${Math.max(sec.energy * 14, 6)}px"></div>
              </div>
              <span class="arc-col-label">${sec.label}</span>
            </button>
          `;
        }).join("")}
      </div>
      <div class="arc-legend">
        <div class="arc-legend-item"><div class="arc-legend-dot committed"></div> Committed</div>
        <div class="arc-legend-item"><div class="arc-legend-dot gap"></div> Gap</div>
        <div class="arc-legend-item"><div class="arc-legend-dot open"></div> Open</div>
      </div>
    </div>

    <!-- Section focus -->
    <div class="arc-section-focus">${renderSectionFocusCard()}</div>

    <!-- Protected -->
    <div class="protected-block">
      <p class="c-section-title">Protected</p>
      <ul class="protected-list">
        ${session.protected.map(p => `<li>${p}</li>`).join("")}
      </ul>
    </div>

    ${isPreview ? `
      <div class="preview-bar">
        <div class="preview-bar-info">
          <p class="preview-bar-title">${pvBranch.branch.title} — if promoted</p>
          <div class="change-tags">
            ${pvBranch.branch.musicalChanges.map(c => `<span class="change-tag">${c}</span>`).join("")}
          </div>
        </div>
        <div class="preview-bar-actions">
          <button class="btn-promote" data-id="${previewBranchId}" data-type="promote">Promote ↑</button>
          <button class="btn-secondary" id="clearPreviewBtn">Clear</button>
        </div>
      </div>
    ` : ""}
  `;

  canonicalPane.querySelectorAll("[data-section]").forEach(btn =>
    btn.addEventListener("click", () => focusSection(btn.dataset.section))
  );
  canonicalPane.querySelectorAll("[data-linked-room]").forEach(btn =>
    btn.addEventListener("click", () => selectRoom(btn.dataset.linkedRoom))
  );
  canonicalPane.querySelectorAll("[data-action='open-room-from-section']").forEach(btn =>
    btn.addEventListener("click", () => openSpawnForSection(selectedSectionId))
  );
  canonicalPane.querySelectorAll("[data-action='view-proposals']").forEach(btn =>
    btn.addEventListener("click", () => renderSectionProposals(btn.dataset.section))
  );
  if (isPreview) {
    const promoteBtn = canonicalPane.querySelector(".preview-bar-actions .btn-promote");
    if (promoteBtn) promoteBtn.addEventListener("click", () => promoteBranch(promoteBtn.dataset.id, promoteBtn.dataset.type));
    const clearBtn = canonicalPane.querySelector("#clearPreviewBtn");
    if (clearBtn) clearBtn.addEventListener("click", clearPreview);
  }
}

function renderSectionFocusCard() {
  const sec = getSection(selectedSectionId);
  if (!sec) return "";
  const linkedRooms  = getRoomsForSection(selectedSectionId);
  const proposals    = getAllProposalsForSection(selectedSectionId);
  const hasReady     = linkedRooms.some(r => r.status === "ready");

  const urgencyMsg = sec.status === "gap"
    ? `This section has no committed direction. It needs a decision before the track can resolve.`
    : null;

  return `
    <div class="section-focus-card status-${sec.status}">
      <p class="c-section-title">Selected section</p>
      <div class="section-focus-header">
        <div>
          <p class="section-focus-name">${sec.label}</p>
          <p class="section-focus-meta">${sec.bars} · energy ${sec.energy}/5</p>
        </div>
        <span class="section-focus-status ${sec.status}">${sec.status}</span>
      </div>
      <p class="section-focus-note">${sec.note}</p>
      ${urgencyMsg ? `<p class="gap-urgency">${urgencyMsg}</p>` : ""}
      ${linkedRooms.length ? `
        <div class="section-room-links">
          ${linkedRooms.map(r => `
            <button class="section-room-link ${r.status === "ready" ? "has-ready" : ""}" data-linked-room="${r.id}">
              ${r.name} Room · ${r.status}
            </button>
          `).join("")}
          ${proposals.length > 1 ? `
            <button class="proposals-link-btn" data-action="view-proposals" data-section="${sec.id}">
              View all ${proposals.length} proposals
            </button>
          ` : ""}
        </div>
      ` : `<p class="section-focus-empty">No room attached to this section yet.</p>`}
      <div class="section-focus-actions">
        <button class="btn-secondary" data-action="open-room-from-section">Open room for ${sec.label}</button>
      </div>
    </div>
  `;
}

/* ─── Render: room strip ─────────────────────────────────────── */

function renderRoomStrip() {
  roomStripEl.innerHTML = rooms.map(room => {
    const parent = room.parentRoomId ? getRoomById(room.parentRoomId) : null;
    return `
      <button
        class="strip-room ${room.status} ${room.id === selectedRoomId ? "active" : ""}"
        data-room="${room.id}"
      >
        <span class="strip-dot ${room.status}"></span>
        ${room.name}
        ${parent ? `<span class="strip-lineage">← ${parent.name}</span>` : ""}
      </button>
    `;
  }).join("");

  roomStripEl.querySelectorAll("[data-room]").forEach(btn =>
    btn.addEventListener("click", () => selectRoom(btn.dataset.room))
  );
}

/* ─── Render: active pane router ─────────────────────────────── */

function renderActivePane() {
  if (!selectedRoomId) { renderOverview(); return; }
  const room = getRoomById(selectedRoomId);
  if (!room) { renderOverview(); return; }
  if (room.status === "live") {
    renderWorkingState(room);
  } else {
    renderRoomDetail(room);
  }
}

/* ─── Render: overview ───────────────────────────────────────── */

function renderOverview() {
  const health = getSongHealth();
  const unresolved = session.canonical.arc.filter(s => s.status !== "committed");
  const readyRooms = rooms.filter(r => r.status === "ready");

  activePane.innerHTML = `
    <div class="overview">
      <div class="overview-session-health">
        <h2 class="health-headline">${health.pct < 50 ? "Still taking shape." : health.pct < 84 ? "Getting there." : "Nearly locked."}</h2>
        <div class="health-row">
          <div class="health-track-lg"><div class="health-fill-lg" style="width:${health.pct}%"></div></div>
          <span class="health-stat">${health.committed} of ${health.total} sections committed</span>
        </div>
        ${health.gaps ? `<p style="font-size:0.78rem;color:var(--warn);margin:0">${health.gaps} section${health.gaps > 1 ? "s" : ""} need a decision before this track can resolve.</p>` : ""}
      </div>

      ${unresolved.length ? `
        <div>
          <p class="attention-title">Sections needing attention</p>
          <div class="attention-list">
            ${unresolved.map(sec => `
              <div class="attention-item ${sec.status}" data-focus-section="${sec.id}">
                <span class="attention-dot ${sec.status}"></span>
                <div class="attention-info">
                  <p class="attention-name">${sec.label} · ${sec.bars}</p>
                  <p class="attention-note">${sec.note}</p>
                </div>
                <span class="attention-cta">${sec.status === "gap" ? "Resolve →" : "Explore →"}</span>
              </div>
            `).join("")}
          </div>
        </div>
      ` : ""}

      <div>
        <p class="rooms-title">Active rooms</p>
        <div style="display:grid;gap:8px">
          ${rooms.map(room => {
            const sec = getSection(room.sectionId);
            return `
              <div class="overview-room-card ${room.status === "ready" ? "ready" : ""}" data-room="${room.id}">
                <span class="strip-dot ${room.status}"></span>
                <div class="overview-room-info">
                  <p class="overview-room-name">${room.name} Room</p>
                  <p class="overview-room-objective">${room.objective}</p>
                  <p class="overview-room-section">Attached to ${sec?.label || "session-wide"} · ${sec?.bars || ""}</p>
                </div>
                <span class="overview-room-status">${room.status === "ready" ? "Ready →" : room.status === "live" ? "Working…" : room.status}</span>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    </div>
  `;

  activePane.querySelectorAll("[data-focus-section]").forEach(el =>
    el.addEventListener("click", () => focusSection(el.dataset.focusSection))
  );
  activePane.querySelectorAll("[data-room]").forEach(el =>
    el.addEventListener("click", () => selectRoom(el.dataset.room))
  );
}

/* ─── Render: working state ──────────────────────────────────── */

function renderWorkingState(room) {
  const totalSteps = room.workingSteps.length;
  const elapsed    = Date.now() - (room.startedAt || Date.now());
  const progress   = Math.min(elapsed / (room._delay || 10000), 0.95);
  const activeStep = Math.min(Math.floor(progress * totalSteps), totalSteps - 1);

  const iterMax   = room.iterationMax || 3;
  const iterDone  = room.iterationCount ? room.iterationCount - 1 : Math.floor(progress * iterMax);
  const iterPhase = iterDone >= iterMax - 1
    ? "Refining top results"
    : iterDone === 1
      ? (room.iterationPhase || "Evaluating quality (Critic pass)")
      : "Generating candidates";

  const sec = getSection(room.sectionId);

  activePane.innerHTML = `
    <div class="room-detail">
      <div class="room-detail-header">
        <p class="label">${room.type} Room · Working</p>
        <h2>${room.objective}</h2>
        <p class="room-objective-text">Attached to ${sec?.label || "session-wide"} in the canonical progression.</p>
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

        <div class="iteration-row">
          <div class="iteration-dots">
            ${Array.from({ length: iterMax }, (_, i) => `
              <span class="iter-dot ${i < iterDone ? "done" : i === iterDone ? "active" : ""}"></span>
            `).join("")}
          </div>
          <div class="iteration-info">
            <p class="iteration-phase">${iterPhase}</p>
            <p class="iteration-label">Iteration ${Math.min(iterDone + 1, iterMax)} of ${iterMax}</p>
          </div>
        </div>

        <div class="working-cta">
          <p><strong>Go back to your bench.</strong> The room strip turns green when results are ready. Keep working on something else while this runs.</p>
        </div>
      </div>
    </div>
  `;
}

/* ─── Render: room detail ────────────────────────────────────── */

function renderRoomDetail(room) {
  const parent = room.parentRoomId ? getRoomById(room.parentRoomId) : null;
  const sec    = getSection(room.sectionId);

  activePane.innerHTML = `
    <div class="room-detail">

      <div class="room-detail-header">
        ${parent ? `<div class="lineage-tag">← chained from ${parent.name} Room</div>` : ""}
        <p class="label">${room.type} Room · ${room.status === "merged" ? "Merged" : "Ready for review"}</p>
        <h2>${room.objective}</h2>
        <p class="room-objective-text">Attached to ${sec?.label || "session-wide"} in the canonical progression (${sec?.bars || ""}).</p>
        <div class="room-constraint-row">
          ${room.constraints.map(c => `<span class="constraint-tag">${c}</span>`).join("")}
        </div>
      </div>

      ${room.pushback && room.pushbackMessage ? `
        <div class="pushback-banner">
          <p class="pushback-label">Agent pushback</p>
          <p class="pushback-text">${room.pushbackMessage}</p>
        </div>
      ` : `
        <div class="room-recommendation">
          <p class="c-section-title">Room recommendation</p>
          <p>${room.recommendation}</p>
        </div>
      `}

      <div>
        <p class="branches-heading">Branches — what to do with each one</p>
        <div class="branches-grid">
          ${room.branches.map(branch => {
            const isPromoted   = branch.id === promotedBranchId;
            const isPreviewing = branch.id === previewBranchId;
            return `
              <div class="branch-card ${isPromoted ? "is-live" : ""} ${isPreviewing ? "is-previewing" : ""}">
                <div class="branch-card-header">
                  <h3 class="branch-title">${branch.title}</h3>
                  ${isPromoted ? '<span class="promoted-badge">✓ In canonical state</span>' : ""}
                </div>
                <p class="branch-headline">"${branch.headline}"</p>
                <p class="branch-rationale">${branch.rationale}</p>
                <div class="change-tags">
                  ${branch.musicalChanges.map(c => `<span class="change-tag">${c}</span>`).join("")}
                </div>
                <p class="branch-effect ${branch.positive ? "positive" : "negative"}">
                  ${branch.positive ? "↑" : "↓"} ${branch.effect}
                </p>
                ${isPromoted ? `
                  <p style="font-size:0.72rem;color:var(--signal);margin:0">This branch is currently in the canonical state — it shapes the direction shown on the left.</p>
                ` : `
                  <div class="branch-actions">
                    <button class="btn-promote"   data-id="${branch.id}" data-type="promote">Promote ↑</button>
                    <button class="btn-secondary" data-id="${branch.id}" data-type="concept">Merge concept</button>
                    <button class="btn-park"      data-id="${branch.id}" data-type="park">Park</button>
                    <button class="btn-chain"     data-chain="${branch.id}">→ New room</button>
                    <button class="btn-preview ${isPreviewing ? "active" : ""}" data-preview="${branch.id}">
                      ${isPreviewing ? "Clear preview" : "Preview"}
                    </button>
                  </div>
                `}
              </div>
            `;
          }).join("")}
        </div>
      </div>

    </div>
  `;

  activePane.querySelectorAll("[data-id]").forEach(btn =>
    btn.addEventListener("click", () => promoteBranch(btn.dataset.id, btn.dataset.type))
  );
  activePane.querySelectorAll("[data-chain]").forEach(btn =>
    btn.addEventListener("click", () => chainBranch(btn.dataset.chain))
  );
  activePane.querySelectorAll("[data-preview]").forEach(btn =>
    btn.addEventListener("click", () => previewBranch(btn.dataset.preview))
  );
}

/* ─── Render: section proposals view ────────────────────────── */

function renderSectionProposals(sectionId) {
  const sec = getSection(sectionId);
  if (!sec) return;
  const sectionRooms = getRoomsForSection(sectionId);
  selectedRoomId = null;
  renderRoomStrip();

  activePane.innerHTML = `
    <div class="proposals-view">
      <div class="proposals-header">
        <p class="c-section-title">All proposals · ${sec.label}</p>
        <h2>Every branch targeting ${sec.label} (${sec.bars})</h2>
        <p>Review proposals from all rooms working on this section before committing.</p>
      </div>

      ${sectionRooms.length === 0
        ? `<p style="color:var(--muted);font-size:0.85rem">No rooms have been opened for this section yet.</p>`
        : sectionRooms.map(room => `
            <div class="proposals-room-group">
              <div class="proposals-room-header">
                <p class="proposals-room-label">${room.name} Room</p>
                <span class="proposal-source-tag">
                  <span class="strip-dot ${room.status}" style="display:inline-block"></span>
                  ${room.status}
                </span>
                ${room.pushback ? `<span style="font-size:0.68rem;color:var(--warn)">⚠ Agent flagged constraints</span>` : ""}
              </div>
              <div class="branches-grid">
                ${room.branches.map(branch => {
                  const isPromoted   = branch.id === promotedBranchId;
                  const isPreviewing = branch.id === previewBranchId;
                  return `
                    <div class="branch-card ${isPromoted ? "is-live" : ""} ${isPreviewing ? "is-previewing" : ""}">
                      <div class="branch-card-header">
                        <h3 class="branch-title">${branch.title}</h3>
                        ${isPromoted ? '<span class="promoted-badge">✓ In canonical state</span>' : ""}
                      </div>
                      <p class="branch-headline">"${branch.headline}"</p>
                      <div class="change-tags">
                        ${branch.musicalChanges.map(c => `<span class="change-tag">${c}</span>`).join("")}
                      </div>
                      <p class="branch-effect ${branch.positive ? "positive" : "negative"}">
                        ${branch.positive ? "↑" : "↓"} ${branch.effect}
                      </p>
                      ${isPromoted ? "" : `
                        <div class="branch-actions">
                          <button class="btn-promote"   data-id="${branch.id}" data-type="promote">Promote ↑</button>
                          <button class="btn-secondary" data-id="${branch.id}" data-type="concept">Merge concept</button>
                          <button class="btn-chain"     data-chain="${branch.id}">→ New room</button>
                          <button class="btn-preview ${isPreviewing ? "active" : ""}" data-preview="${branch.id}">
                            ${isPreviewing ? "Clear preview" : "Preview"}
                          </button>
                        </div>
                      `}
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          `).join("")
      }
    </div>
  `;

  activePane.querySelectorAll("[data-id]").forEach(btn =>
    btn.addEventListener("click", () => promoteBranch(btn.dataset.id, btn.dataset.type))
  );
  activePane.querySelectorAll("[data-chain]").forEach(btn =>
    btn.addEventListener("click", () => chainBranch(btn.dataset.chain))
  );
  activePane.querySelectorAll("[data-preview]").forEach(btn =>
    btn.addEventListener("click", () => previewBranch(btn.dataset.preview))
  );
}

/* ─── Selection ──────────────────────────────────────────────── */

function selectRoom(id) {
  selectedRoomId = id;
  const room = getRoomById(id);
  if (room?.sectionId) selectedSectionId = room.sectionId;
  clearPreview();
  renderAll();
}

function focusSection(sectionId) {
  selectedSectionId = sectionId;
  const linkedRooms = getRoomsForSection(sectionId);
  renderCanonical();
  if (linkedRooms.length) {
    const latest = linkedRooms[linkedRooms.length - 1];
    selectedRoomId = latest.id;
    renderRoomStrip();
    renderActivePane();
  } else {
    selectedRoomId = null;
    renderRoomStrip();
    const sec = getSection(sectionId);
    activePane.innerHTML = `
      <div class="overview" style="align-items:center;justify-content:center;min-height:50vh">
        <div style="text-align:center;display:grid;gap:14px;max-width:360px;margin:auto">
          <h2 style="font-family:'Instrument Serif',serif;font-weight:400;font-size:1.5rem;margin:0;color:var(--ink-soft)">${sec?.label} has no active room yet</h2>
          <p style="color:var(--muted);margin:0;line-height:1.6">This section is selected on the canonical arc. Open a room to investigate this specific gap.</p>
          <button class="btn-primary" id="spawnForSection">Open room for ${sec?.label}</button>
        </div>
      </div>
    `;
    activePane.querySelector("#spawnForSection")?.addEventListener("click", () => openSpawnForSection(sectionId));
  }
}

/* ─── Spawn ──────────────────────────────────────────────────── */

function openSpawnForSection(sectionId) {
  selectedSectionId = sectionId;
  chainFromBranchId = null;
  chainContextRow.classList.add("hidden");
  fillSectionSelect();
  const sec = getSection(sectionId);
  if (sec) {
    document.getElementById("roomObjective").value =
      sec.status === "gap"
        ? `Resolve the ${sec.label} gap so this moment earns its place in the canonical progression.`
        : `Investigate how the ${sec.label} section could become more distinctive without breaking the canonical direction.`;
  }
  spawnOverlay.classList.remove("hidden");
}

function openSpawn() {
  chainFromBranchId = null;
  chainContextRow.classList.add("hidden");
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
  const type      = document.getElementById("roomType").value;
  const sectionId = document.getElementById("roomSection").value;
  const objective = document.getElementById("roomObjective").value.trim();
  if (!objective) return;

  const id = `room-${roomCounter++}`;
  const sec = getSection(sectionId);

  rooms.push({
    id,
    name: type,
    type,
    sectionId,
    parentRoomId: chainFromBranchId ? (getBranchById(chainFromBranchId)?.room?.id || null) : null,
    status: "live",
    objective,
    constraints: [],
    recommendation: "Awaiting results…",
    pushback: false,
    pushbackMessage: null,
    workingSteps: [
      "Reading session intent and canonical state",
      `Analysing ${sec?.label || "section"} context`,
      `Investigating: ${objective.slice(0, 44)}…`,
      "Generating branches",
    ],
    iterationMax: 3,
    branches: [
      {
        id: `${id}-a`,
        title: `${type} A`,
        headline: `Primary ${type.toLowerCase()} direction grounded in the brief.`,
        rationale: `Derived from: "${objective.slice(0, 60)}". Aligned with current session intent and canonical direction.`,
        musicalChanges: [`Scope: ${sec?.label || "section"}`, `Objective-led approach`, "Aligned to canonical arc"],
        effect: `Would tighten the ${sec?.label || "selected"} section: ${objective.slice(0, 50)}…`,
        positive: true,
      },
      {
        id: `${id}-b`,
        title: `${type} B`,
        headline: `A less expected ${type.toLowerCase()} move — oppositional to the brief.`,
        rationale: "Contrast branch designed to surface a direction you might not have considered.",
        musicalChanges: [`Scope: ${sec?.label || "section"}`, "Contrast approach", "Tests canonical direction limits"],
        effect: "Would broaden the session and preserve creative optionality.",
        positive: false,
      },
    ],
  });

  if (sec && sec.status === "open") sec.status = "gap";
  if (sec) sec.note = `${type} Room investigating: ${objective.slice(0, 72)}${objective.length > 72 ? "…" : ""}`;
  decisionHistory.unshift({ id: historyCounter++, kind: "spawn", title: `${type} Room opened`, detail: objective.slice(0, 80) });

  closeSpawnFn();
  spawnForm.reset();
  chainFromBranchId = null;
  chainContextRow.classList.add("hidden");
  scheduleSimulation(id);
  selectRoom(id);
});

/* ─── Intent edit ────────────────────────────────────────────── */

function renderIntentHeader() {
  document.getElementById("sessionIntent").textContent = session.intent;
}

document.getElementById("sessionIntent").addEventListener("click", () => {
  document.getElementById("intentInput").value = session.intent;
  intentOverlay.classList.remove("hidden");
});

document.getElementById("closeIntent").addEventListener("click", () => intentOverlay.classList.add("hidden"));
document.getElementById("cancelIntent").addEventListener("click", () => intentOverlay.classList.add("hidden"));

document.getElementById("saveIntent").addEventListener("click", () => {
  const newIntent = document.getElementById("intentInput").value.trim();
  if (!newIntent) return;
  session.intent = newIntent;
  document.getElementById("sessionIntent").textContent = newIntent;
  decisionHistory.unshift({ id: historyCounter++, kind: "session", title: "Intent updated", detail: newIntent });
  intentOverlay.classList.add("hidden");
});

intentOverlay.addEventListener("click", e => { if (e.target === intentOverlay) intentOverlay.classList.add("hidden"); });

/* ─── Memory overlay ─────────────────────────────────────────── */

document.getElementById("openMemory").addEventListener("click", () => {
  document.getElementById("memoryListOverlay").innerHTML =
    session.memory.map(m => `<li>${m}</li>`).join("");
  document.getElementById("decisionLogOverlay").innerHTML =
    decisionHistory.slice(0, 10).map(item => `
      <div class="log-item">
        <p class="log-kind">${item.kind}</p>
        <p class="log-title">${item.title}</p>
        <p class="log-detail">${item.detail}</p>
      </div>
    `).join("");
  memoryOverlay.classList.remove("hidden");
});

document.getElementById("closeMemory").addEventListener("click", () => memoryOverlay.classList.add("hidden"));
memoryOverlay.addEventListener("click", e => { if (e.target === memoryOverlay) memoryOverlay.classList.add("hidden"); });

/* ─── Init ───────────────────────────────────────────────────── */

function renderAll() {
  renderIntentHeader();
  fillSectionSelect();
  renderCanonical();
  renderRoomStrip();
  renderActivePane();
}

renderAll();
