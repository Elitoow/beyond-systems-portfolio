const list = document.querySelector('#project-list');

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
}

if (list) {
  fetch('projects.json')
    .then(response => {
      if (!response.ok) throw new Error(`Project data returned ${response.status}`);
      return response.json();
    })
    .then(projects => {
      list.innerHTML = projects.map((project, index) => {
        const repository = project.repository
          ? `<a class="repo-link" href="${escapeHTML(project.repository.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(project.repository.label)} ↗</a>`
          : '';
        return `<article class="project-row" id="${escapeHTML(project.id)}">
          <div><h3><a href="project.html?id=${encodeURIComponent(project.id)}">${escapeHTML(project.name)} ↗</a></h3><span class="project-kind">${escapeHTML(project.kind)}</span></div>
          <div class="project-summary"><p>${escapeHTML(project.solution)}</p><small>${escapeHTML(project.status)}</small>${repository}</div>
        </article>`;
      }).join('');
    })
    .catch(() => {
      list.textContent = 'Project data could not be loaded. Open this portfolio through a local static server.';
    });
}
