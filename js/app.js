// app.js

async function loadProfileData() {
  try {
    const response = await fetch('./data/profile.json');
    const profile = await response.json();
    return profile;
  } catch (error) {
    console.error('Error loading profile:', error);
    return null;
  }
}

async function loadSkillsData() {
  try {
    const response = await fetch('./data/skills.json');
    const skills = await response.json();
    return skills;
  } catch (error) {
    console.error('Error loading skills:', error);
    return null;
  }
}

async function loadCertificationsData() {
  try {
    const response = await fetch('./data/certifications.json');
    const certs = await response.json();
    return certs;
  } catch (error) {
    console.error('Error loading certifications:', error);
    return null;
  }
}

function updateProfileDOM(profile, lang) {
  if (!profile) return;

  const titleEl = document.getElementById('profile-title');
  if (titleEl && profile.title) titleEl.textContent = profile.title[lang];

  const summaryEl = document.getElementById('profile-summary');
  if (summaryEl && profile.summary) summaryEl.textContent = profile.summary[lang];

  // Education list
  const eduList = document.getElementById('education-list');
  if (eduList && profile.education) {
    eduList.innerHTML = profile.education.map(edu => `
      <li style="margin-bottom: 1rem;">
        <strong>${edu.degree[lang]}</strong><br>
        <span style="color: var(--text-muted); font-size: 0.9rem;">${edu.school} | ${edu.location} | ${edu.period}</span>
      </li>
    `).join('');
  }

  // Extracurricular list
  const extraList = document.getElementById('extra-list');
  if (extraList && profile.extracurricular) {
    extraList.innerHTML = profile.extracurricular.map(ext => `
      <li style="margin-bottom: 0.5rem;">
        <strong>${ext.role[lang]}</strong> - ${ext.organization}
      </li>
    `).join('');
  }

  // Soft skills
  const softSkillsList = document.getElementById('soft-skills-list');
  if (softSkillsList && profile.soft_skills) {
    softSkillsList.innerHTML = profile.soft_skills[lang].map(skill => `
      <span class="skill-tag">${skill}</span>
    `).join('');
  }
}

function updateSkillsDOM(skills, lang) {
  const skillsContainer = document.getElementById('skills-container');
  if (!skillsContainer || !skills) return;

  skillsContainer.innerHTML = skills.map(category => `
    <div class="skill-category hover-scale">
      <h3>${category.category[lang]}</h3>
      <div class="skill-tags">
        ${category.items.map(item => `<span class="skill-tag">${item}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

function updateCertificationsDOM(certs, lang) {
  const certContainer = document.getElementById('certifications-container');
  if (!certContainer || !certs) return;

  certContainer.innerHTML = certs.map(cert => `
    <div class="cert-card hover-scale">
      ${cert.image ? `
        <img
          class="cert-photo"
          src="${cert.image}"
          alt="${cert.title}"
          onerror="this.style.display='none'"
        />
      ` : ''}
      <h3 class="cert-title">${cert.title}</h3>
      <div class="cert-issuer">${cert.issuer}</div>
      <div class="cert-desc">${cert.description ? cert.description[lang] : ''}</div>
    </div>
  `).join('');
}

let cachedProfile, cachedSkills, cachedCerts;

document.addEventListener('DOMContentLoaded', async () => {
  cachedProfile = await loadProfileData();
  cachedSkills = await loadSkillsData();
  cachedCerts = await loadCertificationsData();

  updateProfileDOM(cachedProfile, currentLang);
  updateSkillsDOM(cachedSkills, currentLang);
  updateCertificationsDOM(cachedCerts, currentLang);
});

document.addEventListener('languageChanged', (e) => {
  const lang = e.detail.lang;
  updateProfileDOM(cachedProfile, lang);
  updateSkillsDOM(cachedSkills, lang);
  updateCertificationsDOM(cachedCerts, lang);
});
