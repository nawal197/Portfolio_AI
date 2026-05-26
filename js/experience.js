// experience.js

let allExperiences = [];

async function loadExperiences() {
  try {
    const response = await fetch('./data/experiences.json');
    allExperiences = await response.json();
    renderExperiences(allExperiences, currentLang);
  } catch (error) {
    console.error('Error loading experiences:', error);
  }
}

function renderExperiences(experiences, lang) {
  const container = document.getElementById('experience-timeline');
  if (!container) return;

  container.innerHTML = experiences.map((exp, index) => {
    const role = exp.role[lang] || exp.role;
    const period = exp.period[lang] || exp.period;
    const missions = exp.missions[lang] || exp.missions;
    
    return `
      <div class="timeline-item">
        <div class="timeline-content hover-scale">
          <h3>${role}</h3>
          <div class="timeline-date">${period}</div>
          <div class="timeline-company">${exp.company} - ${exp.location}</div>
          <ul class="timeline-missions">
            ${missions.map(m => `<li>${m}</li>`).join('')}
          </ul>
          <div class="skill-tags" style="margin-top: 1rem;">
            ${(exp.technologies || []).map(t => `<span class="skill-tag" style="font-size: 0.75rem; padding: 0.3rem 0.6rem;">${t}</span>`).join('')}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  loadExperiences();
});

document.addEventListener('languageChanged', (e) => {
  renderExperiences(allExperiences, e.detail.lang);
});
