/**
 * Lesson View Engine - Interactive lessons for English, Maths, Hindi & EVS
 */
window.renderLessonView = function (container, state) {
  const currentClassId = state.selectedClass;
  const subjectId = state.activeSubject;
  const subjectData = window.curriculumData.subjects.find(s => s.id === subjectId);
  const lessonData = window.curriculumData.lessons[subjectId]?.[currentClassId];

  if (!lessonData) {
    container.innerHTML = `
      <div class="lesson-container">
        <button class="back-btn" onclick="window.appState.navigateTo('subjectGrid')">➔ Back to Subjects</button>
        <h2 class="lesson-title" style="margin-top: 1rem;">Lesson Coming Soon!</h2>
      </div>
    `;
    return;
  }

  // Header wrapper
  let html = `
    <div class="lesson-container">
      <div class="lesson-header">
        <button class="back-btn" onclick="window.appState.navigateTo('subjectGrid')">➔ Back to Subjects</button>
        <div class="lesson-title-area">
          <span class="lesson-topic-tag">${subjectData.name} • Class ${currentClassId}</span>
          <h2 class="lesson-title">${lessonData.title}</h2>
        </div>
      </div>
      <p class="section-subtitle" style="margin-bottom: 1.5rem;">${lessonData.description}</p>
  `;

  // Render by lesson type
  if (lessonData.type === 'alphabet') {
    html += renderAlphabetModule(lessonData, state);
  } else if (lessonData.type === 'sentenceBuilder' || lessonData.type === 'hindiSentence') {
    html += renderSentenceModule(lessonData, state);
  } else if (lessonData.type === 'mathsClass1' || lessonData.type === 'mathsClass2' || lessonData.type === 'mathsClass3' || lessonData.type === 'mathsClass4' || lessonData.type === 'mathsClass5') {
    html += renderMathsModule(lessonData, state);
  } else if (lessonData.type === 'hindiVarnmala') {
    html += renderHindiVarnmalaModule(lessonData, state);
  } else if (lessonData.type === 'hindi2Letter') {
    html += renderHindiWordsModule(lessonData, state);
  } else if (lessonData.type === 'evsTheater') {
    html += renderEvsTheaterModule(lessonData, state);
  }

  html += `</div>`;
  container.innerHTML = html;

  // Post-render setup (listeners / state restoration)
  setupLessonInteractions(lessonData, state);
};

// ----------------------------------------------------------------------------
// 1. English ABC Alphabet Engine
// ----------------------------------------------------------------------------
function renderAlphabetModule(lessonData, state) {
  const activeIndex = state.activeLetterIndex || 0;
  const item = lessonData.letters[activeIndex];

  return `
    <div class="alphabet-grid">
      ${lessonData.letters.map((l, idx) => `
        <div class="letter-card ${idx === activeIndex ? 'active' : ''}" onclick="window.appState.selectLetter(${idx})">
          ${l.letter}
        </div>
      `).join('')}
    </div>

    <div class="letter-display-box">
      <div class="letter-big">${item.letter} ${item.letter.toLowerCase()}</div>
      <div class="letter-illustration">${item.icon}</div>
      <div class="letter-word">${item.letter} is for ${item.word}!</div>
      <button class="speak-btn" onclick="window.speechEngine.speak('${item.sound}')">
        🔊 Hear Sound & Sentence
      </button>
    </div>
  `;
}

// ----------------------------------------------------------------------------
// 2. Interactive Sentence Builder Engine
// ----------------------------------------------------------------------------
function renderSentenceModule(lessonData, state) {
  const sIndex = state.activeSentenceIndex || 0;
  const sentenceList = lessonData.sentences || [];
  const sentenceObj = sentenceList[sIndex] || sentenceList[0];

  if (!sentenceObj) return '<p>No sentence builder exercises available.</p>';

  // Shuffle words for bank if not initialized
  if (!state.currentWordBank || state.currentWordBankSentence !== sentenceObj.target) {
    const origWords = sentenceObj.words || sentenceObj.target.split(' ');
    state.currentWordBank = [...origWords].sort(() => Math.random() - 0.5);
    state.currentWordDrop = [];
    state.currentWordBankSentence = sentenceObj.target;
  }

  return `
    <div class="sentence-builder-box">
      <div class="sentence-target">
        🎯 Build the Sentence (${sIndex + 1}/${sentenceList.length}):
        <br><em style="color: var(--text-dark); font-size: 1.1rem;">"${sentenceObj.target}"</em>
      </div>

      <div class="word-drop-zone" id="word-drop-zone">
        ${state.currentWordDrop.length === 0 ? '<span style="color: var(--text-muted);">Tap word tiles below to build the sentence...</span>' : ''}
        ${state.currentWordDrop.map((word, idx) => `
          <div class="word-tile" onclick="window.appState.removeWordFromDrop(${idx})">${word}</div>
        `).join('')}
      </div>

      <div class="word-bank">
        ${state.currentWordBank.map((word, idx) => `
          <div class="word-tile" onclick="window.appState.addWordToDrop(${idx})">${word}</div>
        `).join('')}
      </div>

      <div style="display: flex; gap: 1rem; align-items: center;">
        <button class="btn-primary-lg" onclick="window.appState.checkSentence('${sentenceObj.target}')">
          Check Sentence ✓
        </button>
        <button class="speak-btn" onclick="window.speechEngine.speak('${sentenceObj.target}')">
          🔊 Read Sentence
        </button>
      </div>
    </div>
  `;
}

// ----------------------------------------------------------------------------
// 3. Maths Playground Engine (Counting, Addition/Subtraction & Times Tables)
// ----------------------------------------------------------------------------
function renderMathsModule(lessonData, state) {
  const selectedTable = state.activeTimesTable || 2;
  const countVal = state.mathsCountVal || 5;

  let html = `
    <!-- Visual Counting Sub-Section -->
    <div style="background: white; border-radius: var(--radius-md); padding: 1.5rem; margin-bottom: 2rem; border: 2px solid var(--bg-sky);">
      <h3 style="margin-bottom: 1rem; font-size: 1.3rem;">🍎 Animated Visual Counting (1 to ${lessonData.maxNumber})</h3>
      <div class="number-stepper">
        <button class="step-btn" onclick="window.appState.updateMathsCount(-1)">-</button>
        <span class="step-count-display">${countVal}</span>
        <button class="step-btn" onclick="window.appState.updateMathsCount(1)">+</button>
      </div>

      <div class="counting-item-grid">
        ${Array.from({ length: countVal }).map((_, i) => `
          <div class="visual-count-object" onclick="window.soundEngine.playPop(); window.speechEngine.speak('${i + 1}')" title="Tap to count!">
            🍎
          </div>
        `).join('')}
      </div>
      <p style="text-align: center; color: var(--text-muted); font-size: 0.9rem;">Tap any apple to hear its number sound!</p>
    </div>

    <!-- Times Tables Sub-Section -->
    <div style="background: white; border-radius: var(--radius-md); padding: 1.5rem; border: 2px solid var(--bg-peach);">
      <h3 style="margin-bottom: 0.5rem; font-size: 1.3rem;">✖️ Animated Times Tables (1 to ${lessonData.maxTable})</h3>
      <p style="color: var(--text-muted); margin-bottom: 1rem;">Select a multiplication table and tap cards to reveal answers & voice recitation!</p>

      <div class="tables-selector">
        ${Array.from({ length: lessonData.maxTable }).map((_, idx) => {
          const tableNum = idx + 1;
          return `
            <button class="table-num-btn ${tableNum === selectedTable ? 'active' : ''}" onclick="window.appState.selectTimesTable(${tableNum})">
              ${tableNum}
            </button>
          `;
        }).join('')}
      </div>

      <div class="times-table-grid">
        ${Array.from({ length: 10 }).map((_, idx) => {
          const mult = idx + 1;
          const ans = selectedTable * mult;
          const cardKey = `t_${selectedTable}_${mult}`;
          const isRevealed = state.revealedTableCards?.[cardKey];

          return `
            <div class="table-card" onclick="window.appState.toggleTableCard('${cardKey}', '${selectedTable} times ${mult} is ${ans}')">
              <div class="table-card-expr">${selectedTable} × ${mult} = ?</div>
              <div class="table-card-ans ${isRevealed ? '' : 'hidden-ans'}">
                ${isRevealed ? ans : 'Tap to reveal ✨'}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  return html;
}

// ----------------------------------------------------------------------------
// 4. Hindi Varnmala Engine (स्वर & व्यंजन)
// ----------------------------------------------------------------------------
function renderHindiVarnmalaModule(lessonData, state) {
  const activeTab = state.activeHindiTab || 'swar';
  const charList = activeTab === 'swar' ? lessonData.swar : lessonData.vyanjan;

  return `
    <div class="varnmala-tabs">
      <button class="v-tab-btn ${activeTab === 'swar' ? 'active' : ''}" onclick="window.appState.setHindiTab('swar')">
        स्वर (अ - अः)
      </button>
      <button class="v-tab-btn ${activeTab === 'vyanjan' ? 'active' : ''}" onclick="window.appState.setHindiTab('vyanjan')">
        व्यंजन (क - ज्ञ)
      </button>
    </div>

    <div class="varnmala-grid">
      ${charList.map(item => `
        <div class="varnmala-card" onclick="window.speechEngine.speak('${item.char} से ${item.word}', 'hi-IN')">
          <div class="varnmala-card-char hindi-text">${item.char}</div>
          <div style="font-size: 1.8rem;">${item.icon}</div>
          <div class="varnmala-card-sub hindi-text">${item.word}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderHindiWordsModule(lessonData, state) {
  return `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
      ${lessonData.words.map(w => `
        <div class="varnmala-card" onclick="window.speechEngine.speak('${w.word}', 'hi-IN')">
          <div style="font-size: 3rem;">${w.icon || '📝'}</div>
          <div class="varnmala-card-char hindi-text" style="font-size: 2.2rem; color: var(--color-primary);">${w.word}</div>
          <div style="font-size: 0.9rem; font-weight: 700; color: var(--text-muted);">${w.meaning || w.breakdown}</div>
          <button class="speak-btn" style="padding: 0.3rem 0.8rem; font-size: 0.85rem; margin-top: 0.5rem;" onclick="event.stopPropagation(); window.speechEngine.speak('${w.word}', 'hi-IN')">
            🔊 सुनिए
          </button>
        </div>
      `).join('')}
    </div>
  `;
}

// ----------------------------------------------------------------------------
// 5. EVS Explainer Theater Engine (Slow, Animated Visual Slide Deck)
// ----------------------------------------------------------------------------
function renderEvsTheaterModule(lessonData, state) {
  const slideIdx = state.activeEvsSlideIndex || 0;
  const slide = lessonData.slides[slideIdx] || lessonData.slides[0];

  return `
    <div class="evs-theater-card">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem;">
        <span style="font-weight: 700; color: var(--color-success);">🌿 Animated EVS Video Deck</span>
        <span style="font-size: 0.9rem; font-weight: 700; color: var(--text-muted);">Slide ${slideIdx + 1} of ${lessonData.slides.length}</span>
      </div>

      <div class="theater-screen">
        <div class="theater-slide-icon">${slide.icon}</div>
        <h3 class="theater-slide-title">${slide.title}</h3>
        <p class="theater-slide-desc">${slide.narrative}</p>
        <button class="speak-btn" onclick="window.speechEngine.speak('${slide.narrative.replace(/'/g, "\\'")}')">
          🔊 Play Gentle Voice Narration
        </button>
      </div>

      <div class="theater-controls">
        <button class="btn-secondary-lg" ${slideIdx === 0 ? 'disabled style="opacity: 0.5;"' : ''} onclick="window.appState.changeEvsSlide(${slideIdx - 1})">
          ◀ Previous Slide
        </button>

        <div class="theater-progress-dots">
          ${lessonData.slides.map((_, idx) => `
            <div class="dot ${idx === slideIdx ? 'active' : ''}" onclick="window.appState.changeEvsSlide(${idx})"></div>
          `).join('')}
        </div>

        <button class="btn-primary-lg" onclick="window.appState.changeEvsSlide(${slideIdx + 1 < lessonData.slides.length ? slideIdx + 1 : 0})">
          ${slideIdx + 1 < lessonData.slides.length ? 'Next Slide ▶' : 'Replay Explainer 🔄'}
        </button>
      </div>
    </div>
  `;
}

function setupLessonInteractions(lessonData, state) {
  // Auto speak EVS narrative on slide load if sound enabled
  if (lessonData.type === 'evsTheater' && !window.soundEngine?.muted) {
    const slideIdx = state.activeEvsSlideIndex || 0;
    const slide = lessonData.slides[slideIdx];
    if (slide) {
      window.speechEngine.speak(slide.narrative);
    }
  }
}
