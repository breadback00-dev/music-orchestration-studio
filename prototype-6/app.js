const session = {
  title: "Glass Alley, 128 BPM",
  intent: "Dark sample-led club record with a human hook",
  direction: "Delay the vocal payoff. Let the hook appear in fragments.",
  lane: "Restrained vocal drama with delayed emotional release.",
  memory: [
    "Avoid obvious euphoric EDM lift.",
    "Keep the vocal intimate and rationed.",
    "The sample should feel like a secret, not a hook repeated everywhere.",
    "Contrast should come from arrangement and space, not just bigger drums.",
  ],
  sections: [
    { id: "intro", label: "Intro", bars: "1-16", energy: 2, status: "committed", role: "Set pressure and world", note: "Vocal fragment enters as atmosphere only. The hook is still hidden." },
    { id: "verse", label: "Verse Lift", bars: "17-32", energy: 3, status: "committed", role: "Increase momentum without payoff", note: "Percussion tightens, but the song still refuses to open fully." },
    { id: "predrop", label: "Pre-Drop", bars: "33-40", energy: 2, status: "gap", role: "Reset attention before impact", note: "This section needs a stronger contrast intervention." },
    { id: "drop", label: "Drop", bars: "41-56", energy: 5, status: "committed", role: "Deliver pressure, not release for its own sake", note: "Hook appears in fragments, never as a full obvious chorus." },
    { id: "latebloom", label: "Late Bloom", bars: "57-72", energy: 4, status: "gap", role: "Reveal emotional center later than expected", note: "The vocal needs a more decisive late arrival shape." },
    { id: "outro", label: "Outro", bars: "73-88", energy: 1, status: "open", role: "Leave a residue rather than a clean ending", note: "No intervention has shaped this section yet." },
  ],
};

const interventions = [
  {
    id: "int-contrast-pre",
    sectionId: "predrop",
    type: "Contrast",
    status: "ready",
    objective: "Find a pre-drop move that resets listener attention without making the track feel EDM-obvious.",
    recommendation: "Use absence instead of impact inflation.",
    proposals: [
      { id: "con-a", title: "Air Gap", headline: "Strip the low-end for two bars and expose a nearly dry vocal phrase.", rationale: "The track suddenly becomes intimate, which makes the return feel earned instead of loud.", effect: "Commits the Pre-Drop as a negative-space contrast moment." },
      { id: "con-b", title: "Percussion Fold", headline: "Fold the drums into a syncopated half-time illusion before snapping back.", rationale: "Technically strong, but it shifts attention toward cleverness rather than feeling.", effect: "Makes the section more athletic and less haunted." },
    ],
  },
  {
    id: "int-arr-late",
    sectionId: "latebloom",
    type: "Arrangement",
    status: "ready",
    objective: "Decide how late the emotional center should arrive without frustrating the listener.",
    recommendation: "Push the full hook later, but let fragments imply its arrival sooner.",
    proposals: [
      { id: "arr-a", title: "Late Bloom", headline: "Hold the most complete vocal reveal until after the second energy crest.", rationale: "This preserves suspense and makes the reveal feel deserved rather than cheap.", effect: "Commits Late Bloom as the emotional center of the song." },
      { id: "arr-b", title: "Early Signal", headline: "Introduce the full topline before minute one and return to it quickly.", rationale: "Cleaner and easier to understand, but less ownable and less patient.", effect: "Makes the section clearer while weakening the delayed-release philosophy." },
    ],
  },
];

let selectedSectionId = "predrop";
let promotedProposalId = "con-a";
let interventionCounter = 3;
let historyCounter = 3;

const history = [
  { id: 1, kind: "session", title: "Canonical progression defined", detail: "Intro, Verse Lift, Drop are committed. Pre-Drop and Late Bloom remain active gaps." },
  { id: 2, kind: "intervention", title: "Contrast and Arrangement interventions opened", detail: "Two section-led investigations are attached to Pre-Drop and Late Bloom." },
];

const sessionTitleEl = document.getElementById("sessionTitle");
const sessionIntentEl = document.getElementById("sessionIntent");
const directionStatementEl = document.getElementById("directionStatement");
const directionLaneEl = document.getElementById("directionLane");
const committedCountEl = document.getElementById("committedCount");
const gapCountEl = document.getElementById("gapCount");
const interventionCountEl = document.getElementById("interventionCount");
const progressionGridEl = document.getElementById("progressionGrid");
const sectionPanelEl = document.getElementById("sectionPanel");
const proposalPanelEl = document.getElementById("proposalPanel");
const memoryDrawerEl = document.getElementById("memoryDrawer");
const composerOverlayEl = document.getElementById("composerOverlay");
const memoryListEl = document.getElementById("memoryList");
const historyListEl = document.getElementById("historyList");
const composerSectionEl = document.getElementById("composerSection");
const composerFormEl = document.getElementById("composerForm");

function getSection(sectionId) {
  return session.sections.find((section) => section.id === sectionId);
}

function getInterventions(sectionId) {
  return interventions.filter((item) => item.sectionId === sectionId);
}

function getProposal(proposalId) {
  for (const intervention of interventions) {
    const proposal = intervention.proposals.find((item) => item.id === proposalId);
    if (proposal) return { intervention, proposal };
  }
  return null;
}

function pushHistory(kind, title, detail) {
  history.unshift({ id: historyCounter++, kind, title, detail });
}

function renderHeader() {
  sessionTitleEl.textContent = session.title;
  sessionIntentEl.textContent = session.intent;
  directionStatementEl.textContent = session.direction;
  directionLaneEl.textContent = session.lane;
  committedCountEl.textContent = String(session.sections.filter((section) => section.status === "committed").length);
  gapCountEl.textContent = String(session.sections.filter((section) => section.status !== "committed").length);
  interventionCountEl.textContent = String(interventions.length);
}

function renderProgression() {
  progressionGridEl.innerHTML = session.sections.map((section) => {
    const linked = getInterventions(section.id);
    return `
      <button class="section-card ${section.status} ${section.id === selectedSectionId ? "is-selected" : ""}" data-section-id="${section.id}">
        <div class="section-topline">
          <div>
            <p class="eyebrow">${section.bars}</p>
            <h4 class="section-title">${section.label}</h4>
          </div>
          <span class="status-pill ${section.status}">${section.status}</span>
        </div>
        <p class="section-meta">${section.role}</p>
        <div class="energy-track"><span class="energy-fill energy-${section.energy}"></span></div>
        <p class="section-note">${section.note}</p>
        <div class="section-links">
          ${
            linked.length
              ? linked.map((item) => `<span class="section-chip">${item.type} intervention</span>`).join("")
              : `<span class="section-chip">No interventions yet</span>`
          }
        </div>
      </button>
    `;
  }).join("");

  progressionGridEl.querySelectorAll("[data-section-id]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedSectionId = button.getAttribute("data-section-id");
      render();
    });
  });
}

function renderSectionPanel() {
  const section = getSection(selectedSectionId);
  const linked = getInterventions(selectedSectionId);

  sectionPanelEl.innerHTML = `
    <div>
      <p class="eyebrow">Selected Section</p>
      <h3 class="section-title">${section.label}</h3>
      <p class="section-meta">${section.bars} · energy ${section.energy}/5</p>
    </div>
    <div class="section-summary">
      <p class="eyebrow">Role</p>
      <p class="section-note">${section.role}</p>
      <p class="eyebrow">Current Canonical Read</p>
      <p class="section-note">${section.note}</p>
    </div>
    <div class="section-summary">
      <p class="eyebrow">Attached Interventions</p>
      <p class="section-note">${linked.length ? linked.map((item) => `${item.type} (${item.status})`).join(", ") : "No interventions are attached to this section yet."}</p>
    </div>
    <div class="section-actions">
      <button class="primary-btn" id="composeForSection">Open Intervention</button>
      <button class="secondary-btn" id="markProtected">Lock As Protected</button>
    </div>
  `;

  sectionPanelEl.querySelector("#composeForSection")?.addEventListener("click", () => openComposer(selectedSectionId));
  sectionPanelEl.querySelector("#markProtected")?.addEventListener("click", () => {
    session.memory.unshift(`${section.label} locked: ${section.note}`);
    pushHistory("memory", `${section.label} protected`, "Section note was added to locked creative memory.");
    render();
  });
}

function renderProposalPanel() {
  const section = getSection(selectedSectionId);
  const linked = getInterventions(selectedSectionId);

  proposalPanelEl.innerHTML = `
    <div>
      <p class="eyebrow">Interventions For ${section.label}</p>
      <h3 class="section-title">Section-Led Proposals</h3>
    </div>
    ${
      linked.length
        ? linked.map((intervention) => `
            <div class="proposal-group">
              <div class="section-summary">
                <p class="eyebrow">${intervention.type} Intervention</p>
                <p class="proposal-copy">${intervention.objective}</p>
                <p class="proposal-copy"><strong>Recommendation:</strong> ${intervention.recommendation}</p>
              </div>
              ${intervention.proposals.map((proposal) => `
                <article class="proposal-card ${proposal.id === promotedProposalId ? "is-promoted" : ""}">
                  <div class="proposal-topline">
                    <div>
                      <p class="eyebrow">${intervention.type}</p>
                      <h4 class="proposal-title">${proposal.title}</h4>
                    </div>
                    ${
                      proposal.id === promotedProposalId
                        ? `<span class="status-pill committed">canonical</span>`
                        : `<span class="status-pill">${intervention.status}</span>`
                    }
                  </div>
                  <p class="proposal-headline">${proposal.headline}</p>
                  <p class="proposal-copy">${proposal.rationale}</p>
                  <p class="proposal-effect">${proposal.effect}</p>
                  <div class="proposal-actions">
                    <button class="primary-btn" data-promote-id="${proposal.id}">Promote</button>
                    <button class="proposal-action" data-memory-id="${proposal.id}">Save To Memory</button>
                  </div>
                </article>
              `).join("")}
            </div>
          `).join("")
        : `
          <div class="empty-state">
            <p class="eyebrow">No Interventions Yet</p>
            <p class="empty-copy">This section has no attached investigations. Open one from the section panel to turn this part of the song into an active question.</p>
          </div>
        `
    }
  `;

  proposalPanelEl.querySelectorAll("[data-promote-id]").forEach((button) => {
    button.addEventListener("click", () => promoteProposal(button.getAttribute("data-promote-id")));
  });

  proposalPanelEl.querySelectorAll("[data-memory-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const match = getProposal(button.getAttribute("data-memory-id"));
      if (!match) return;
      session.memory.unshift(`${match.intervention.type}: ${match.proposal.headline}`);
      pushHistory("memory", `${match.proposal.title} saved to memory`, `${match.intervention.type} proposal added to locked memory without changing canonical state.`);
      render();
    });
  });
}

function promoteProposal(proposalId) {
  const match = getProposal(proposalId);
  if (!match) return;

  const { intervention, proposal } = match;
  const section = getSection(intervention.sectionId);

  promotedProposalId = proposalId;
  section.status = "committed";
  section.note = proposal.headline;
  session.direction = proposal.headline;
  session.lane = proposal.effect;
  intervention.status = "merged";

  pushHistory("promotion", `${proposal.title} promoted`, `${section.label} committed through ${intervention.type.toLowerCase()} intervention.`);
  render();
}

function renderMemoryDrawer() {
  memoryListEl.innerHTML = session.memory.map((item) => `<li>${item}</li>`).join("");
  historyListEl.innerHTML = history
    .slice(0, 8)
    .map((item) => `
      <div class="history-item">
        <p class="eyebrow">${item.kind}</p>
        <strong>${item.title}</strong>
        <p class="proposal-copy">${item.detail}</p>
      </div>
    `)
    .join("");
}

function fillComposerSections() {
  composerSectionEl.innerHTML = session.sections
    .map((section) => `<option value="${section.id}">${section.label} (${section.bars})</option>`)
    .join("");
  composerSectionEl.value = selectedSectionId;
}

function openComposer(sectionId = selectedSectionId) {
  selectedSectionId = sectionId;
  fillComposerSections();
  const section = getSection(sectionId);
  document.getElementById("composerObjective").value =
    section.status === "gap"
      ? `Resolve the ${section.label} gap so this moment earns its place in the song progression.`
      : `Refine the ${section.label} section without breaking the canonical direction.`;
  composerOverlayEl.classList.remove("hidden");
}

function closeComposer() {
  composerOverlayEl.classList.add("hidden");
}

composerFormEl.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const sectionId = String(form.get("section"));
  const type = String(form.get("type"));
  const objective = String(form.get("objective")).trim();
  if (!objective) return;

  const section = getSection(sectionId);
  const intervention = {
    id: `int-${interventionCounter++}`,
    sectionId,
    type,
    status: "ready",
    objective,
    recommendation: `Investigate ${section.label.toLowerCase()} with a ${type.toLowerCase()} intervention that protects the canonical direction.`,
    proposals: [
      {
        id: `prop-${Date.now()}-a`,
        title: `${type} A`,
        headline: `A more disciplined ${type.toLowerCase()} move for ${section.label}.`,
        rationale: `Generated from the objective: ${objective}`,
        effect: `Would tighten ${section.label} around the active canonical lane.`,
      },
      {
        id: `prop-${Date.now()}-b`,
        title: `${type} B`,
        headline: `A more oppositional ${type.toLowerCase()} move for ${section.label}.`,
        rationale: "Provides an alternate future so the section does not collapse into the first obvious move.",
        effect: `Would preserve optionality in ${section.label} without fully committing yet.`,
      },
    ],
  };

  interventions.unshift(intervention);
  if (section.status === "open") {
    section.status = "gap";
  }
  section.note = `${type} intervention opened: ${objective}`;
  selectedSectionId = sectionId;
  pushHistory("intervention", `${type} intervention created`, `${section.label}: ${objective}`);
  closeComposer();
  composerFormEl.reset();
  render();
});

document.getElementById("toggleMemory").addEventListener("click", () => {
  renderMemoryDrawer();
  memoryDrawerEl.classList.remove("hidden");
});

document.getElementById("closeMemory").addEventListener("click", () => {
  memoryDrawerEl.classList.add("hidden");
});

memoryDrawerEl.addEventListener("click", (event) => {
  if (event.target === memoryDrawerEl) {
    memoryDrawerEl.classList.add("hidden");
  }
});

document.getElementById("openComposer").addEventListener("click", () => openComposer());
document.getElementById("closeComposer").addEventListener("click", closeComposer);

composerOverlayEl.addEventListener("click", (event) => {
  if (event.target === composerOverlayEl) {
    closeComposer();
  }
});

function render() {
  renderHeader();
  renderProgression();
  renderSectionPanel();
  renderProposalPanel();
  renderMemoryDrawer();
}

render();
