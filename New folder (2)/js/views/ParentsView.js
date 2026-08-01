/**
 * Parents & Teachers View Component
 */
window.renderParentsView = function (container, state) {
  container.innerHTML = `
    <div style="background: white; border-radius: var(--radius-lg); padding: 2.5rem; border: 3px solid #D0E1F9; box-shadow: var(--shadow-soft);">
      <h2 style="font-size: 2rem; color: var(--text-dark); margin-bottom: 0.5rem;">👨‍👩‍👧 For Parents & Teachers</h2>
      <p style="color: var(--text-muted); font-size: 1.1rem; margin-bottom: 2rem;">
        WonderKids Academy is designed as a safe, encouraging, and highly educational portal aligned with early primary school standards (Class 1 to Class 5).
      </p>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem; margin-bottom: 2.5rem;">
        <div style="background: var(--bg-sky); padding: 1.5rem; border-radius: var(--radius-md);">
          <h3 style="color: var(--color-secondary); margin-bottom: 0.5rem;">🛡️ Safe & Ad-Free</h3>
          <p style="font-size: 0.95rem; color: var(--text-muted);">100% child-friendly environment with zero external ads, popups, or external tracking links.</p>
        </div>

        <div style="background: var(--bg-peach); padding: 1.5rem; border-radius: var(--radius-md);">
          <h3 style="color: var(--color-primary); margin-bottom: 0.5rem;">📚 Comprehensive Pedagogy</h3>
          <p style="font-size: 0.95rem; color: var(--text-muted);">Combines English Phonics & Grammar, Maths Operations, Devanagari Hindi, and Slow EVS Explainer Decks.</p>
        </div>

        <div style="background: var(--bg-mint); padding: 1.5rem; border-radius: var(--radius-md);">
          <h3 style="color: var(--color-success); margin-bottom: 0.5rem;">💡 Character & Moral Values</h3>
          <p style="font-size: 0.95rem; color: var(--text-muted); font-weight: 500;">Integrates age-appropriate moral stories teaching honesty, empathy, courage, and teamwork.</p>
        </div>
      </div>

      <h3 style="font-size: 1.4rem; margin-bottom: 1rem;">📊 Current Student Learning Progress</h3>
      <div style="background: #F8FAFC; padding: 1.5rem; border-radius: var(--radius-md); border: 2px solid #E2E8F0; margin-bottom: 2rem;">
        <p><strong>Selected Grade:</strong> Class ${state.selectedClass}</p>
        <p><strong>Stars Earned:</strong> ${state.starsCount} 🌟</p>
        <p><strong>Learning Streak:</strong> ${state.streakDays} Days 🔥</p>
      </div>

      <button class="btn-secondary-lg" onclick="window.appState.resetProgress()">
        🔄 Reset Progress Stats
      </button>
    </div>
  `;
};
