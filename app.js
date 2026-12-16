const I18N = {
  en: {
    nav_projects: 'Projects',
    nav_method: 'Method',
    nav_ai: 'Applied AI',
    nav_cvs: 'CVs',
    nav_contact: 'Contact',
    hero_title: 'Automotive diagnostics applied to AI evaluation and technical QA.',
    hero_lead: 'I design A/B evaluation harnesses, schema validation suites, and deterministic test pipelines across Python, JavaScript, and C/C++.',
    hero_note: 'Independent portfolio work under Beyond Systems. Software implementation is predominantly AI-assisted; I own problem framing, acceptance rubrics, verification checks, and negative-result reporting.',
    hero_btn_projects: 'Explore projects',
    hero_btn_ai: 'Applied AI Studies',
    hero_btn_cv: 'Download CV',
    proj_title: 'Selected engineering & evaluation work',
    proj_sub: 'Each record separates verified execution, quality scores, and unresolved limitations.',
    f_all: 'Featured (6)',
    f_ai: 'AI Evals & QA',
    f_auto: 'Automotive & Embedded',
    f_sim: 'Simulation & Motion',
    method_title: 'From vehicle fault-tracing to LLM & software QA.',
    method_p1: 'Years of hands-on engine diagnostics, scan-tool telemetry, and programmable ECU tuning shaped how I test software: observe symptoms, isolate variables, run repeatable checks, and refuse unverified claims.',
    method_p2: 'Beyond Systems is my independent portfolio identity based in Chapecó, Brazil, not a registered company or corporate employment history.',
    method_btn: 'View CV & PDFs',
    step1_t: '1. Define acceptance & schema contracts',
    step1_p: 'Separate absent, undocumented, and unknown states explicitly; reject malformed or duplicate inputs before downstream execution.',
    step2_t: '2. Run isolated A/B & regression checks',
    step2_p: 'Compare baseline vs. treatment under fixed model/seed pins, distinguishing execution failures from functional or semantic regressions.',
    step3_t: '3. Preserve negative results & limits',
    step3_p: 'Record when an optimization loses (4/5 Codex Native wins over Astra Lean MCP) or when a checkpoint must not be promoted (Ester G14 R4).',
    contact_title: 'Open to remote AI Evaluation, Technical QA, and Domain Specialist roles.',
    contact_p1: 'Available for remote work in Brazil and internationally, as well as on-site roles in Santa Catarina. No foreign work authorization is claimed.',
    contact_p2: 'Technical documentation available in English and Portuguese (PT-BR).',
    show_more: 'Show 5 archived & simulation studies',
    show_less: 'Show top 6 featured only',
    verified_label: 'Verified / Limits:',
    full_details: 'Full details',
    case_study: 'Case study'
  },
  pt: {
    nav_projects: 'Projetos',
    nav_method: 'Método',
    nav_ai: 'Applied AI',
    nav_cvs: 'Currículos',
    nav_contact: 'Contato',
    hero_title: 'Diagnóstico automotivo aplicado à avaliação de IA e QA técnico.',
    hero_lead: 'Projeto harnesses de avaliação A/B, suítes de validação de schema e pipelines determinísticos em Python, JavaScript e C/C++.',
    hero_note: 'Trabalho independente de portfólio sob a marca Beyond Systems. A implementação de código é predominantemente assistida por IA; assumo a definição do problema, critérios de aceite, testes e registro de resultados negativos.',
    hero_btn_projects: 'Explorar projetos',
    hero_btn_ai: 'Estudos de Applied AI',
    hero_btn_cv: 'Baixar Currículo',
    proj_title: 'Projetos selecionados de engenharia e avaliação',
    proj_sub: 'Cada registro separa execução verificada, notas de qualidade e limitações em aberto.',
    f_all: 'Principais (6)',
    f_ai: 'AI Evals & QA',
    f_auto: 'Automotivo & Embarcados',
    f_sim: 'Simulação & Motion',
    method_title: 'Do diagnóstico veicular ao QA de LLMs e software.',
    method_p1: 'Anos de diagnóstico de motores, telemetria por scanner e acerto de injeções programáveis moldaram meu método de QA: observar sintomas, isolar variáveis, rodar testes repetíveis e recusar números não comprovados.',
    method_p2: 'Beyond Systems é minha identidade independente de portfólio em Chapecó, Brasil, não uma empresa formal ou histórico corporativo.',
    method_btn: 'Ver Currículos e PDFs',
    step1_t: '1. Definir contratos de aceite e schema',
    step1_p: 'Separar explicitamente estados ausentes, não documentados e desconhecidos; rejeitar entradas duplicadas ou malformadas antes da execução.',
    step2_t: '2. Rodar comparações A/B e regressão isoladas',
    step2_p: 'Comparar baseline vs. tratamento com modelo e seed fixos, separando falhas de execução de regressões funcionais ou semânticas.',
    step3_t: '3. Preservar resultados negativos e limites',
    step3_p: 'Registrar quando uma otimização perde (4/5 vitórias do Codex Native sobre o MCP do Astra Lean) ou quando um checkpoint não deve ser promovido (Ester G14 R4).',
    contact_title: 'Disponível para vagas remotas em Avaliação de IA, QA Técnico e Especialista de Domínio.',
    contact_p1: 'Disponível para atuação remota no Brasil e exterior, além de vagas presenciais em Santa Catarina. Sem alegação de visto de trabalho estrangeiro.',
    contact_p2: 'Documentação técnica disponível em inglês e português (PT-BR).',
    show_more: 'Mostrar mais 5 estudos e simulações',
    show_less: 'Mostrar apenas os 6 principais',
    verified_label: 'Verificado / Limites:',
    full_details: 'Ver detalhes',
    case_study: 'Estudo de caso'
  }
};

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
    title: 'Beyond Motion Engine (PORT-02 + PAE)',
    badge: '108/108 SHA-256 · 15/16 PAE',
    badgeClass: 'pass',
    rows: [
      { label: 'PORT-02 visual integrity', value: '108/108 files SHA-256 verified', cls: 'delta-good' },
      { label: 'PAE PORT-03 audio suite', value: '15/16 groups pass (CC0-1.0 SoundBank)', cls: 'delta-good' },
      { label: 'Unified Beta PORT-03 AV', value: 'Not completed · documented as open', cls: 'delta-bad' }
    ],
    finding: 'Finding: Small-AI declarative JSON scenes validate deterministically, while open audio peak/onset defects stay logged in FREEZE_MANIFEST.json.',
    link: 'project.html?id=pavi-motion-engine',
    linkLabel: 'Inspect Beyond Motion Engine case study'
  }
};

let currentLang = localStorage.getItem('beyond_lang') === 'pt' ? 'pt' : 'en';
let currentFilter = 'all';
let showAll = false;
let allProjects = [];

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[ch]);
}

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('beyond_lang', lang);
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    if (dict[k]) el.textContent = dict[k];
  });
  const toggleBtn = document.querySelector('#lang-toggle');
  if (toggleBtn) toggleBtn.textContent = lang === 'pt' ? 'EN' : 'PT-BR';
  renderProjects();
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

function renderProjects() {
  const list = document.querySelector('#project-list');
  const expandBox = document.querySelector('#project-expand');
  if (!list) return;

  const dict = I18N[currentLang];
  let items = currentFilter === 'all'
    ? allProjects
    : allProjects.filter(p => p.category === currentFilter);

  const hasHidden = currentFilter === 'all' && !showAll && items.length > 6;
  const visible = hasHidden ? items.slice(0, 6) : items;

  list.innerHTML = visible.map((project, index) => {
    const featured = currentFilter === 'all' && index < 2 ? ' is-featured' : '';
    const repoLink = project.repository
      ? `<a href="${escapeHTML(project.repository.url)}" target="_blank" rel="noopener noreferrer">GitHub</a>`
      : '';
    const studyLink = project.caseStudyUrl
      ? `<a href="${escapeHTML(project.caseStudyUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(dict.case_study)}</a>`
      : '';
    const thumb = Array.isArray(project.media) && project.media.length
      ? `<a class="project-thumb" href="project.html?id=${encodeURIComponent(project.id)}"><img src="${escapeHTML(project.media[0].src)}" alt="${escapeHTML(project.media[0].alt || project.name)}" loading="lazy"></a>`
      : '';

    const solText = currentLang === 'pt' && project.solution_pt ? project.solution_pt : project.solution;
    const resText = currentLang === 'pt' && project.results_pt ? project.results_pt : project.results;

    return `
      <article class="project-row${featured}" id="${escapeHTML(project.id)}">
        <div>
          <h3 class="project-title"><a href="project.html?id=${encodeURIComponent(project.id)}">${escapeHTML(project.name)}</a></h3>
          <span class="project-kind">${escapeHTML(project.kind)}</span>
          <span class="project-status">${escapeHTML(project.status)}</span>
          ${thumb}
        </div>
        <div class="project-summary">
          <p>${escapeHTML(solText)}</p>
          <p class="project-limits"><strong>${escapeHTML(dict.verified_label)}</strong> ${escapeHTML(resText)}</p>
        </div>
        <div class="project-links">
          <a href="project.html?id=${encodeURIComponent(project.id)}">${escapeHTML(dict.full_details)}</a>
          ${repoLink}
          ${studyLink}
        </div>
      </article>
    `;
  }).join('');

  if (expandBox) {
    if (currentFilter === 'all' && allProjects.length > 6) {
      expandBox.innerHTML = `<button type="button" class="btn" id="toggle-all-projects">${escapeHTML(showAll ? dict.show_less : dict.show_more)}</button>`;
      document.querySelector('#toggle-all-projects').addEventListener('click', () => {
        showAll = !showAll;
        renderProjects();
      });
    } else {
      expandBox.innerHTML = '';
    }
  }
}

document.querySelectorAll('.bench-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.bench-tab').forEach(b => b.setAttribute('aria-selected', 'false'));
    btn.setAttribute('aria-selected', 'true');
    renderBench(btn.dataset.bench);
  });
});

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    currentFilter = btn.dataset.filter;
    renderProjects();
  });
});

const langToggle = document.querySelector('#lang-toggle');
if (langToggle) {
  langToggle.addEventListener('click', () => {
    applyLang(currentLang === 'en' ? 'pt' : 'en');
  });
}

renderBench('astra');

fetch('projects.json')
  .then(response => {
    if (!response.ok) throw new Error(`Project data returned ${response.status}`);
    return response.json();
  })
  .then(projects => {
    allProjects = projects;
    applyLang(currentLang);
  })
  .catch(() => {
    const list = document.querySelector('#project-list');
    if (list) list.textContent = 'Project data could not be loaded. Open this portfolio through a local static server.';
  });
