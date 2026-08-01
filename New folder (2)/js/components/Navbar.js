/**
 * Navbar Component
 */
window.renderNavbar = function (container, state) {
  const currentClass = window.curriculumData.classes.find(c => c.id === state.selectedClass) || window.curriculumData.classes[0];
  const isMuted = window.soundEngine ? window.soundEngine.muted : false;

  container.innerHTML = `
    <nav class="navbar">
      <div class="navbar-content">
        <!-- Logo -->
        <div class="navbar-brand" onclick="window.appState.navigateTo('home')">
          <div class="brand-icon-wrapper">🏫</div>
          <div class="brand-name">WonderKids <span>Academy</span></div>
        </div>

        <!-- Navigation Links -->
        <div class="navbar-nav">
          <button class="nav-btn ${state.currentView === 'home' ? 'active' : ''}" onclick="window.appState.navigateTo('home')">
            🏠 Home
          </button>

          <!-- Class Dropdown Selector -->
          <div class="class-select-pill">
            <button class="class-select-btn" onclick="window.appState.toggleDropdown('class-menu')">
              <span>${currentClass.name}</span>
              <span>▼</span>
            </button>
            <div id="class-menu" class="class-dropdown-menu" style="display: ${state.dropdownOpen === 'class-menu' ? 'flex' : 'none'};">
              ${window.curriculumData.classes.map(c => `
                <button class="dropdown-item-btn" onclick="window.appState.selectClass(${c.id})">
                  <span>${c.icon} ${c.name}</span>
                  ${c.id === state.selectedClass ? '✓' : ''}
                </button>
              `).join('')}
            </div>
          </div>

          <button class="nav-btn ${state.currentView === 'stories' ? 'active' : ''}" onclick="window.appState.navigateTo('stories')">
            📖 Little Stories
          </button>
          
          <button class="nav-btn ${state.currentView === 'art' ? 'active' : ''}" onclick="window.appState.navigateTo('art')">
            🎨 Art Studio
          </button>

          <button class="nav-btn ${state.currentView === 'badges' ? 'active' : ''}" onclick="window.appState.navigateTo('badges')">
            🌟 Badges (${state.starsCount})
          </button>
        </div>

        <!-- Right Side Stats & Controls -->
        <div class="navbar-right-widgets">
          <div class="streak-badge" title="Daily Learning Streak!">
            🔥 ${state.streakDays} Day Streak!
          </div>

          <button class="sound-toggle-btn" onclick="window.appState.toggleSound()" title="Toggle Sound Narration">
            ${isMuted ? '🔇' : '🔊'}
          </button>
        </div>
      </div>
    </nav>
  `;
};
