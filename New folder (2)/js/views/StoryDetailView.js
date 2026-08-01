/**
 * Story Detail Reader View Component
 */
window.renderStoryDetailView = function (container, state) {
  const story = window.storiesData.find(s => s.id === state.activeStoryId) || window.storiesData[0];

  container.innerHTML = `
    <div class="story-reader-card">
      <button class="back-btn" onclick="window.appState.navigateTo('stories')" style="margin-bottom: 1.5rem;">
        ➔ Back to Stories
      </button>

      <div class="story-reader-header">
        <div class="story-reader-icon">${story.icon}</div>
        <span class="story-value-badge" style="margin-bottom: 0.5rem;">Value: ${story.value}</span>
        <h1 class="story-reader-title">${story.title}</h1>
        
        <div style="display: flex; justify-content: center; gap: 1rem; margin-top: 1rem;">
          <button class="speak-btn" onclick="window.speechEngine.speak('${story.paragraphs.join(' ').replace(/'/g, "\\'")}')">
            🔊 Listen to Story Narration
          </button>
        </div>
      </div>

      <!-- Story Body -->
      <div class="story-text-body">
        ${story.paragraphs.map(p => `<p style="margin-bottom: 1.25rem;">${p}</p>`).join('')}
      </div>

      <!-- Moral Callout Box -->
      <div class="moral-callout-box">
        <div class="moral-callout-title">🌟 Key Moral Takeaway</div>
        <div class="moral-callout-text">"${story.moral}"</div>
      </div>

      <!-- Emoji Reaction Box -->
      <div class="story-reaction-box">
        <h4 style="font-size: 1.1rem; color: var(--text-dark);">How did this story make you feel?</h4>
        <div class="reaction-emojis">
          <button class="reaction-btn" onclick="window.appState.reactToStory('😊')">😊</button>
          <button class="reaction-btn" onclick="window.appState.reactToStory('❤️')">❤️</button>
          <button class="reaction-btn" onclick="window.appState.reactToStory('🌟')">🌟</button>
          <button class="reaction-btn" onclick="window.appState.reactToStory('👏')">👏</button>
        </div>
      </div>
    </div>
  `;
};
