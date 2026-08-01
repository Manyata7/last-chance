/**
 * WonderKids Academy - Main Application Controller & Router
 */
class AppState {
  constructor() {
    this.currentView = 'home';          // 'home', 'subjectGrid', 'lesson', 'stories', 'storyDetail', 'art', 'badges', 'parents'
    this.selectedClass = 1;             // 1 to 5
    this.activeSubject = null;          // 'english', 'maths', 'hindi', 'evs'
    this.activeStoryId = null;
    this.dropdownOpen = null;
    this.starsCount = 12;
    this.streakDays = 3;
    this.artColor = '#FF6B6B';

    // Sub-view state tracking
    this.activeLetterIndex = 0;
    this.activeSentenceIndex = 0;
    this.mathsCountVal = 5;
    this.activeTimesTable = 2;
    this.revealedTableCards = {};
    this.activeHindiTab = 'swar';
    this.activeEvsSlideIndex = 0;

    // Sentence builder transient arrays
    this.currentWordBank = null;
    this.currentWordDrop = [];
    this.currentWordBankSentence = null;
  }

  init() {
    this.render();

    // Global listener for closing dropdowns when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.class-select-pill')) {
        if (this.dropdownOpen) {
          this.dropdownOpen = null;
          this.renderNavbar();
        }
      }
    });
  }

  navigateTo(view) {
    window.soundEngine?.playPop();
    window.speechEngine?.stop();
    this.currentView = view;
    this.dropdownOpen = null;
    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  selectClass(classId) {
    window.soundEngine?.playChime();
    this.selectedClass = classId;
    this.dropdownOpen = null;
    if (this.currentView === 'home') {
      this.currentView = 'subjectGrid';
    }
    this.render();
  }

  openSubject(subjectId) {
    window.soundEngine?.playPop();
    this.activeSubject = subjectId;
    this.currentView = 'lesson';

    // Reset lesson indices for new subject
    this.activeLetterIndex = 0;
    this.activeSentenceIndex = 0;
    this.activeEvsSlideIndex = 0;
    this.currentWordBank = null;
    this.currentWordDrop = [];

    this.render();
  }

  openStory(storyId) {
    window.soundEngine?.playPop();
    this.activeStoryId = storyId;
    this.currentView = 'storyDetail';
    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleDropdown(name) {
    window.soundEngine?.playPop();
    this.dropdownOpen = this.dropdownOpen === name ? null : name;
    this.renderNavbar();
  }

  toggleSound() {
    const muted = window.soundEngine?.toggleMute();
    if (muted) {
      window.speechEngine?.stop();
    } else {
      window.soundEngine?.playPop();
    }
    this.renderNavbar();
  }

  // English & Sentence Builder Handlers
  selectLetter(index) {
    window.soundEngine?.playPop();
    this.activeLetterIndex = index;
    const lessonData = window.curriculumData.lessons.english?.[this.selectedClass];
    if (lessonData && lessonData.letters[index]) {
      window.speechEngine?.speak(lessonData.letters[index].sound);
    }
    this.renderMainContent();
  }

  addWordToDrop(bankIdx) {
    if (!this.currentWordBank) return;
    window.soundEngine?.playPop();
    const word = this.currentWordBank.splice(bankIdx, 1)[0];
    this.currentWordDrop.push(word);
    this.renderMainContent();
  }

  removeWordFromDrop(dropIdx) {
    window.soundEngine?.playPop();
    const word = this.currentWordDrop.splice(dropIdx, 1)[0];
    this.currentWordBank.push(word);
    this.renderMainContent();
  }

  checkSentence(targetStr) {
    const builtStr = this.currentWordDrop.join(' ');
    if (builtStr.trim().toLowerCase() === targetStr.trim().toLowerCase()) {
      window.soundEngine?.playFanfare();
      window.confetti?.burst();
      this.starsCount += 5;
      alert('🎉 Awesome job, superstar! You built the sentence correctly! +5 Stars 🌟');
      
      // Advance to next sentence if available
      const lessonData = window.curriculumData.lessons[this.activeSubject]?.[this.selectedClass];
      if (lessonData && lessonData.sentences && this.activeSentenceIndex + 1 < lessonData.sentences.length) {
        this.activeSentenceIndex++;
        this.currentWordBank = null;
        this.currentWordDrop = [];
      }
      this.render();
    } else {
      window.soundEngine?.playPop();
      alert('Keep trying, friendly scholar! Tap word tiles in the correct sentence order!');
    }
  }

  // Maths Handlers
  updateMathsCount(delta) {
    window.soundEngine?.playPop();
    const lessonData = window.curriculumData.lessons.maths?.[this.selectedClass];
    const max = lessonData ? lessonData.maxNumber : 50;
    this.mathsCountVal = Math.max(1, Math.min(max, this.mathsCountVal + delta));
    window.speechEngine?.speak(String(this.mathsCountVal));
    this.renderMainContent();
  }

  selectTimesTable(tableNum) {
    window.soundEngine?.playPop();
    this.activeTimesTable = tableNum;
    this.renderMainContent();
  }

  toggleTableCard(key, textToSpeak) {
    window.soundEngine?.playChime();
    this.revealedTableCards[key] = true;
    window.speechEngine?.speak(textToSpeak);
    this.renderMainContent();
  }

  // Hindi Handlers
  setHindiTab(tab) {
    window.soundEngine?.playPop();
    this.activeHindiTab = tab;
    this.renderMainContent();
  }

  // EVS Handlers
  changeEvsSlide(idx) {
    window.soundEngine?.playPop();
    window.speechEngine?.stop();
    const lessonData = window.curriculumData.lessons.evs?.[this.selectedClass];
    if (lessonData && lessonData.slides) {
      if (idx >= 0 && idx < lessonData.slides.length) {
        this.activeEvsSlideIndex = idx;
      } else {
        this.activeEvsSlideIndex = 0;
      }
    }
    this.renderMainContent();
  }

  // Story sentiment reaction handler
  reactToStory(emoji) {
    window.soundEngine?.playFanfare();
    window.confetti?.burst();
    this.starsCount += 3;
    alert(`Thank you for sharing your feeling ${emoji}! You earned +3 Stars 🌟!`);
    this.render();
  }

  // Art Studio Handlers
  setArtColor(color) {
    window.soundEngine?.playPop();
    this.artColor = color;
    if (window.artCtx) {
      window.artCtx.strokeStyle = color;
    }
  }

  clearArtCanvas() {
    window.soundEngine?.playPop();
    if (window.artCtx && window.artCanvas) {
      window.artCtx.clearRect(0, 0, window.artCanvas.width, window.artCanvas.height);
    }
  }

  stampArtCanvas(emoji) {
    window.soundEngine?.playChime();
    if (window.artCtx && window.artCanvas) {
      window.artCtx.font = '48px sans-serif';
      window.artCtx.fillText(emoji, 100 + Math.random() * 500, 100 + Math.random() * 200);
    }
  }

  cycleMascotQuote(view) {
    window.soundEngine?.playPop();
    this.renderMascotWidget();
  }

  resetProgress() {
    if (confirm('Reset your stars and streaks?')) {
      this.starsCount = 0;
      this.streakDays = 1;
      this.render();
    }
  }

  // Render pipeline
  renderNavbar() {
    const navElem = document.getElementById('navbar-container');
    if (navElem) window.renderNavbar(navElem, this);
  }

  renderMascotWidget() {
    const mascotElem = document.getElementById('mascot-widget-container');
    if (mascotElem) window.renderMascotWidget(mascotElem, this);
  }

  renderMainContent() {
    const mainElem = document.getElementById('main-content');
    if (!mainElem) return;

    switch (this.currentView) {
      case 'home':
        window.renderHomeView(mainElem, this);
        break;
      case 'subjectGrid':
        window.renderSubjectGridView(mainElem, this);
        break;
      case 'lesson':
        window.renderLessonView(mainElem, this);
        break;
      case 'stories':
        window.renderStoriesView(mainElem, this);
        break;
      case 'storyDetail':
        window.renderStoryDetailView(mainElem, this);
        break;
      case 'art':
        window.renderArtStudioView(mainElem, this);
        break;
      case 'badges':
        window.renderBadgesView(mainElem, this);
        break;
      case 'parents':
        window.renderParentsView(mainElem, this);
        break;
      default:
        window.renderHomeView(mainElem, this);
    }
  }

  render() {
    this.renderNavbar();
    this.renderMainContent();
    this.renderMascotWidget();
  }
}

// Global initialization
document.addEventListener('DOMContentLoaded', () => {
  window.appState = new AppState();
  window.appState.init();
});
