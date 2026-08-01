/**
 * Mascot Floating Guide Widget Component
 */
window.renderMascotWidget = function (container, state) {
  const quotesCategory = window.mascotQuotes[state.activeSubject] || window.mascotQuotes[state.currentView] || window.mascotQuotes.home;
  const quoteItem = quotesCategory[Math.floor(Math.random() * quotesCategory.length)] || quotesCategory[0];

  container.innerHTML = `
    <div class="mascot-floating-widget">
      <div class="mascot-speech-bubble" id="mascot-bubble">
        <strong>${quoteItem.mascot}:</strong> "${quoteItem.text}"
      </div>
      <button class="mascot-avatar-btn" onclick="window.appState.cycleMascotQuote('${state.currentView}')" title="Click for a tip!">
        🦉
      </button>
    </div>
  `;
};
