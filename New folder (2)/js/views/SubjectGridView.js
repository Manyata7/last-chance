/**
 * Subject Grid View Component
 */
window.renderSubjectGridView = function (container, state) {
  const currentClass = window.curriculumData.classes.find(c => c.id === state.selectedClass) || window.curriculumData.classes[0];

  container.innerHTML = `
    <div class="section-header">
      <div>
        <button class="back-btn" onclick="window.appState.navigateTo('home')" style="margin-bottom: 0.75rem;">
          ➔ Back to Classes
        </button>
        <h2 class="section-title">${currentClass.title}</h2>
        <p class="section-subtitle">Select a subject below to launch fun lessons, quizzes, and animated explainers!</p>
      </div>
    </div>

    <div class="subject-grid">
      ${window.curriculumData.subjects.map(s => `
        <div class="subject-card ${s.colorClass}" onclick="window.appState.openSubject('${s.id}')">
          <div class="subject-icon-box">${s.icon}</div>
          <h3 class="subject-title">${s.name}</h3>
          <p class="subject-desc">${s.description}</p>
          <div class="subject-topics-count">
            <span>✨ Grade ${currentClass.id} Curriculum</span>
            <span>➔</span>
          </div>
        </div>
      `).join('')}

      <!-- Art & Fun Studio Card -->
      <div class="subject-card art" onclick="window.appState.navigateTo('art')">
        <div class="subject-icon-box">🎨</div>
        <h3 class="subject-title">Art & Fun Studio</h3>
        <p class="subject-desc">Freehand rainbow drawing, stamp stickers, and creative canvas!</p>
        <div class="subject-topics-count">
          <span>🎨 Creative Zone</span>
          <span>➔</span>
        </div>
      </div>
    </div>
  `;
};
