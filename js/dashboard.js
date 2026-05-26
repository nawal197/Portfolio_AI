// dashboard.js

// Simple script to simulate some dynamic chart or data updating for the Dashboard section
document.addEventListener('DOMContentLoaded', () => {
  const chartContainer = document.querySelector('.chart-container');
  if (chartContainer) {
    // A CSS-based mock chart or simply dynamic text
    chartContainer.innerHTML = `
      <div style="width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center;">
        <h4 style="margin-bottom: 1rem; color: var(--secondary)">Skill Distribution (Mock)</h4>
        <div style="display: flex; gap: 1rem; align-items: flex-end; height: 150px; width: 80%; justify-content: center; border-bottom: 1px solid var(--border)">
          <div style="width: 40px; height: 80%; background: var(--primary); border-radius: 4px 4px 0 0;" title="AI"></div>
          <div style="width: 40px; height: 60%; background: var(--secondary); border-radius: 4px 4px 0 0;" title="Data Analysis"></div>
          <div style="width: 40px; height: 40%; background: var(--hover); border-radius: 4px 4px 0 0;" title="Web Dev"></div>
          <div style="width: 40px; height: 90%; background: var(--primary); border-radius: 4px 4px 0 0;" title="Python"></div>
        </div>
      </div>
    `;
  }
});
