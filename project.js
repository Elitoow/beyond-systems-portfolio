function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
}

function renderProject(project, element) {
  const media = Array.isArray(project.media) ? project.media : [];
  const mediaSection = media.length
    ? `<h2 class="gallery-title">Selected evidence</h2><div class="evidence-grid">${media.map(item => `<figure class="evidence-figure"><img src="${escapeHTML(item.src)}" alt="${escapeHTML(item.caption)}" loading="lazy"><figcaption>${escapeHTML(item.caption)}</figcaption></figure>`).join('')}</div>`
    : '';
  const repo = project.repository
    ? `<a class="text-link repo-detail-link" href="${escapeHTML(project.repository.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(project.repository.label)} ↗</a>`
    : '';
  const caseStudy = project.caseStudyUrl
    ? `<a class="text-link" href="${escapeHTML(project.caseStudyUrl)}" target="_blank" rel="noopener noreferrer">Read the project case study ↗</a>`
    : '';

  document.title = `${project.name} — Elito Pavi`;
  element.innerHTML = `
    <p class="eyebrow">PROJECT / ${escapeHTML(project.kind)}</p>
    <span class="project-status">${escapeHTML(project.status)}</span>
    <h1>${escapeHTML(project.name)}</h1>
    <p class="detail-lead">${escapeHTML(project.solution)}</p>
    <div class="detail-grid">
      <section><h2>Problem</h2><p>${escapeHTML(project.problem)}</p></section>
      <section><h2>Elito’s contribution</h2><p>${escapeHTML(project.contribution)}</p></section>
      <section><h2>Technology</h2><p>${escapeHTML(project.technologies)}</p></section>
      <section><h2>Results</h2><p>${escapeHTML(project.results)}</p></section>
      <section><h2>Evidence</h2><p>${escapeHTML(project.evidence)}</p></section>
      <section><h2>Limitations</h2><p>${escapeHTML(project.limitations)}</p></section>
    </div>
    ${mediaSection}
    <section class="rights-note"><h2>Rights &amp; distribution</h2><p>${escapeHTML(project.rights)}</p></section>
    ${repo}
    ${caseStudy}
    <a class="text-link" href="index.html#projects">← All projects</a>`;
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
      element.innerHTML = '<p class="eyebrow">PROJECT / NOT FOUND</p><h1>Not in<br><em>this edition.</em></h1><a class="text-link" href="index.html#projects">Back to selected work ↗</a>';
      return;
    }
    renderProject(project, element);
  })
  .catch(() => {
    const element = document.querySelector('#project-detail');
    if (element) element.innerHTML = '<p>Project data could not be loaded. Open this page through a local static server.</p>';
  });
