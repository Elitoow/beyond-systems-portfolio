const BENCH_DATA = {
  astra: {
    title: 'Astra Lean v0.9.0-alpha.1',
    badge: '1/5 A/B WIN · 111 TESTS PASS',
    badgeClass: 'warn',
    rows: [
      { label: 'Core offline unit suite', value: '111 passed, 4 symlink skipped', cls: 'delta-good' },
      { label: 'P09.1 AC (Local Preprocessing)', value: '−21.68% tokens · −22.88% time (10/10 QA)', cls: 'delta-good' },
      { label: 'ARENA-07 (Always-on MCP)', value: '+6.64% tokens · +16.23% time (Native won)', cls: 'delta-bad' }
    ],
    finding: 'Finding: Synthetic log compression (99.66%) did not guarantee session savings. Always-on MCP added TTFT overhead; targeted preprocessing won.',
    link: 'project.html?id=astra-lean',
    linkLabel: 'Inspect Astra Lean case study'
  },
  ecu: {
    title: 'ECU Atlas Validation Suite',
    badge: 'SCHEMA & CI VERIFIED',
    badgeClass: 'pass',
    rows: [
      { label: 'Null / ambiguity taxonomy', value: 'Absent vs. Not Documented vs. Unknown', cls: 'delta-good' },
      { label: 'CSV export hardening', value: 'Round-trip semantic + formula-injection guard', cls: 'delta-good' },
      { label: 'Automated regression runner', value: 'Node.js + Playwright / Chromium CI', cls: '' }
    ],
    finding: 'Finding: Separating undocumented specs from missing fields prevents silent false positives in automated automotive comparison.',
    link: 'project.html?id=ecu-atlas',
    linkLabel: 'Inspect ECU Atlas case study'
  },
  pme: {
    title: 'PAVI Motion Engine (PORT-02 + PAE)',
    badge: '108/108 SHA-256 · 15/16 PAE',
    badgeClass: 'pass',
    rows: [
      { label: 'PORT-02 visual integrity', value: '108/108 files SHA-256 verified', cls: 'delta-good' },
      { label: 'PAE PORT-03 audio suite', value: '15/16 groups pass (CC0-1.0 SoundBank)', cls: 'delta-good' },
      { label: 'Unified Beta PORT-03 AV', value: 'Not completed · documented as open', cls: 'delta-bad' }
    ],
    finding: 'Finding: Small-AI declarative JSON scenes validate deterministically, while open audio peak/onset defects stay logged in FREEZE_MANIFEST.json.',
    link: 'project.html?id=pavi-motion-engine',
    linkLabel: 'Inspect PME case study'
  }
};

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[ch]);
}

function renderBench(key) {
  const panel = document.querySelector('#bench-panel');
  const item = BENCH_DATA[key];
  if (!panel || !item) return;

  panel.innerHTML = `
    <div class="bench-meta">
      <strong>${escapeHTML(item.title)}</strong>
      <span class="bench-badge ${escapeHTML(item.badgeClass)}">${escapeHTML(item.badge)}</span>
    </div>
    <div class="bench-rows">
      ${item.rows.map(row => `
        <div class="bench-row">
          <span>${escapeHTML(row.label)}</span>
          <code class="${escapeHTML(row.cls)}">${escapeHTML(row.value)}</code>
        </div>
      `).join('')}
    </div>
    <p class="bench-finding">${escapeHTML(item.finding)}</p>
    <div class="bench-foot">
      <a href="${escapeHTML(item.link)}">${escapeHTML(item.linkLabel)}</a>
      <span>Local-first evidence</span>
    </div>
  `;
}

document.querySelectorAll('.bench-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.bench-tab').forEach(b => b.setAttribute('aria-selected', 'false'));
    btn.setAttribute('aria-selected', 'true');
    renderBench(btn.dataset.bench);
  });
});

renderBench('astra');

const list = document.querySelector('#project-list');
let allProjects = [];

function renderProjects(filter) {
  if (!list) return;
  const items = filter === 'all'
    ? allProjects
    : allProjects.filter(p => p.category === filter);

  list.innerHTML = items.map((project, index) => {
    const featured = filter === 'all' && index < 2 ? ' is-featured' : '';
    const repoLink = project.repository
      ? `<a href="${escapeHTML(project.repository.url)}" target="_blank" rel="noopener noreferrer">GitHub</a>`
      : '';
    const studyLink = project.caseStudyUrl
      ? `<a href="${escapeHTML(project.caseStudyUrl)}" target="_blank" rel="noopener noreferrer">Case study</a>`
      : '';

    return `
      <article class="project-row${featured}" id="${escapeHTML(project.id)}">
        <div>
          <h3 class="project-title"><a href="project.html?id=${encodeURIComponent(project.id)}">${escapeHTML(project.name)}</a></h3>
          <span class="project-kind">${escapeHTML(project.kind)}</span>
          <span class="project-status">${escapeHTML(project.status)}</span>
        </div>
        <div class="project-summary">
          <p>${escapeHTML(project.solution)}</p>
          <p class="project-limits"><strong>Verified / Limits:</strong> ${escapeHTML(project.results)}</p>
        </div>
        <div class="project-links">
          <a href="project.html?id=${encodeURIComponent(project.id)}">Full details</a>
          ${repoLink}
          ${studyLink}
        </div>
      </article>
    `;
  }).join('');
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    renderProjects(btn.dataset.filter);
  });
});

if (list) {
  fetch('projects.json')
    .then(response => {
      if (!response.ok) throw new Error(`Project data returned ${response.status}`);
      return response.json();
    })
    .then(projects => {
      allProjects = projects;
      renderProjects('all');
    })
    .catch(() => {
      list.textContent = 'Project data could not be loaded. Open this portfolio through a local static server.';
    });
}
