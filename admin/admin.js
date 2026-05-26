// admin.js

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('add-project-form');
  const list = document.getElementById('admin-projects-list');

  // Load existing admin projects from LocalStorage
  let adminProjects = JSON.parse(localStorage.getItem('admin_projects') || '[]');

  function renderList() {
    list.innerHTML = adminProjects.map((proj, index) => `
      <div class="admin-list-item">
        <div>
          <strong>${proj.title.en} / ${proj.title.fr}</strong><br>
          <span style="color: var(--text-muted); font-size: 0.9rem;">${proj.category}</span>
        </div>
        <button class="btn btn-danger" onclick="deleteProject(${index})">Delete</button>
      </div>
    `).join('');
  }

  renderList();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const titleEn = document.getElementById('proj-title-en').value;
    const titleFr = document.getElementById('proj-title-fr').value;
    const category = document.getElementById('proj-category').value;

    const newProject = {
      id: 'admin-' + Date.now(),
      title: {
        en: titleEn,
        fr: titleFr
      },
      category: category,
      date: {
        en: 'New',
        fr: 'Nouveau'
      },
      description: {
        en: 'Dynamically added project.',
        fr: 'Projet ajouté dynamiquement.'
      },
      technologies: ["Custom"],
      github_link: "#",
      image: "../assets/images/project-placeholder.jpg"
    };

    adminProjects.push(newProject);
    localStorage.setItem('admin_projects', JSON.stringify(adminProjects));
    renderList();
    form.reset();
  });

  window.deleteProject = function(index) {
    adminProjects.splice(index, 1);
    localStorage.setItem('admin_projects', JSON.stringify(adminProjects));
    renderList();
  };
});
