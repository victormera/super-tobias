/*
 * Super Tobias (Jogos do Tobias) — Lógica dos jogos e dashboard
 * Criado com Google Antigravity
 * Motor utilizado nesta atualização/publicação: Gemini Helium (Medium)
 */
(() => {
  const { scenes, icons, shapeSvg } = window.TobiasArt;
  const SFX = window.SoundFX;

  let totalStars = parseInt(localStorage.getItem('tobias_stars') || '0', 10);
  let gameStars = {};
  try {
    gameStars = JSON.parse(localStorage.getItem('tobias_game_stars') || '{}') || {};
  } catch {
    gameStars = {};
  }
  let currentGame = null;
  let puzzleGrid = 2; // 2x2 (4), 3x2 (6), 3x3 (9)
  let puzzleSceneIdx = 0;
  let shapesMode = 'form'; // 'form' | 'size'
  let patternRound = 0;

  // Catálogo centralizado de jogos do dashboard.
  // Para adicionar um novo jogo no futuro, basta incluir um item aqui.
  const GAMES = [
    {
      id: 'puzzle',
      title: 'Quebra-Cabeça',
      subtitle: 'Monte o herói',
      gradient: 'linear-gradient(135deg, #EF233C, #D90429)',
      icon: `<svg viewBox="0 0 64 64" width="72" height="72" fill="#FFF"><path d="M24 8a7 7 0 0 1 14 0v4h10a4 4 0 0 1 4 4v10h4a7 7 0 0 1 0 14h-4v10a4 4 0 0 1-4 4H38v-4a7 7 0 0 0-14 0v4H14a4 4 0 0 1-4-4V40h4a7 7 0 0 0 0-14h-4V16a4 4 0 0 1 4-4h10V8z"/></svg>`,
      render: () => renderPuzzle()
    },
    {
      id: 'shadow',
      title: 'Sombra do Herói',
      subtitle: 'Ache a sombra',
      gradient: 'linear-gradient(135deg, #2563EB, #1E3A8A)',
      icon: `<svg viewBox="0 0 64 64" width="72" height="72"><path d="M32 6 L54 14 V32 C54 45 43 54 32 59 C21 54 10 45 10 32 V14 Z" fill="#FFF"/><polygon points="32,19 36,28 45,28 38,34 41,43 32,37 23,43 26,34 19,28 28,28" fill="#2563EB"/></svg>`,
      render: () => renderShadows()
    },
    {
      id: 'pattern',
      title: 'Sequência',
      subtitle: 'Qual poder vem depois?',
      gradient: 'linear-gradient(135deg, #F59E0B, #EA580C)',
      icon: `<svg viewBox="0 0 64 64" width="72" height="72"><polygon points="36,6 12,36 30,36 26,58 52,26 34,26" fill="#FFF"/></svg>`,
      render: () => renderPattern()
    },
    {
      id: 'shapes',
      title: 'Formas e Tamanhos',
      subtitle: 'Encaixe e ordene',
      gradient: 'linear-gradient(135deg, #7C3AED, #4C1D95)',
      icon: `<svg viewBox="0 0 64 64" width="72" height="72"><circle cx="20" cy="22" r="11" fill="#FDE047"/><rect x="35" y="11" width="20" height="20" rx="5" fill="#38BDF8"/><polygon points="21,36 33,56 9,56" fill="#4ADE80"/><polygon points="45,35 48.5,42 56,43 50.5,48.5 52,56 45,52.5 38,56 39.5,48.5 34,43 41.5,42" fill="#FFF"/></svg>`,
      render: () => renderShapes()
    }
  ];

  const $ = (sel) => document.querySelector(sel);
  const starsEl = $('#stars-count');
  const titleEl = $('#header-title');
  const backBtn = $('#btn-back');
  const muteBtn = $('#btn-mute');
  const homeGrid = $('#home-grid');
  const gamesCountEl = $('#games-count');
  const stageBar = $('#stage-bar');
  const gameArea = $('#game-area');
  const homeScreen = $('#screen-home');
  const gameScreen = $('#screen-game');
  const winOverlay = $('#win-overlay');
  const winTitle = $('#win-title');
  const winEmoji = $('#win-emoji');
  const confettiLayer = $('#confetti-layer');

  const SOUND_ON_SVG = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9.5 9.5 0 0 1 0 14"/></svg>`;
  const SOUND_OFF_SVG = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#E63946" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="#E63946"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>`;

  function updateStars(add = 0, gameId = null) {
    totalStars += add;
    localStorage.setItem('tobias_stars', String(totalStars));
    starsEl.textContent = String(totalStars);
    if (add > 0 && gameId) {
      gameStars[gameId] = (gameStars[gameId] || 0) + add;
      localStorage.setItem('tobias_game_stars', JSON.stringify(gameStars));
    }
  }

  const STAR_SM_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="#FFD166" aria-hidden="true"><polygon points="12,2 15.1,8.3 22,9.3 17,14.1 18.2,21 12,17.7 5.8,21 7,14.1 2,9.3 8.9,8.3"/></svg>`;

  function renderHome() {
    if (gamesCountEl) {
      gamesCountEl.textContent = `${GAMES.length} ${GAMES.length === 1 ? 'missão' : 'missões'}`;
    }
    homeGrid.innerHTML = '';
    GAMES.forEach((g) => {
      const card = document.createElement('button');
      card.className = 'game-card';
      card.dataset.game = g.id;
      card.style.background = g.gradient;
      const count = gameStars[g.id] || 0;
      card.innerHTML = `
        <div class="card-emoji">${g.icon}</div>
        <div class="card-title">${g.title}</div>
        <div class="card-subtitle">${g.subtitle}</div>
        <div class="card-footer">
          <span class="card-badge">${STAR_SM_SVG}<span>${count}</span></span>
          <span class="card-badge play">Jogar →</span>
        </div>
      `;
      card.addEventListener('click', () => openGame(g.id));
      homeGrid.appendChild(card);
    });
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function spawnConfetti() {
    confettiLayer.innerHTML = '';
    const colors = ['#FF9F1C', '#2EC4B6', '#3A86FF', '#FF5D8F', '#FFD166', '#38B000', '#8338EC'];
    for (let i = 0; i < 42; i++) {
      const bit = document.createElement('div');
      bit.className = 'confetti-bit';
      bit.style.left = Math.random() * 100 + 'vw';
      bit.style.background = colors[i % colors.length];
      bit.style.animationDuration = (1.6 + Math.random() * 1.4) + 's';
      bit.style.animationDelay = (Math.random() * 0.4) + 's';
      bit.style.transform = `rotate(${Math.random() * 360}deg)`;
      confettiLayer.appendChild(bit);
    }
    setTimeout(() => { confettiLayer.innerHTML = ''; }, 3400);
  }

  function showWin(msg = 'Muito bem, Tobias!', emoji = '🎉') {
    SFX.win();
    updateStars(1, currentGame);
    winEmoji.textContent = emoji;
    winTitle.textContent = msg;
    winOverlay.classList.add('show');
    spawnConfetti();
  }

  function hideWin() {
    winOverlay.classList.remove('show');
  }

  function goHome(fromPop = false) {
    if (!fromPop) SFX.tap();
    hideWin();
    currentGame = null;
    homeScreen.classList.add('active');
    gameScreen.classList.remove('active');
    backBtn.classList.add('hidden');
    titleEl.textContent = 'Super Tobias';
    renderHome();
    if (!fromPop && location.hash) {
      history.pushState(null, '', location.pathname + location.search);
    }
  }

  function openGame(name, fromPop = false) {
    const game = GAMES.find((g) => g.id === name);
    if (!game) return goHome(fromPop);
    SFX.unlock();
    if (!fromPop) SFX.tap();
    hideWin();
    currentGame = game.id;
    homeScreen.classList.remove('active');
    gameScreen.classList.add('active');
    backBtn.classList.remove('hidden');
    if (!fromPop && location.hash !== `#${game.id}`) {
      history.pushState({ game: game.id }, '', `#${game.id}`);
    }
    game.render();
  }

  // Generic Pointer Drag & Drop for iPad Safari
  function makeDraggable(el, { getTargets, onDrop, onHit, cloneHtml, size }) {
    let dragging = false;
    let ghost = null;
    let activeTarget = null;

    function clearHighlight() {
      if (activeTarget) {
        activeTarget.classList.remove('highlight');
        activeTarget = null;
      }
    }

    function findTarget(x, y) {
      const targets = getTargets();
      let best = null;
      let bestDist = Infinity;
      for (const t of targets) {
        if (t.dataset.filled === '1') continue;
        const r = t.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const inside = x >= r.left - 24 && x <= r.right + 24 && y >= r.top - 24 && y <= r.bottom + 24;
        if (inside) {
          const d = Math.hypot(x - cx, y - cy);
          if (d < bestDist) {
            bestDist = d;
            best = t;
          }
        }
      }
      return best;
    }

    el.addEventListener('pointerdown', (e) => {
      if (el.classList.contains('used')) return;
      e.preventDefault();
      SFX.unlock();
      SFX.pickup();
      dragging = true;
      el.setPointerCapture(e.pointerId);

      ghost = document.createElement('div');
      ghost.className = 'drag-ghost';
      ghost.style.width = (size?.w || el.offsetWidth) + 'px';
      ghost.style.height = (size?.h || el.offsetHeight) + 'px';
      ghost.innerHTML = cloneHtml ? cloneHtml() : el.innerHTML;
      ghost.style.left = e.clientX + 'px';
      ghost.style.top = e.clientY + 'px';
      document.body.appendChild(ghost);
      el.style.opacity = '0.25';
    });

    el.addEventListener('pointermove', (e) => {
      if (!dragging || !ghost) return;
      e.preventDefault();
      ghost.style.left = e.clientX + 'px';
      ghost.style.top = e.clientY + 'px';
      const hit = findTarget(e.clientX, e.clientY);
      if (hit !== activeTarget) {
        clearHighlight();
        activeTarget = hit;
        if (activeTarget) {
          activeTarget.classList.add('highlight');
          if (onHit) onHit(activeTarget);
        }
      }
    });

    function finish(e) {
      if (!dragging) return;
      dragging = false;
      const target = findTarget(e.clientX, e.clientY);
      clearHighlight();
      if (ghost) {
        ghost.remove();
        ghost = null;
      }
      el.style.opacity = '';
      if (target) {
        const ok = onDrop(el, target);
        if (!ok) {
          SFX.nope();
          el.animate(
            [{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }],
            { duration: 260 }
          );
        }
      }
    }

    el.addEventListener('pointerup', finish);
    el.addEventListener('pointercancel', finish);
  }

  // ===== GAME 1: QUEBRA-CABEÇA =====
  function renderPuzzle() {
    titleEl.textContent = 'Quebra-Cabeça';
    const scene = scenes[puzzleSceneIdx % scenes.length];
    const cols = puzzleGrid === 2 ? 2 : 3;
    const rows = puzzleGrid === 3 ? 3 : 2;
    const total = cols * rows;

    stageBar.innerHTML = `
      <div class="prompt-badge">${scene.name}</div>
      <div class="level-pills">
        <button class="pill-btn ${puzzleGrid === 2 ? 'active' : ''}" data-grid="2">4 peças</button>
        <button class="pill-btn ${puzzleGrid === 6 ? 'active' : ''}" data-grid="6">6 peças</button>
        <button class="pill-btn ${puzzleGrid === 3 ? 'active' : ''}" data-grid="3">9 peças</button>
      </div>
    `;
    stageBar.querySelectorAll('.pill-btn').forEach((b) => {
      b.addEventListener('click', () => {
        SFX.tap();
        puzzleGrid = parseInt(b.dataset.grid, 10);
        renderPuzzle();
      });
    });

    const boardSize = Math.min(390, Math.max(260, Math.floor(Math.min(window.innerWidth * 0.44, window.innerHeight - 210))));
    const pieceW = Math.floor(boardSize / cols);
    const pieceH = Math.floor(boardSize / rows);
    const realW = pieceW * cols;
    const realH = pieceH * rows;
    const trayPieceW = cols === 2 ? Math.min(130, pieceW) : Math.min(104, pieceW);
    const trayPieceH = Math.round(trayPieceW * (pieceH / pieceW));

    gameArea.innerHTML = `
      <div class="puzzle-layout">
        <div class="puzzle-board" id="puzzle-board" style="width:${realW}px;height:${realH}px;grid-template-columns:repeat(${cols}, ${pieceW}px);grid-template-rows:repeat(${rows}, ${pieceH}px);"></div>
        <div class="puzzle-tray" id="puzzle-tray"></div>
      </div>
    `;

    const board = $('#puzzle-board');
    const tray = $('#puzzle-tray');
    let placed = 0;

    function cropHtml(r, c, w, h) {
      const fullW = w * cols;
      const fullH = h * rows;
      return `<div class="puzzle-crop">
        <div class="puzzle-crop-inner" style="width:${fullW}px;height:${fullH}px;left:-${c * w}px;top:-${r * h}px;">
          ${scene.svg}
        </div>
      </div>`;
    }

    const slots = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const slot = document.createElement('div');
        slot.className = 'puzzle-slot';
        slot.dataset.idx = String(idx);
        slot.dataset.filled = '0';
        slot.innerHTML = `<div class="ghost-bg">${cropHtml(r, c, pieceW, pieceH)}</div>`;
        board.appendChild(slot);
        slots.push(slot);
      }
    }

    const order = shuffle([...Array(total).keys()]);
    order.forEach((idx) => {
      const r = Math.floor(idx / cols);
      const c = idx % cols;
      const piece = document.createElement('div');
      piece.className = 'puzzle-piece draggable';
      piece.dataset.idx = String(idx);
      piece.style.width = trayPieceW + 'px';
      piece.style.height = trayPieceH + 'px';
      piece.innerHTML = cropHtml(r, c, trayPieceW - 8, trayPieceH - 8);
      tray.appendChild(piece);

      makeDraggable(piece, {
        getTargets: () => slots,
        size: { w: pieceW, h: pieceH },
        cloneHtml: () => cropHtml(r, c, pieceW, pieceH),
        onDrop: (el, target) => {
          if (el.dataset.idx === target.dataset.idx) {
            SFX.snap();
            target.dataset.filled = '1';
            target.classList.add('filled');
            target.innerHTML = cropHtml(r, c, pieceW, pieceH);
            el.classList.add('used');
            el.style.display = 'none';
            placed++;
            if (placed === total) {
              puzzleSceneIdx = (puzzleSceneIdx + 1) % scenes.length;
              setTimeout(() => showWin('Missão cumprida, super Tobias!', '🧩'), 350);
            }
            return true;
          }
          return false;
        }
      });
    });
  }

  // ===== GAME 2: SOMBRA DO HERÓI =====
  const HERO_ICONS = ['shield', 'bolt', 'mask', 'cape', 'hammer', 'wings', 'star', 'rocket'];

  function renderShadows() {
    titleEl.textContent = 'Sombra do Herói';
    stageBar.innerHTML = `<div class="prompt-badge">Arraste cada item até a sua sombra!</div>`;

    const pool = shuffle(HERO_ICONS.filter((k) => icons[k]));
    const picked = pool.slice(0, 4);
    const shuffledPieces = shuffle(picked);

    gameArea.innerHTML = `
      <div class="shadow-layout">
        <div class="shadow-row" id="shadow-targets"></div>
        <div class="shadow-row" id="shadow-pieces"></div>
      </div>
    `;

    const targetsWrap = $('#shadow-targets');
    const piecesWrap = $('#shadow-pieces');
    const targets = [];
    let matched = 0;

    picked.forEach((key) => {
      const t = document.createElement('div');
      t.className = 'shadow-target';
      t.dataset.key = key;
      t.dataset.filled = '0';
      t.innerHTML = icons[key];
      targetsWrap.appendChild(t);
      targets.push(t);
    });

    shuffledPieces.forEach((key) => {
      const p = document.createElement('div');
      p.className = 'shadow-piece draggable';
      p.dataset.key = key;
      p.innerHTML = icons[key];
      piecesWrap.appendChild(p);

      makeDraggable(p, {
        getTargets: () => targets,
        onDrop: (el, target) => {
          if (el.dataset.key === target.dataset.key) {
            SFX.snap();
            target.dataset.filled = '1';
            target.classList.add('matched');
            el.classList.add('used');
            matched++;
            if (matched === picked.length) {
              setTimeout(() => showWin('Super poder ativado!', '🌟'), 350);
            }
            return true;
          }
          return false;
        }
      });
    });
  }

  // ===== GAME 3: COMPLETE A SEQUÊNCIA =====
  function renderPattern() {
    titleEl.textContent = 'Complete a Sequência';
    stageBar.innerHTML = `<div class="prompt-badge">Qual vem depois?</div>`;

    const keys = shuffle(HERO_ICONS.filter((k) => icons[k]));
    const a = keys[0];
    const b = keys[1];
    const c = keys[2];

    // Alterna padrões fáceis e médios (ABAB, AABB, ABC)
    const kind = patternRound % 3;
    let seq;
    let answer;
    if (kind === 0) {
      seq = [a, b, a, b, a];
      answer = b;
    } else if (kind === 1) {
      seq = [a, a, b, b, a];
      answer = a;
    } else {
      seq = [a, b, c, a, b];
      answer = c;
    }

    const choices = shuffle([answer, ...(kind === 2 ? [a, b] : [answer === a ? b : a, c])]);

    gameArea.innerHTML = `
      <div class="pattern-layout">
        <div class="pattern-track" id="pattern-track"></div>
        <div class="pattern-choices" id="pattern-choices"></div>
      </div>
    `;

    const track = $('#pattern-track');
    seq.forEach((k) => {
      const cell = document.createElement('div');
      cell.className = 'pattern-cell';
      cell.innerHTML = icons[k];
      track.appendChild(cell);
    });

    const blank = document.createElement('div');
    blank.className = 'pattern-cell blank';
    blank.textContent = '?';
    track.appendChild(blank);

    const choicesWrap = $('#pattern-choices');
    let solved = false;
    choices.forEach((k) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.innerHTML = icons[k];
      btn.addEventListener('click', () => {
        if (solved) return;
        SFX.unlock();
        if (k === answer) {
          solved = true;
          SFX.snap();
          blank.innerHTML = icons[k];
          blank.classList.add('solved');
          patternRound++;
          setTimeout(() => showWin('Isso mesmo! Que lógica!', '🚂'), 450);
        } else {
          SFX.nope();
          btn.classList.remove('shake');
          void btn.offsetWidth;
          btn.classList.add('shake');
        }
      });
      choicesWrap.appendChild(btn);
    });
  }

  // ===== GAME 4: FORMAS E TAMANHOS =====
  function renderShapes() {
    titleEl.textContent = 'Formas e Tamanhos';
    stageBar.innerHTML = `
      <div class="prompt-badge">${shapesMode === 'form' ? 'Encaixe cada forma!' : 'Do menor para o maior!'}</div>
      <div class="level-pills">
        <button class="pill-btn ${shapesMode === 'form' ? 'active' : ''}" data-mode="form">Formas</button>
        <button class="pill-btn ${shapesMode === 'size' ? 'active' : ''}" data-mode="size">Tamanhos</button>
      </div>
    `;
    stageBar.querySelectorAll('.pill-btn').forEach((b) => {
      b.addEventListener('click', () => {
        SFX.tap();
        shapesMode = b.dataset.mode;
        renderShapes();
      });
    });

    gameArea.innerHTML = `
      <div class="shapes-layout">
        <div class="shapes-slots" id="shapes-slots"></div>
        <div class="shapes-tray" id="shapes-tray"></div>
      </div>
    `;

    const slotsWrap = $('#shapes-slots');
    const trayWrap = $('#shapes-tray');
    const slots = [];
    let matched = 0;

    if (shapesMode === 'form') {
      const items = [
        { key: 'circle', color: '#3A86FF' },
        { key: 'square', color: '#FF9F1C' },
        { key: 'triangle', color: '#38B000' },
        { key: 'star', color: '#FF5D8F' }
      ];
      items.forEach((it) => {
        const s = document.createElement('div');
        s.className = 'shape-slot';
        s.dataset.key = it.key;
        s.dataset.filled = '0';
        s.innerHTML = `<div class="slot-guide">${shapeSvg(it.key, it.color)}</div>`;
        slotsWrap.appendChild(s);
        slots.push(s);
      });

      shuffle(items).forEach((it) => {
        const p = document.createElement('div');
        p.className = 'shape-piece draggable';
        p.dataset.key = it.key;
        p.innerHTML = shapeSvg(it.key, it.color);
        trayWrap.appendChild(p);

        makeDraggable(p, {
          getTargets: () => slots,
          onDrop: (el, target) => {
            if (el.dataset.key === target.dataset.key) {
              SFX.snap();
              target.dataset.filled = '1';
              target.classList.add('matched');
              target.innerHTML = el.innerHTML;
              el.classList.add('used');
              matched++;
              if (matched === items.length) {
                shapesMode = 'size';
                setTimeout(() => showWin('Formas certinhas!', '🔷'), 350);
              }
              return true;
            }
            return false;
          }
        });
      });
    } else {
      const kinds = ['circle', 'square', 'star', 'triangle'];
      const colors = ['#3A86FF', '#FF9F1C', '#FF5D8F', '#38B000'];
      const pickIdx = Math.floor(Math.random() * kinds.length);
      const kind = kinds[pickIdx];
      const color = colors[pickIdx];
      const items = [
        { key: '1', label: '1 · Pequeno', px: 58 },
        { key: '2', label: '2 · Médio', px: 90 },
        { key: '3', label: '3 · Grande', px: 122 }
      ];
      items.forEach((it) => {
        const s = document.createElement('div');
        s.className = 'shape-slot size-mode';
        s.dataset.key = it.key;
        s.dataset.filled = '0';
        s.innerHTML = `<span class="size-label">${it.label}</span><div class="slot-guide">${shapeSvg(kind, color, it.px)}</div>`;
        slotsWrap.appendChild(s);
        slots.push(s);
      });

      shuffle(items).forEach((it) => {
        const p = document.createElement('div');
        p.className = 'shape-piece draggable';
        p.dataset.key = it.key;
        p.innerHTML = shapeSvg(kind, color, it.px);
        trayWrap.appendChild(p);

        makeDraggable(p, {
          getTargets: () => slots,
          onDrop: (el, target) => {
            if (el.dataset.key === target.dataset.key) {
              SFX.snap();
              target.dataset.filled = '1';
              target.classList.add('matched');
              target.innerHTML = `<span class="size-label">${items.find((x) => x.key === it.key).label}</span>${shapeSvg(kind, color, it.px)}`;
              el.classList.add('used');
              matched++;
              if (matched === items.length) {
                shapesMode = 'form';
                setTimeout(() => showWin('Em ordem perfeitinha!', '📏'), 350);
              }
              return true;
            }
            return false;
          }
        });
      });
    }
  }

  // Events
  backBtn.addEventListener('click', () => goHome(false));
  muteBtn.addEventListener('click', () => {
    const m = SFX.toggleMute();
    muteBtn.innerHTML = m ? SOUND_OFF_SVG : SOUND_ON_SVG;
  });
  $('#btn-next').addEventListener('click', () => {
    SFX.tap();
    hideWin();
    openGame(currentGame, true);
  });
  $('#btn-win-home').addEventListener('click', () => goHome(false));
  window.addEventListener('popstate', () => {
    const id = location.hash.replace(/^#/, '');
    if (id && GAMES.some((g) => g.id === id)) {
      openGame(id, true);
    } else {
      goHome(true);
    }
  });

  // Init
  muteBtn.innerHTML = SFX.isMuted() ? SOUND_OFF_SVG : SOUND_ON_SVG;
  updateStars(0);
  const initialHash = location.hash.replace(/^#/, '');
  if (initialHash && GAMES.some((g) => g.id === initialHash)) {
    openGame(initialHash, true);
  } else {
    renderHome();
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
