// projects.js

let allProjects = [];

async function loadProjects() {
  try {
    const response = await fetch('./data/projects.json');
    let baseProjects = await response.json();

    // Check LocalStorage for dynamically added admin projects
    const adminProjects = JSON.parse(localStorage.getItem('admin_projects') || '[]');
    allProjects = [...baseProjects, ...adminProjects];

    renderProjects(allProjects, currentLang, 'all');
  } catch (error) {
    console.error('Error loading projects:', error);
  }
}

function renderProjects(projects, lang, filterCategory) {
  const container = document.getElementById('projects-container');
  if (!container) return;

  let filtered = projects;
  if (filterCategory !== 'all') {
    filtered = projects.filter(p => p.category.toLowerCase().includes(filterCategory.toLowerCase()));
  }

  container.innerHTML = filtered.map(project => {
    const title = project.title[lang] || project.title;
    const desc = project.description ? project.description[lang] || project.description : '';
    const dateStr = project.date ? (project.date[lang] || project.date) : '';

    return `
      <div class="project-card hover-scale slide-up">
        <div class="project-content">
          <h3 class="project-title">${title}</h3>
          <div class="project-date">${dateStr} | ${project.category}</div>
          <p class="project-desc">${desc}</p>
          <div class="skill-tags" style="margin-bottom: 1.5rem;">
            ${(project.technologies || []).map(tech => `<span class="skill-tag" style="font-size: 0.75rem; padding: 0.3rem 0.6rem;">${tech}</span>`).join('')}
          </div>

        </div>
      </div>
    `;
  }).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  loadProjects();

  // Filtering Logic
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      const filter = e.target.getAttribute('data-filter');
      renderProjects(allProjects, currentLang, filter);
    });
  });
});

document.addEventListener('languageChanged', (e) => {
  const activeFilterBtn = document.querySelector('.filter-btn.active');
  const filter = activeFilterBtn ? activeFilterBtn.getAttribute('data-filter') : 'all';
  renderProjects(allProjects, e.detail.lang, filter);
});

