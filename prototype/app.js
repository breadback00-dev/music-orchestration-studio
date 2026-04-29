const roomStatusOptions = ["live", "needs input", "ready for review", "merged", "parked"];
const mergeTypes = ["promote fully", "merge concept only", "save for later"];

const session = {
  title: "Glass Alley, 128 BPM",
  intent: "Dark sample-led club record with a human hook",
  notes:
    "The seed comes from a dusty vocal loop and clipped drums. The emotional target is tension, not release for its own sake.",
  references: "Burial intimacy, club pressure, selective hook payoff",
  canonical: {
    summary: "Delay the vocal payoff and let the hook appear in fragments.",
    lane: "Canonical lane tightens around restrained vocal drama and delayed emotional release.",
    structure: "Long pressure-building intro, delayed vocal reveal, disciplined drop",
    palette: "Dusty vocal fragment, clipped percussion, metallic bass bloom",
  },
  memory: [
    "Avoid obvious euphoric EDM lift.",
    "Keep the vocal intimate and rationed.",
    "The sample should feel like a secret, not a hook spammed everywhere.",
    "Contrast should come from arrangement and space, not bigger drums alone.",
  ],
  progression: [
    {
      id: "sec-intro",
      section: "Intro",
      bars: "1-16",
      energy: 2,
      role: "Set pressure and world",
      note: "Dusty vocal fragment enters as atmosphere only.",
    },
    {
      id: "sec-build",
      section: "Verse Lift",
      bars: "17-32",
      energy: 4,
      role: "Increase motion without payoff",
      note: "Percussion tightens but full hook still withheld.",
    },
    {
      id: "sec-pre",
      section: "Pre-Drop Contrast",
      bars: "33-40",
      energy: 3,
      role: "Create air gap and focus",
      note: "Filtered bass removal and intimate vocal phrase.",
    },
    {
      id: "sec-drop",
      section: "Drop",
      bars: "41-56",
      energy: 5,
      role: "Deliver pressure, not maximal release",
      note: "Hook appears in fragments rather than fully opening.",
    },
    {
      id: "sec-late",
      section: "Late Bloom",
      bars: "57-72",
      energy: 4,
      role: "Reveal emotional center later than expected",
      note: "The most complete vocal expression arrives after trust is built.",
    },
  ],
};

const rooms = [
  {
    id: "direction",
    name: "Direction Room",
    type: "Direction",
    status: "ready for review",
    objective: "Decide what this track naturally wants to become without flattening its tension.",
    scope: "Whole-track direction",
    constraints: ["Preserve mystery", "No festival uplift", "Keep the sample central"],
    summary: "Explored where the track feels inevitable versus where it becomes generic.",
    recommendation:
      "Commit to a restrained vocal-led turn rather than a bigger drop. The strongest future is more intimate, not louder.",
    branches: [
      {
        id: "dir-a",
        title: "Ghost Hook",
        headline: "Delay the vocal payoff and let the hook appear in fragments.",
        rationale:
          "This keeps tension alive while giving the song a stronger human center. It feels expensive and modern without chasing trend tropes.",
        effect:
          "Canonical lane tightens around restrained vocal drama and delayed emotional release.",
      },
      {
        id: "dir-b",
        title: "Peak-Time Lift",
        headline: "Push toward a larger synth release and more obvious chorus framing.",
        rationale:
          "Immediately legible, but it collapses the intrigue that makes the seed distinctive.",
        effect: "Canonical lane becomes broader and less ownable.",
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
    summary: "Testing subtraction, negative space, and vocal framing as the contrast engine.",
    recommendation:
      "Use absence instead of impact inflation. A nearly dry vocal cut with filtered bass removal is the cleanest contrast move.",
    branches: [
      {
        id: "con-a",
        title: "Air Gap",
        headline: "Strip low-end for two bars and expose a nearly dry vocal phrase.",
        rationale:
          "The track feels suddenly intimate, which makes the return hit harder without becoming obvious.",
        effect:
          "Promoting this would sharpen the arrangement language and support the restrained direction.",
      },
      {
        id: "con-b",
        title: "Percussion Fold",
        headline: "Fold the drums into a syncopated half-time illusion before snapping back.",
        rationale:
          "Strong energy trick, but it pulls attention toward technique rather than emotion.",
        effect: "Promoting this would make the track more athletic and less haunted.",
      },
    ],
  },
  {
    id: "arrangement",
    name: "Arrangement Room",
    type: "Arrangement",
    status: "ready for review",
    objective: "Map a structure that protects suspense while still feeling playable and DJ-friendly.",
    scope: "Macro arrangement",
    constraints: ["Club-usable", "Late vocal arrival", "No dead air"],
    summary: "Examined section pacing and how late the hook can arrive without frustrating the listener.",
    recommendation:
      "Push the vocal reveal past expectation, but let motif fragments surface earlier so the song still feels guided.",
    branches: [
      {
        id: "arr-a",
        title: "Late Bloom",
        headline: "Hold the full hook until after the second energy crest.",
        rationale:
          "Best match for the product thesis of controlled reveal and authorship through restraint.",
        effect: "Canonical structure becomes more patient and memorable.",
      },
      {
        id: "arr-b",
        title: "Early Signal",
        headline: "Tease the full topline before minute one and return to it quickly.",
        rationale:
          "More accessible but loses some of the room for tension and mystery.",
        effect: "Canonical structure becomes clearer but less characterful.",
      },
    ],
  },
];

let selectedRoomId = "direction";
let promotedBranchId = "dir-a";
let currentView = "bench";
let compareBranchIds = ["dir-a", "con-a"];
let lastActionSummary = "Ghost Hook promoted from Direction Room.";
let roomCounter = 1;
let historyCounter = 1;

const decisionHistory = [
  {
    id: historyCounter++,
    kind: "promotion",
    title: "Ghost Hook promoted",
    detail: "Direction Room branch promoted fully into the canonical song state.",
  },
  {
    id: historyCounter++,
    kind: "session",
    title: "Session initialized",
    detail: "Started from a dark sample-led seed and created three initial specialist rooms.",
  },
];

const roomRail = document.getElementById("roomRail");
const benchView = document.getElementById("benchView");
const roomView = document.getElementById("roomView");
const reviewView = document.getElementById("reviewView");
const intakeView = document.getElementById("intakeView");
const progressionView = document.getElementById("progressionView");
const mapView = document.getElementById("mapView");
const memoryList = document.getElementById("memoryList");
const impactPanel = document.getElementById("impactPanel");
const historyList = document.getElementById("historyList");
const canonicalSummary = document.getElementById("canonicalSummary");
const sessionIntent = document.getElementById("sessionIntent");
const navButtons = document.querySelectorAll(".nav-button");
const sessionTitle = document.getElementById("sessionTitle");

function getSelectedRoom() {
  return rooms.find((room) => room.id === selectedRoomId) ?? rooms[0];
}

function findBranch(branchId) {
  for (const room of rooms) {
    const branch = room.branches.find((item) => item.id === branchId);
    if (branch) return { room, branch };
  }
  return null;
}

function getPromotedBranch() {
  return findBranch(promotedBranchId) ?? findBranch(rooms[0].branches[0].id);
}

function pushHistory(kind, title, detail) {
  decisionHistory.unshift({
    id: historyCounter++,
    kind,
    title,
    detail,
  });
}

function createBranchesForRoom(type, objective) {
  const base = type.toLowerCase();
  return [
    {
      id: `${base}-${roomCounter}-a`,
      title: `${type} Branch A`,
      headline: `Push ${type.toLowerCase()} toward a more disciplined interpretation of the objective.`,
      rationale: `Generated from the room objective: ${objective}. This route keeps the session coherent and gives the user a strong first candidate.`,
      effect: `${type} branch A would tighten the canonical direction around the stated objective.`,
    },
    {
      id: `${base}-${roomCounter}-b`,
      title: `${type} Branch B`,
      headline: `Take a more oppositional ${type.toLowerCase()} move to challenge the obvious read.`,
      rationale: `Generated as a contrast branch so the room always produces at least one disruptive alternative.`,
      effect: `${type} branch B would broaden the session and preserve optionality.`,
    },
  ];
}

function handleMerge(branchId, mergeType) {
  const result = findBranch(branchId);
  if (!result) return;
  const { room, branch } = result;

  if (mergeType === "promote fully") {
    promotedBranchId = branchId;
    session.canonical.summary = branch.headline;
    session.canonical.lane = branch.effect;
    room.status = "merged";
    lastActionSummary = `${branch.title} promoted fully from ${room.name}.`;
    pushHistory("promotion", `${branch.title} promoted fully`, `${room.name}: ${branch.effect}`);
  } else if (mergeType === "merge concept only") {
    session.memory.unshift(`Concept merged from ${room.name}: ${branch.title}. ${branch.headline}`);
    session.canonical.summary = `Concept merged: ${branch.title}`;
    room.status = "ready for review";
    lastActionSummary = `${branch.title} merged concept-only from ${room.name}.`;
    pushHistory(
      "merge",
      `${branch.title} merged concept-only`,
      `The concept was accepted without fully replacing the canonical branch.`,
    );
  } else {
    room.status = "parked";
    lastActionSummary = `${branch.title} saved for later from ${room.name}.`;
    pushHistory("save", `${branch.title} saved for later`, `${room.name} parked for future comparison.`);
  }
}

function updateRoomStatus(roomId, status) {
  const room = rooms.find((item) => item.id === roomId);
  if (!room) return;
  room.status = status;
  pushHistory("status", `${room.name} marked ${status}`, `Room status changed to ${status}.`);
}

function renderRail() {
  roomRail.innerHTML = "";
  rooms.forEach((room) => {
    const button = document.createElement("button");
    const normalized = room.status.replace(/\s+/g, "-");
    button.className = `room-tile ${room.id === selectedRoomId ? "is-selected" : ""} ${normalized}`;
    button.innerHTML = `
      <div class="room-header">
        <h3>${room.name}</h3>
        <span class="status-pill ${room.status === "live" ? "live" : ""}">${room.status}</span>
      </div>
      <p class="mini-copy">${room.objective}</p>
      <p class="room-meta">${room.scope}</p>
    `;
    button.addEventListener("click", () => {
      selectedRoomId = room.id;
      currentView = "room";
      syncNav();
      render();
    });
    roomRail.appendChild(button);
  });
}

function renderBench() {
  const promoted = getPromotedBranch();
  const queuePreview = rooms.flatMap((item) =>
    item.branches.map((entry) => ({
      room: item.name,
      id: entry.id,
      title: entry.title,
      headline: entry.headline,
    })),
  );

  benchView.innerHTML = `
    <div class="section-stack">
      <div class="bench-grid">
        <div class="hero-panel">
          <div class="panel-header">
            <div>
              <p class="eyebrow">Main Bench</p>
              <h3>Canonical Song State</h3>
            </div>
            <div class="bench-toolbar">
              <button class="subtle-button" data-view-switch="progression">Open Progression</button>
              <button class="subtle-button" data-view-switch="intake">Open Seed Intake</button>
              <button class="subtle-button" data-view-switch="review">Open Review Queue</button>
            </div>
          </div>
          <p class="body-copy">
            The main bench holds the current truth of the track. Rooms can challenge it, but the user can also edit the canonical state directly.
          </p>
          <div class="canonical-strip">
            <div class="canonical-metric">
              <span class="meta-label">Current Lane</span>
              <strong>${session.canonical.lane}</strong>
            </div>
            <div class="canonical-metric">
              <span class="meta-label">Structure</span>
              <strong>${session.canonical.structure}</strong>
            </div>
            <div class="canonical-metric">
              <span class="meta-label">Palette</span>
              <strong>${session.canonical.palette}</strong>
            </div>
            <div class="canonical-metric">
              <span class="meta-label">Recently Applied</span>
              <strong>${promoted.branch.title} from ${promoted.room.name}</strong>
            </div>
          </div>
        </div>

        <div class="mini-panel">
          <div class="panel-header">
            <div>
              <p class="eyebrow">Create Room</p>
              <h3>Spawn A New Investigation</h3>
            </div>
          </div>
          <form id="createRoomForm" class="form-grid">
            <div class="field">
              <label for="roomType">Room type</label>
              <select id="roomType" name="roomType">
                <option>Direction</option>
                <option>Contrast</option>
                <option>Arrangement</option>
                <option>Lyrics</option>
                <option>Sound Palette</option>
                <option>Taste</option>
              </select>
            </div>
            <div class="field">
              <label for="roomScope">Scope</label>
              <input id="roomScope" name="roomScope" value="Hook and section development" />
            </div>
            <div class="field">
              <label for="roomObjective">Objective</label>
              <textarea id="roomObjective" name="roomObjective">Find a bounded path that sharpens the hook without making the track obvious.</textarea>
            </div>
            <div class="field">
              <label for="roomConstraints">Constraints</label>
              <input id="roomConstraints" name="roomConstraints" value="Keep mystery, no over-singing, use current sample world" />
            </div>
            <button class="cta-button" type="submit">Create Room</button>
          </form>
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div>
            <p class="eyebrow">Manual Bench Edit</p>
            <h3>Edit Canonical Notes Directly</h3>
          </div>
          <span class="status-pill">Authorship preserved</span>
        </div>
        <form id="canonicalEditForm" class="form-grid two">
          <div class="field">
            <label for="canonicalSummaryField">Canonical summary</label>
            <textarea id="canonicalSummaryField" name="summary">${session.canonical.summary}</textarea>
          </div>
          <div class="field">
            <label for="canonicalLaneField">Lane</label>
            <textarea id="canonicalLaneField" name="lane">${session.canonical.lane}</textarea>
          </div>
          <div class="field">
            <label for="canonicalStructureField">Structure</label>
            <textarea id="canonicalStructureField" name="structure">${session.canonical.structure}</textarea>
          </div>
          <div class="field">
            <label for="canonicalPaletteField">Palette</label>
            <textarea id="canonicalPaletteField" name="palette">${session.canonical.palette}</textarea>
          </div>
          <button class="cta-button" type="submit">Save Main Bench Edits</button>
        </form>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div>
            <p class="eyebrow">Decision Timeline</p>
            <h3>Recent Session Moves</h3>
          </div>
          <button class="subtle-button" data-view-switch="map">Open Session Map</button>
        </div>
        <div class="history-timeline">
          ${decisionHistory
            .slice(0, 4)
            .map(
              (entry) => `
                <div class="timeline-row">
                  <p class="eyebrow">${entry.kind}</p>
                  <strong>${entry.title}</strong>
                  <p class="mini-copy">${entry.detail}</p>
                </div>
              `,
            )
            .join("")}
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div>
            <p class="eyebrow">Review Queue Preview</p>
            <h3>Candidate Branches</h3>
          </div>
          <span class="status-pill">${queuePreview.length} branches</span>
        </div>
        <div class="queue-stack">
          ${queuePreview
            .slice(0, 6)
            .map(
              (item) => `
                <div class="branch-card ${item.id === promotedBranchId ? "is-promoted" : ""}">
                  <p class="eyebrow">${item.room}</p>
                  <h4>${item.title}</h4>
                  <p class="branch-rationale">${item.headline}</p>
                </div>
              `,
            )
            .join("")}
        </div>
      </div>
    </div>
  `;

  benchView.querySelectorAll("[data-view-switch]").forEach((button) => {
    button.addEventListener("click", () => {
      currentView = button.getAttribute("data-view-switch");
      syncNav();
      render();
    });
  });

  benchView.querySelector("#createRoomForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const type = String(form.get("roomType"));
    const objective = String(form.get("roomObjective"));
    const scope = String(form.get("roomScope"));
    const constraints = String(form.get("roomConstraints"))
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const id = `${type.toLowerCase().replace(/\s+/g, "-")}-${roomCounter++}`;
    const name = `${type} Room`;
    rooms.unshift({
      id,
      name,
      type,
      status: "needs input",
      objective,
      scope,
      constraints,
      summary: `User-created ${type.toLowerCase()} room seeded from the main bench.`,
      recommendation: "Awaiting user guidance and first branch review.",
      branches: createBranchesForRoom(type, objective),
    });
    selectedRoomId = id;
    pushHistory("room", `${name} created`, `New ${type.toLowerCase()} room created from the main bench.`);
    currentView = "room";
    syncNav();
    render();
  });

  benchView.querySelector("#canonicalEditForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    session.canonical.summary = String(form.get("summary"));
    session.canonical.lane = String(form.get("lane"));
    session.canonical.structure = String(form.get("structure"));
    session.canonical.palette = String(form.get("palette"));
    lastActionSummary = "Main bench edited manually by the user.";
    pushHistory("manual", "Main bench edited", "Canonical notes were updated directly by the user.");
    render();
  });
}

function renderRoom() {
  const room = getSelectedRoom();
  roomView.innerHTML = `
    <div class="section-stack">
      <div class="room-grid">
        <div class="panel">
          <div class="room-header">
            <div>
              <p class="eyebrow">${room.scope}</p>
              <h3>${room.name}</h3>
            </div>
            <span class="status-pill ${room.status === "live" ? "live" : ""}">${room.status}</span>
          </div>
          <p class="body-copy">${room.objective}</p>
          <div class="canonical-strip">
            <div class="canonical-metric">
              <span class="meta-label">Type</span>
              <strong>${room.type}</strong>
            </div>
            <div class="canonical-metric">
              <span class="meta-label">Recommendation</span>
              <strong>${room.recommendation}</strong>
            </div>
            <div class="canonical-metric">
              <span class="meta-label">Constraints</span>
              <div class="chip-row">
                ${room.constraints.map((item) => `<span class="chip signal">${item}</span>`).join("")}
              </div>
            </div>
          </div>
        </div>

        <div class="mini-panel">
          <div class="panel-header">
            <div>
              <p class="eyebrow">Room Status</p>
              <h3>Operational State</h3>
            </div>
          </div>
          <p class="mini-copy">${room.summary}</p>
          <div class="status-grid">
            ${roomStatusOptions
              .map(
                (status) => `
                  <button class="status-option ${room.status === status ? "is-active" : ""}" data-room-status="${status}">
                    ${status}
                  </button>
                `,
              )
              .join("")}
          </div>
          <div class="branch-actions">
            <button class="cta-button" data-view-switch="review">Compare Branches</button>
            <button class="subtle-button" data-view-switch="map">Open Session Map</button>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div>
            <p class="eyebrow">Outputs</p>
            <h3>Branches</h3>
          </div>
          <span class="status-pill">${room.branches.length} outputs</span>
        </div>
        <div class="branch-stack">
          ${room.branches
            .map(
              (branch) => `
                <article class="branch-card ${branch.id === promotedBranchId ? "is-promoted" : ""}">
                  <p class="eyebrow">${branch.title}</p>
                  <h4>${branch.headline}</h4>
                  <p class="branch-rationale">${branch.rationale}</p>
                  <div class="branch-actions">
                    <button data-merge-branch="${branch.id}" data-merge-type="promote fully">Promote Fully</button>
                    <button class="alt" data-merge-branch="${branch.id}" data-merge-type="merge concept only">Merge Concept</button>
                    <button class="alt" data-merge-branch="${branch.id}" data-merge-type="save for later">Save For Later</button>
                    <button class="subtle-button ${compareBranchIds.includes(branch.id) ? "is-active" : ""}" data-compare-branch="${branch.id}">
                      ${compareBranchIds.includes(branch.id) ? "In Compare" : "Add To Compare"}
                    </button>
                  </div>
                </article>
              `,
            )
            .join("")}
        </div>
      </div>
    </div>
  `;

  roomView.querySelectorAll("[data-room-status]").forEach((button) => {
    button.addEventListener("click", () => {
      updateRoomStatus(room.id, button.getAttribute("data-room-status"));
      render();
    });
  });

  roomView.querySelectorAll("[data-view-switch]").forEach((button) => {
    button.addEventListener("click", () => {
      currentView = button.getAttribute("data-view-switch");
      syncNav();
      render();
    });
  });

  roomView.querySelectorAll("[data-merge-branch]").forEach((button) => {
    button.addEventListener("click", () => {
      handleMerge(button.getAttribute("data-merge-branch"), button.getAttribute("data-merge-type"));
      render();
    });
  });

  roomView.querySelectorAll("[data-compare-branch]").forEach((button) => {
    button.addEventListener("click", () => {
      toggleCompare(button.getAttribute("data-compare-branch"));
      render();
    });
  });
}

function toggleCompare(branchId) {
  if (compareBranchIds.includes(branchId)) {
    compareBranchIds = compareBranchIds.filter((id) => id !== branchId);
    return;
  }
  if (compareBranchIds.length >= 2) {
    compareBranchIds = [compareBranchIds[1], branchId];
    return;
  }
  compareBranchIds = [...compareBranchIds, branchId];
}

function renderReview() {
  const allBranches = rooms.flatMap((room) =>
    room.branches.map((branch) => ({
      room,
      branch,
    })),
  );
  const comparedBranches = compareBranchIds.map((id) => findBranch(id)).filter(Boolean);

  reviewView.innerHTML = `
    <div class="section-stack">
      <div class="review-grid">
        <div class="panel">
          <div class="queue-header">
            <div>
              <p class="eyebrow">Review Queue</p>
              <h3>Compare Before Promotion</h3>
            </div>
            <span class="status-pill">${allBranches.length} options</span>
          </div>
          <div class="branch-stack">
            ${allBranches
              .map(
                ({ room, branch }) => `
                  <article class="branch-card ${branch.id === promotedBranchId ? "is-promoted" : ""}">
                    <p class="eyebrow">${room.name}</p>
                    <h4>${branch.title}</h4>
                    <p class="branch-rationale">${branch.headline}</p>
                    <p class="mini-copy">${branch.rationale}</p>
                    <div class="branch-actions">
                      <button data-merge-branch="${branch.id}" data-merge-type="promote fully">Promote Fully</button>
                      <button class="alt" data-merge-branch="${branch.id}" data-merge-type="merge concept only">Merge Concept</button>
                      <button class="alt" data-merge-branch="${branch.id}" data-merge-type="save for later">Save For Later</button>
                      <button class="subtle-button ${compareBranchIds.includes(branch.id) ? "is-active" : ""}" data-compare-branch="${branch.id}">
                        ${compareBranchIds.includes(branch.id) ? "In Compare" : "Add To Compare"}
                      </button>
                      <button class="subtle-button" data-open-room="${room.id}">Open Room</button>
                    </div>
                  </article>
                `,
              )
              .join("")}
          </div>
        </div>

        <div class="mini-panel">
          <div class="panel-header">
            <div>
              <p class="eyebrow">Merge Types</p>
              <h3>Decision Modes</h3>
            </div>
          </div>
          <p class="mini-copy">The review queue now supports three merge types rather than one binary promote action.</p>
          <div class="chip-row">
            ${mergeTypes.map((type) => `<span class="chip">${type}</span>`).join("")}
          </div>
          <p class="view-note">Select up to two branches from the queue to compare their rationale, effect, and likely tradeoffs.</p>
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div>
            <p class="eyebrow">Branch Compare Mode</p>
            <h3>Side-By-Side Tradeoffs</h3>
          </div>
          <span class="status-pill">${comparedBranches.length}/2 selected</span>
        </div>
        ${
          comparedBranches.length === 0
            ? `<div class="compare-empty">Choose one or two branches from the queue to compare their rationale, effect, and likely impact on the canonical song state.</div>`
            : `<div class="comparison-grid">
                ${comparedBranches
                  .map(
                    ({ room, branch }) => `
                      <div class="branch-card ${branch.id === promotedBranchId ? "is-promoted" : ""}">
                        <p class="eyebrow">${room.name}</p>
                        <h4>${branch.title}</h4>
                        <p class="branch-rationale">${branch.headline}</p>
                        <div class="canonical-strip">
                          <div class="canonical-metric">
                            <span class="meta-label">Rationale</span>
                            <strong>${branch.rationale}</strong>
                          </div>
                          <div class="canonical-metric">
                            <span class="meta-label">Effect</span>
                            <strong>${branch.effect}</strong>
                          </div>
                        </div>
                      </div>
                    `,
                  )
                  .join("")}
              </div>`
        }
      </div>
    </div>
  `;

  reviewView.querySelectorAll("[data-merge-branch]").forEach((button) => {
    button.addEventListener("click", () => {
      handleMerge(button.getAttribute("data-merge-branch"), button.getAttribute("data-merge-type"));
      render();
    });
  });

  reviewView.querySelectorAll("[data-open-room]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedRoomId = button.getAttribute("data-open-room");
      currentView = "room";
      syncNav();
      render();
    });
  });

  reviewView.querySelectorAll("[data-compare-branch]").forEach((button) => {
    button.addEventListener("click", () => {
      toggleCompare(button.getAttribute("data-compare-branch"));
      render();
    });
  });
}

function renderIntake() {
  intakeView.innerHTML = `
    <div class="section-stack">
      <div class="panel">
        <div class="panel-header">
          <div>
            <p class="eyebrow">Seed Intake</p>
            <h3>Start Or Reframe The Session</h3>
          </div>
          <span class="status-pill">New session / seed intake</span>
        </div>
        <p class="body-copy">
          This screen simulates how a session starts: from a song seed, creative intent, notes, and references rather than from an already-built arrangement.
        </p>
        <form id="sessionForm" class="form-grid two">
          <div class="field">
            <label for="sessionTitleField">Session title</label>
            <input id="sessionTitleField" name="title" value="${session.title}" />
          </div>
          <div class="field">
            <label for="sessionIntentField">Intent</label>
            <input id="sessionIntentField" name="intent" value="${session.intent}" />
          </div>
          <div class="field">
            <label for="sessionNotesField">Song notes</label>
            <textarea id="sessionNotesField" name="notes">${session.notes}</textarea>
          </div>
          <div class="field">
            <label for="sessionReferencesField">References</label>
            <textarea id="sessionReferencesField" name="references">${session.references}</textarea>
          </div>
          <button class="cta-button" type="submit">Save Session Intake</button>
        </form>
      </div>
    </div>
  `;

  intakeView.querySelector("#sessionForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    session.title = String(form.get("title"));
    session.intent = String(form.get("intent"));
    session.notes = String(form.get("notes"));
    session.references = String(form.get("references"));
    pushHistory("session", "Session intake updated", "Seed, intent, and references were updated.");
    render();
  });
}

function renderProgression() {
  progressionView.innerHTML = `
    <div class="section-stack">
      <div class="panel">
        <div class="panel-header">
          <div>
            <p class="eyebrow">Canonical Progression</p>
            <h3>Linear Song View</h3>
          </div>
          <span class="status-pill">Supporting truth surface</span>
        </div>
        <p class="body-copy">
          This is not a full DAW timeline. It is a canonical progression view that shows how the current song direction unfolds across sections, energy, and role in the track.
        </p>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div>
            <p class="eyebrow">Energy Curve</p>
            <h3>Section Flow</h3>
          </div>
          <button class="subtle-button" data-view-switch="bench">Back To Main Bench</button>
        </div>
        <div class="progression-grid">
          ${session.progression
            .map(
              (item) => `
                <article class="progression-card">
                  <div class="progression-topline">
                    <p class="eyebrow">${item.bars}</p>
                    <span class="status-pill">Energy ${item.energy}/5</span>
                  </div>
                  <h4>${item.section}</h4>
                  <p class="mini-copy">${item.role}</p>
                  <div class="energy-track" aria-hidden="true">
                    <span class="energy-fill energy-${item.energy}"></span>
                  </div>
                  <p class="branch-rationale">${item.note}</p>
                </article>
              `,
            )
            .join("")}
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div>
            <p class="eyebrow">Canonical Read</p>
            <h3>How Current Direction Lands In The Song</h3>
          </div>
        </div>
        <div class="canonical-strip">
          <div class="canonical-metric">
            <span class="meta-label">Summary</span>
            <strong>${session.canonical.summary}</strong>
          </div>
          <div class="canonical-metric">
            <span class="meta-label">Lane</span>
            <strong>${session.canonical.lane}</strong>
          </div>
          <div class="canonical-metric">
            <span class="meta-label">Structure</span>
            <strong>${session.canonical.structure}</strong>
          </div>
        </div>
      </div>
    </div>
  `;

  progressionView.querySelectorAll("[data-view-switch]").forEach((button) => {
    button.addEventListener("click", () => {
      currentView = button.getAttribute("data-view-switch");
      syncNav();
      render();
    });
  });
}

function renderMap() {
  mapView.innerHTML = `
    <div class="section-stack">
      <div class="panel">
        <div class="panel-header">
          <div>
            <p class="eyebrow">Session Map</p>
            <h3>Rooms, Branches, And Merges</h3>
          </div>
          <span class="status-pill">${rooms.length} rooms</span>
        </div>
        <p class="view-note">This is a graph-like summary of the session state. It shows the canonical center, active rooms, and their branch outputs.</p>
      </div>
      <div class="map-grid">
        <div class="map-node">
          <p class="eyebrow">Canonical Center</p>
          <h3>Main Bench</h3>
          <p class="mini-copy">${session.canonical.summary}</p>
          <p class="mini-copy">${session.canonical.lane}</p>
        </div>
        ${rooms
          .map(
            (room) => `
              <div class="map-node">
                <p class="eyebrow">${room.status}</p>
                <h3>${room.name}</h3>
                <p class="mini-copy">${room.objective}</p>
                <div class="map-branch-list">
                  ${room.branches
                    .map(
                      (branch) => `
                        <div class="map-branch ${branch.id === promotedBranchId ? "is-promoted" : ""}">
                          <strong>${branch.title}</strong>
                          <p class="mini-copy">${branch.headline}</p>
                        </div>
                      `,
                    )
                    .join("")}
                </div>
              </div>
            `,
          )
          .join("")}
      </div>
    </div>
  `;
}

function renderMemory() {
  memoryList.innerHTML = session.memory.map((item) => `<li>${item}</li>`).join("");
}

function renderHistory() {
  historyList.innerHTML = decisionHistory
    .slice(0, 6)
    .map(
      (entry) => `
        <div class="history-item">
          <p class="eyebrow">${entry.kind}</p>
          <strong>${entry.title}</strong>
          <p class="mini-copy">${entry.detail}</p>
        </div>
      `,
    )
    .join("");
}

function updateImpactPanel() {
  const promoted = getPromotedBranch();
  canonicalSummary.textContent = session.canonical.summary;
  sessionTitle.textContent = session.title;
  sessionIntent.textContent = session.intent;
  impactPanel.innerHTML = `
    <strong>${lastActionSummary}</strong>
    <p class="impact-copy">${promoted.branch.effect}</p>
    <p class="mini-copy">The prototype now supports full promotion, concept-only merge, save-for-later parking, manual bench edits, and room status changes.</p>
  `;
}

function syncNav() {
  navButtons.forEach((button) => {
    button.classList.toggle("is-active", button.getAttribute("data-view") === currentView);
  });

  [benchView, roomView, reviewView, intakeView, progressionView, mapView].forEach((panel) =>
    panel.classList.remove("is-visible"),
  );

  if (currentView === "bench") benchView.classList.add("is-visible");
  if (currentView === "room") roomView.classList.add("is-visible");
  if (currentView === "review") reviewView.classList.add("is-visible");
  if (currentView === "intake") intakeView.classList.add("is-visible");
  if (currentView === "progression") progressionView.classList.add("is-visible");
  if (currentView === "map") mapView.classList.add("is-visible");
}

function attachNavEvents() {
  navButtons.forEach((button) => {
    button.addEventListener("click", () => {
      currentView = button.getAttribute("data-view");
      syncNav();
      render();
    });
  });
}

function render() {
  updateImpactPanel();
  renderRail();
  renderBench();
  renderRoom();
  renderReview();
  renderIntake();
  renderProgression();
  renderMap();
  renderMemory();
  renderHistory();
}

attachNavEvents();
syncNav();
render();
