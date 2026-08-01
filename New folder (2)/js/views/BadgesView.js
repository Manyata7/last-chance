/**
 * Badges & Stars Gamification View Component
 */
window.renderBadgesView = function (container, state) {
  container.innerHTML = `
    <div class="section-header">
      <div>
        <h2 class="section-title">🌟 My Stars & Learning Badges</h2>
        <p class="section-subtitle">Track your achievements, streaks, and unlocked stickers!</p>
      </div>
    </div>

    <div style="display: flex; gap: 1.5rem; flex-wrap: wrap; margin-bottom: 2rem;">
      <div style="flex: 1; min-width: 240px; background: white; border-radius: var(--radius-lg); padding: 1.5rem; text-align: center; border: 3px solid var(--color-accent); box-shadow: var(--shadow-soft);">
        <div style="font-size: 3.5rem; margin-bottom: 0.5rem;">🌟</div>
        <h3 style="font-size: 2rem; color: var(--color-primary);">${state.starsCount} Stars Collected</h3>
        <p style="color: var(--text-muted);">Earn stars by completing lessons & reading stories!</p>
      </div>

      <div style="flex: 1; min-width: 240px; background: white; border-radius: var(--radius-lg); padding: 1.5rem; text-align: center; border: 3px solid #FFD8BE; box-shadow: var(--shadow-soft);">
        <div style="font-size: 3.5rem; margin-bottom: 0.5rem;">🔥</div>
        <h3 style="font-size: 2rem; color: var(--color-orange);">${state.streakDays} Day Streak</h3>
        <p style="color: var(--text-muted);">You learn every day! Keep it up, superstar!</p>
      </div>
    </div>

    <h3 style="font-size: 1.5rem; margin-bottom: 1rem;">🏆 Unlocked Trophies & Badges</h3>
    <div class="class-grid">
      <div class="class-card c1">
        <div class="class-card-icon">🔤</div>
        <h3 class="class-card-title">ABC Explorer</h3>
        <p class="class-card-desc">Mastered English Alphabets & Phonics!</p>
        <span class="class-card-badge">Unlocked ✓</span>
      </div>

      <div class="class-card c2">
        <div class="class-card-icon">✖️</div>
        <h3 class="class-card-title">Times Table Wizard</h3>
        <p class="class-card-desc">Practiced multiplication tables!</p>
        <span class="class-card-badge">Unlocked ✓</span>
      </div>

      <div class="class-card c3">
        <div class="class-card-icon">🕉️</div>
        <h3 class="class-card-title">हिंदी वर्णमाला Champion</h3>
        <p class="class-card-desc">Learned Swar & Vyanjan!</p>
        <span class="class-card-badge">Unlocked ✓</span>
      </div>

      <div class="class-card c4">
        <div class="class-card-icon">🌿</div>
        <h3 class="class-card-title">EVS Nature Scout</h3>
        <p class="class-card-desc">Watched Science & Social explainers!</p>
        <span class="class-card-badge">Unlocked ✓</span>
      </div>
    </div>
  `;
};
