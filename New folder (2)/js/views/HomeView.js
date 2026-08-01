/**
 * Home View Component
 */
window.renderHomeView = function (container, state) {
  const currentClass = window.curriculumData.classes.find(c => c.id === state.selectedClass) || window.curriculumData.classes[0];
  const featuredStory = window.storiesData[0];

  container.innerHTML = `
    <!-- Hero Welcome Banner -->
    <section class="hero-welcome-card">
      <div class="hero-content">
        <span class="hero-badge">✨ Interactive Learning Portal</span>
        <h1 class="hero-title">Welcome to <span>WonderKids!</span></h1>
        <p class="hero-subtitle">
          Hello superstar! Explore fun lessons in English, Maths, Hindi & EVS, plus read inspiring moral stories with friendly mascots!
        </p>
        <div class="hero-actions">
          <button class="btn-primary-lg" onclick="window.appState.navigateTo('subjectGrid')">
            🚀 Start ${currentClass.name} Lessons
          </button>
          <button class="btn-secondary-lg" onclick="window.appState.navigateTo('stories')">
            📖 Little Stories Corner
          </button>
        </div>
      </div>

      <div class="hero-teacher-wrapper">
        <div class="hero-teacher-avatar" title="Ms. Clara says Hello!">👩‍🏫</div>
        <div class="hero-teacher-bubble">"Ready to learn today?"</div>
      </div>
    </section>

    <!-- Choose Your Class Section -->
    <section>
      <div class="section-header">
        <div>
          <h2 class="section-title">🌟 Choose Your Class</h2>
          <p class="section-subtitle">Tap your grade level to unlock tailored subjects and interactive exercises!</p>
        </div>
      </div>

      <div class="class-grid">
        ${window.curriculumData.classes.map(c => `
          <div class="class-card ${c.themeClass} ${c.id === state.selectedClass ? 'selected-card' : ''}" onclick="window.appState.selectClass(${c.id})">
            <div class="class-card-icon">${c.icon}</div>
            <h3 class="class-card-title">${c.name}</h3>
            <span class="class-card-age">${c.ageGroup}</span>
            <p class="class-card-desc">${c.description}</p>
            <div class="class-card-badge">
              ${c.id === state.selectedClass ? 'Current Active Class ✓' : 'Explore Grade ➔'}
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- Featured Story Teaser -->
    <section>
      <div class="section-header">
        <h2 class="section-title">📖 Featured Story of the Day</h2>
      </div>

      <div class="featured-story-banner" onclick="window.appState.openStory('${featuredStory.id}')" style="cursor: pointer;">
        <div class="featured-story-img">${featuredStory.icon}</div>
        <div class="featured-story-body">
          <span class="featured-moral-tag">Moral: ${featuredStory.value}</span>
          <h3 class="featured-story-title">${featuredStory.title}</h3>
          <p class="featured-story-desc">${featuredStory.snippet}</p>
          <button class="btn-primary-lg" style="padding: 0.5rem 1.25rem; font-size: 0.95rem;">
            Read Story & Audio Narration ➔
          </button>
        </div>
      </div>
    </section>
  `;
};
