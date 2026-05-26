// translations.js

// Check for saved language or default to 'fr'
let currentLang = localStorage.getItem('lang') || 'fr';

async function loadTranslations(lang) {
  try {
    // Determine the base path based on whether we are in the admin folder or root
    const basePath = window.location.pathname.includes('/admin/') ? '../' : './';
    const response = await fetch(`${basePath}translations/${lang}.json`);
    const translations = await response.json();
    
    // Update DOM elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[key]) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = translations[key];
        } else {
          el.textContent = translations[key];
        }
      }
    });

    // Update the toggle button text
    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.textContent = lang === 'fr' ? 'EN' : 'FR';
    }

    // Trigger an event so other scripts know translation is done
    document.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));

  } catch (error) {
    console.error('Error loading translations:', error);
  }
}

function toggleLanguage() {
  currentLang = currentLang === 'fr' ? 'en' : 'fr';
  localStorage.setItem('lang', currentLang);
  loadTranslations(currentLang);
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  loadTranslations(currentLang);
  
  const langBtn = document.getElementById('langToggle');
  if (langBtn) {
    langBtn.addEventListener('click', toggleLanguage);
  }
});
