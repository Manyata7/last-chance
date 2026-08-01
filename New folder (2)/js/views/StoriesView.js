/**
 * Stories Grid View Component ("Little Stories, Big Lessons")
 */
window.renderStoriesView = function (container, state) {
  container.innerHTML = `
    <div class="section-header">
      <div>
        <h2 class="section-title">📖 Little Stories, Big Lessons</h2>
        <p class="section-subtitle">Heartwarming moral stories that teach kindness, honesty, courage & sharing!</p>
      </div>
    </div>

    <div class="stories-grid">
      ${window.storiesData.map(story => `
        <div class="story-card" onclick="window.appState.openStory('${story.id}')">
          <div class="story-cover-icon" style="background: ${story.bg};">${story.icon}</div>
          <span class="story-value-badge">✨ Value: ${story.value}</span>
          <h3 class="story-card-title">${story.title}</h3>
          <p class="story-card-snippet">${story.snippet}</p>
          <div class="story-card-footer">
            <span>⏱️ ${story.readTime}</span>
            <span>Read Story ➔</span>
          </div>
        </div>
      `).join('')}
    </div>
  `;
};
