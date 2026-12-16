function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[ch]);
}

function renderProject(project, element) {
  const media = Array.isArray(project.media) ? project.media : [];
  const mediaSection = media.length
    ? `<div class="proof-gallery">${media.map(item => `<div class="proof-frame"><img src="${escapeHTML(item.src)}" alt="${escapeHTML(item.alt || project.name)}" loading="lazy"></div>`).join('')}</div>`
    : '';
  const repo = project.repository
    ? `<a class="btn btn-primary" href="${escapeHTML(project.repository.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(project.repository.label)}</a>`
    : '';
  const caseStudy = project.caseStudyUrl
    ? `<a class="btn" href="${escapeHTML(project.caseStudyUrl)}" target="_blank" rel="noopener noreferrer">Open Case Study</a>`
    : '';

  document.title = `${project.name} — Elito Pavi`;
  element.innerHTML = `
    <div class="detail-header">
      <span class="status-pill">${escapeHTML(project.kind)} · ${escapeHTML(project.status)}</span>
      <h1>${escapeHTML(project.name)}</h1>
      <p class="detail-lead">${escapeHTML(project.solution)}</p>
    </div>
    ${mediaSection}
    <div class="detail-grid">
      <section class="detail-panel"><h2>Problem</h2><p>${escapeHTML(project.problem)}</p></section>
      <section class="detail-panel"><h2>Role &amp; Contribution</h2><p>${escapeHTML(project.contribution)}</p></section>
      <section class="detail-panel"><h2>Stack &amp; Tooling</h2><p>${escapeHTML(project.technologies)}</p></section>
      <section class="detail-panel"><h2>Measured Results</h2><p>${escapeHTML(project.results)}</p></section>
      <section class="detail-panel"><h2>Evidence Source</h2><p>${escapeHTML(project.evidence)}</p></section>
      <section class="detail-panel"><h2>Known Limitations</h2><p>${escapeHTML(project.limitations)}</p></section>
    </div>
    <section class="detail-panel">
      <h2>Rights &amp; Distribution</h2>
      <p>${escapeHTML(project.rights)}</p>
    </section>
    <div class="detail-actions">
      ${repo}
      ${caseStudy}
      <a class="btn" href="index.html#projects">Back to all projects</a>
    </div>
  `;
}

fetch('projects.json')
  .then(response => {
    if (!response.ok) throw new Error(`Project data returned ${response.status}`);
    return response.json();
  })
  .then(projects => {
    const id = new URLSearchParams(location.search).get('id');
    const project = projects.find(item => item.id === id);
    const element = document.querySelector('#project-detail');
    if (!element) return;
    if (!project) {
      element.innerHTML = `
        <div class="detail-header">
          <h1>Project not found</h1>
          <p class="detail-lead">The requested project ID is not in this edition.</p>
          <div class="detail-actions"><a class="btn btn-primary" href="index.html#projects">Back to all projects</a></div>
        </div>
      `;
      return;
    }
    renderProject(project, element);
  })
  .catch(() => {
    const element = document.querySelector('#project-detail');
    if (element) element.innerHTML = '<p>Project data could not be loaded. Open this page through a local static server.</p>';
  });
