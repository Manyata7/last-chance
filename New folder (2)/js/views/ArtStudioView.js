/**
 * Art Studio Canvas View Component
 */
window.renderArtStudioView = function (container, state) {
  container.innerHTML = `
    <div class="section-header">
      <div>
        <h2 class="section-title">🎨 Art & Fun Studio</h2>
        <p class="section-subtitle">Express your creativity! Draw rainbow pictures and place fun mascot stamps!</p>
      </div>
    </div>

    <div class="canvas-container">
      <div class="art-toolbar">
        <!-- Color Dots -->
        ${['#FF6B6B', '#4EA8DE', '#FFD166', '#06D6A0', '#9C89FF', '#FF9F1C', '#2B2D42'].map(color => `
          <div class="color-dot" style="background: ${color};" onclick="window.appState.setArtColor('${color}')"></div>
        `).join('')}
        
        <button class="nav-btn" onclick="window.appState.clearArtCanvas()" style="background: var(--bg-peach); color: var(--color-primary);">
          🗑️ Clear
        </button>
        <button class="nav-btn" onclick="window.appState.stampArtCanvas('⭐')" style="background: var(--bg-yellow);">
          ⭐ Stamp Star
        </button>
        <button class="nav-btn" onclick="window.appState.stampArtCanvas('🦉')" style="background: var(--bg-sky);">
          🦉 Stamp Ollie
        </button>
      </div>

      <canvas id="art-canvas" width="750" height="420"></canvas>
    </div>
  `;

  setTimeout(() => initArtCanvas(state), 50);
};

function initArtCanvas(state) {
  const canvas = document.getElementById('art-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 6;
  ctx.strokeStyle = state.artColor || '#FF6B6B';

  let drawing = false;

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  function startDraw(e) {
    drawing = true;
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  }

  function draw(e) {
    if (!drawing) return;
    const pos = getPos(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  }

  function stopDraw() {
    drawing = false;
  }

  canvas.onmousedown = startDraw;
  canvas.onmousemove = draw;
  canvas.onmouseup = stopDraw;

  canvas.ontouchstart = startDraw;
  canvas.ontouchmove = draw;
  canvas.ontouchend = stopDraw;

  window.artCtx = ctx;
  window.artCanvas = canvas;
}
