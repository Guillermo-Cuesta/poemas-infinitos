/**
 * Poemas infinitos — Interactive Poem Generator & Audio/Interpretive Showcase
 */

const POEM1_VERSES = [
  { id: 1, text: 'Esta noche la ciudad olvidó el camino de regreso.' },
  { id: 2, text: 'Alguien dejó una palabra escondida debajo de la lluvia.' },
  { id: 3, text: 'Yo también he perdido cosas que nunca fueron mías.' },
  { id: 4, text: 'Las ventanas guardan secretos que nadie se atreve a pronunciar.' },
  { id: 5, text: 'Quizá el destino sea solamente una casualidad que se repite.' },
  { id: 6, text: 'Te busqué en las calles donde todavía no nos conocíamos.' },
  { id: 7, text: 'El tiempo pasó, pero dejó nuestras huellas en el mismo lugar.' },
  { id: 8, text: 'Y entonces comprendí que perderse también era otra forma de encontrarse.' }
];

const POEM1_PRESETS = {
  original: [1, 2, 3, 4, 5, 6, 7, 8],
  ejemplo1: [1, 4, 2, 7, 3, 8, 5, 6],
  ejemplo2: [8, 3, 1, 5, 6, 2, 4, 7],
  inverso: [8, 7, 6, 5, 4, 3, 2, 1]
};

const POEM2_STANZAS = [
  {
    id: 1,
    symbol: 'El pájaro',
    lines: 'En la ventana duerme un pájaro,\nque nunca aprendió a volar;\nmira el cielo desde lejos,\nsin saber si quiere escapar.',
    interpretation: 'Puede representar a una persona que siente miedo de cambiar, alguien que no conoce su libertad o alguien que vive limitado por la sociedad.'
  },
  {
    id: 2,
    symbol: 'Las calles',
    lines: 'Las calles guardan secretos\nque nadie se atreve a contar;\nhay caminos que llevan a casa\ny otros que nos hacen olvidar.',
    interpretation: 'Pueden simbolizar las decisiones de la vida, los recuerdos o los caminos que tomamos por obligación.'
  },
  {
    id: 3,
    symbol: 'La sombra',
    lines: 'Una sombra sigue mis pasos,\naunque no la puedo mirar;\na veces parece mi enemiga,\notras, me viene a acompañar.',
    interpretation: 'Puede representar los miedos, el pasado, la conciencia o una parte de nosotros mismos que intentamos ignorar.'
  },
  {
    id: 4,
    symbol: 'El reloj',
    lines: 'El reloj camina despacio\ncuando no hay nada que esperar;\npero devora los momentos\nque quisiéramos conservar.',
    interpretation: 'Puede interpretarse como el paso del tiempo, la nostalgia o la sensación de que la vida avanza demasiado rápido.'
  },
  {
    id: 5,
    symbol: 'Las flores',
    lines: 'Hay flores que nacen entre piedras,\nsin pedir permiso al jardín;\ny personas que encuentran su fuerza\njusto donde comienza el fin.',
    interpretation: 'Pueden representar la resistencia, la esperanza y la capacidad de superar las dificultades.'
  },
  {
    id: 6,
    symbol: 'El mar',
    lines: 'El mar devuelve las preguntas\nque la tierra quiso esconder;\ncada ola parece una respuesta,\npero ninguna se deja entender.',
    interpretation: 'Puede simbolizar la memoria, las emociones o la búsqueda constante de respuestas.'
  },
  {
    id: 7,
    symbol: 'La puerta',
    lines: 'Un día cerré aquella puerta\ny pensé que todo terminó;\npero al mirar por la cerradura,\ndescubrí que alguien más entró.',
    interpretation: 'Puede representar el final de una etapa, una oportunidad o el comienzo de algo desconocido.'
  },
  {
    id: 8,
    symbol: 'El silencio',
    lines: 'Ahora converso con el silencio,\naunque no siempre sé qué decir;\ntal vez no busco encontrar respuestas,\nsino aprender a vivir.',
    interpretation: 'Puede interpretarse como soledad, tranquilidad, reflexión o autoconocimiento.'
  }
];

const POEM2_AUDIOS = [
  {
    id: 'v1',
    title: 'Versión 1 · El otro lado del espejo',
    description: 'Primera muestra sonora de lectura e interpretación de los apartados.',
    src: 'assets/audio/version-1.ogg',
    driveUrl: 'https://drive.google.com/file/d/1cTA5qnng37-16rlPa1CRJYSNXG1zt8tv/view'
  },
  {
    id: 'v2',
    title: 'Versión 2 · El otro lado del espejo',
    description: 'Segunda propuesta de ritmo, pausa y tratamiento vocal del poema.',
    src: 'assets/audio/version-2.ogg',
    driveUrl: 'https://drive.google.com/file/d/1vP7s9jQGOE5DKWwpo01MEEeY4OZFhHP6/view'
  },
  {
    id: 'v3',
    title: 'Versión 3 · El otro lado del espejo',
    description: 'Tercera evidencia sonora para explorar otro matiz interpretativo.',
    src: 'assets/audio/version-3.ogg',
    driveUrl: 'https://drive.google.com/file/d/1-zKduZoC0OBbqdO9GGCORG4M5c1VHTau/view'
  }
];

// Application State
const state = {
  order: [...POEM1_PRESETS.original],
  viewMode: 'full', // 'full' | 'step'
  stepIndex: 0,
  history: [],
  draggedIndex: null
};

// DOM References
const els = {
  orderCode: document.getElementById('current-order-code'),
  verseList: document.getElementById('verse-list'),
  fullContainer: document.getElementById('poem1-full-container'),
  stepContainer: document.getElementById('poem1-step-container'),
  stepPosition: document.getElementById('step-position'),
  stepFragmentId: document.getElementById('step-fragment-id'),
  stepVerseText: document.getElementById('step-verse-text'),
  stepDots: document.getElementById('step-dots'),
  btnPrevStep: document.getElementById('btn-prev-step'),
  btnNextStep: document.getElementById('btn-next-step'),
  btnShuffle: document.getElementById('btn-shuffle'),
  btnCopy: document.getElementById('btn-copy-poem'),
  btnViewFull: document.getElementById('view-full'),
  btnViewStep: document.getElementById('view-step'),
  presetChips: document.querySelectorAll('.chip[data-preset]'),
  historyBar: document.getElementById('history-bar'),
  historyChips: document.getElementById('history-chips'),
  audioGrid: document.getElementById('audio-grid'),
  stanzasGrid: document.getElementById('stanzas-grid'),
  toast: document.getElementById('toast')
};

/* ==========================================================================
   Helpers
   ========================================================================== */

let toastTimer = null;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2600);
}

function getVerseById(id) {
  return POEM1_VERSES.find((v) => v.id === id);
}

function formatOrder(order) {
  return order.join(' · ');
}

function arraysEqual(a, b) {
  return a.length === b.length && a.every((val, idx) => val === b[idx]);
}

function shuffleOrder(currentOrder) {
  const next = [...currentOrder];
  do {
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
  } while (arraysEqual(next, currentOrder));
  return next;
}

/* ==========================================================================
   Poem 1 Rendering & Interactions
   ========================================================================== */

function recordHistory(order) {
  const key = order.join('-');
  if (!state.history.some((item) => item.join('-') === key)) {
    state.history.unshift([...order]);
    if (state.history.length > 6) {
      state.history.pop();
    }
  }
  renderHistory();
}

function renderHistory() {
  if (state.history.length <= 1) {
    els.historyBar.hidden = true;
    return;
  }

  els.historyBar.hidden = false;
  els.historyChips.innerHTML = '';

  state.history.forEach((histOrder) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'history-chip';
    btn.textContent = formatOrder(histOrder);
    btn.title = 'Restaurar este orden de lectura';
    btn.addEventListener('click', () => {
      applyOrder(histOrder, { record: false });
    });
    els.historyChips.appendChild(btn);
  });
}

function syncPresetChips() {
  els.presetChips.forEach((chip) => {
    const presetKey = chip.dataset.preset;
    const presetOrder = POEM1_PRESETS[presetKey];
    chip.classList.toggle('active', Boolean(presetOrder && arraysEqual(state.order, presetOrder)));
  });
}

function renderPoem1() {
  els.orderCode.textContent = formatOrder(state.order);
  syncPresetChips();

  // Render full list
  els.verseList.innerHTML = '';
  state.order.forEach((verseId, idx) => {
    const verse = getVerseById(verseId);
    const li = document.createElement('li');
    li.className = 'verse-item entering';
    li.style.animationDelay = `${idx * 28}ms`;
    li.draggable = true;
    li.dataset.index = idx;

    li.innerHTML = `
      <div class="verse-meta">
        <span class="drag-handle" aria-hidden="true" title="Arrastrar para reordenar">⋮⋮</span>
        <span class="verse-num" title="Fragmento original #${verse.id}">${verse.id}</span>
      </div>
      <p class="verse-text">${verse.text}</p>
      <div class="verse-actions">
        <button type="button" class="move-btn" data-dir="-1" aria-label="Subir fragmento ${verse.id}" ${idx === 0 ? 'disabled' : ''}>↑</button>
        <button type="button" class="move-btn" data-dir="1" aria-label="Bajar fragmento ${verse.id}" ${idx === state.order.length - 1 ? 'disabled' : ''}>↓</button>
      </div>
    `;

    // Move up / down buttons
    li.querySelectorAll('.move-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dir = Number(btn.dataset.dir);
        moveVerse(idx, idx + dir);
      });
    });

    // Drag & Drop events
    li.addEventListener('dragstart', (e) => {
      state.draggedIndex = idx;
      li.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });

    li.addEventListener('dragend', () => {
      state.draggedIndex = null;
      li.classList.remove('dragging');
      document.querySelectorAll('.verse-item.drag-over').forEach((el) => el.classList.remove('drag-over'));
    });

    li.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (state.draggedIndex !== null && state.draggedIndex !== idx) {
        li.classList.add('drag-over');
      }
    });

    li.addEventListener('dragleave', () => {
      li.classList.remove('drag-over');
    });

    li.addEventListener('drop', (e) => {
      e.preventDefault();
      li.classList.remove('drag-over');
      if (state.draggedIndex !== null && state.draggedIndex !== idx) {
        moveVerse(state.draggedIndex, idx);
      }
    });

    els.verseList.appendChild(li);
  });

  renderStepMode();
}

function renderStepMode() {
  const currentId = state.order[state.stepIndex];
  const verse = getVerseById(currentId);

  els.stepPosition.textContent = `Posición ${state.stepIndex + 1} de ${state.order.length}`;
  els.stepFragmentId.textContent = `Fragmento #${verse.id}`;
  els.stepVerseText.textContent = verse.text;

  els.btnPrevStep.disabled = state.stepIndex === 0;
  els.btnNextStep.disabled = state.stepIndex === state.order.length - 1;

  els.stepDots.innerHTML = '';
  state.order.forEach((_, idx) => {
    const dot = document.createElement('span');
    dot.className = `step-dot ${idx === state.stepIndex ? 'active' : ''}`;
    els.stepDots.appendChild(dot);
  });
}

function applyOrder(newOrder, { record = true } = {}) {
  state.order = [...newOrder];
  state.stepIndex = 0;
  if (record) {
    recordHistory(state.order);
  }
  renderPoem1();
}

function moveVerse(fromIdx, toIdx) {
  if (toIdx < 0 || toIdx >= state.order.length) return;
  const next = [...state.order];
  const [moved] = next.splice(fromIdx, 1);
  next.splice(toIdx, 0, moved);
  applyOrder(next, { record: true });
}

function setViewMode(mode) {
  state.viewMode = mode;
  const isFull = mode === 'full';
  els.fullContainer.hidden = !isFull;
  els.stepContainer.hidden = isFull;
  els.btnViewFull.classList.toggle('active', isFull);
  els.btnViewFull.setAttribute('aria-pressed', String(isFull));
  els.btnViewStep.classList.toggle('active', !isFull);
  els.btnViewStep.setAttribute('aria-pressed', String(!isFull));
}

/* ==========================================================================
   Poem 2 Rendering (Audio Evidence + Stanzas & Interpretations)
   ========================================================================== */

function renderPoem2Audios() {
  els.audioGrid.innerHTML = '';

  POEM2_AUDIOS.forEach((audioItem) => {
    const card = document.createElement('article');
    card.className = 'audio-card';

    card.innerHTML = `
      <div class="audio-card-top">
        <div>
          <h4 class="audio-card-title">${audioItem.title}</h4>
          <p class="audio-card-desc">${audioItem.description}</p>
        </div>
        <div class="audio-eq" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
      </div>
      <audio class="audio-player-element" controls preload="metadata">
        <source src="${audioItem.src}" type="audio/ogg" />
        Tu navegador no soporta la reproducción de audio OGG.
      </audio>
      <a class="audio-drive-link" href="${audioItem.driveUrl}" target="_blank" rel="noopener noreferrer">
        Abrir archivo original en Google Drive ↗
      </a>
    `;

    const audioEl = card.querySelector('audio');
    audioEl.addEventListener('play', () => {
      // Pause any other active audio players
      document.querySelectorAll('.audio-player-element').forEach((other) => {
        if (other !== audioEl && !other.paused) {
          other.pause();
        }
      });
      card.classList.add('is-playing');
    });

    audioEl.addEventListener('pause', () => {
      card.classList.remove('is-playing');
    });

    audioEl.addEventListener('ended', () => {
      card.classList.remove('is-playing');
    });

    els.audioGrid.appendChild(card);
  });
}

function renderPoem2Stanzas() {
  els.stanzasGrid.innerHTML = '';

  POEM2_STANZAS.forEach((stanza) => {
    const card = document.createElement('article');
    card.className = 'stanza-card';

    const interpId = `interp-${stanza.id}`;
    card.innerHTML = `
      <div>
        <div class="stanza-header">
          <span class="stanza-num">Apartado 0${stanza.id}</span>
          <span class="stanza-symbol">${stanza.symbol}</span>
        </div>
        <p class="stanza-lines">${stanza.lines}</p>
      </div>
      <div>
        <button type="button" class="stanza-toggle" aria-expanded="false" aria-controls="${interpId}">
          <span>Posible interpretación</span>
          <span class="toggle-arrow" aria-hidden="true">+</span>
        </button>
        <div id="${interpId}" class="stanza-interpretation" hidden>
          ${stanza.interpretation}
        </div>
      </div>
    `;

    const toggleBtn = card.querySelector('.stanza-toggle');
    const interpBox = card.querySelector(`#${interpId}`);
    const arrow = card.querySelector('.toggle-arrow');

    toggleBtn.addEventListener('click', () => {
      const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-expanded', String(!expanded));
      interpBox.hidden = expanded;
      arrow.textContent = expanded ? '+' : '−';
    });

    els.stanzasGrid.appendChild(card);
  });
}

/* ==========================================================================
   Event Wiring & Init
   ========================================================================== */

function init() {
  // Initial history & render
  recordHistory(state.order);
  renderPoem1();
  renderPoem2Audios();
  renderPoem2Stanzas();

  // Shuffle button
  els.btnShuffle.addEventListener('click', () => {
    const next = shuffleOrder(state.order);
    applyOrder(next, { record: true });
  });

  // Preset buttons
  els.presetChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const preset = POEM1_PRESETS[chip.dataset.preset];
      if (preset) {
        applyOrder(preset, { record: true });
      }
    });
  });

  // View toggle
  els.btnViewFull.addEventListener('click', () => setViewMode('full'));
  els.btnViewStep.addEventListener('click', () => setViewMode('step'));

  // Step navigation
  els.btnPrevStep.addEventListener('click', () => {
    if (state.stepIndex > 0) {
      state.stepIndex -= 1;
      renderStepMode();
    }
  });

  els.btnNextStep.addEventListener('click', () => {
    if (state.stepIndex < state.order.length - 1) {
      state.stepIndex += 1;
      renderStepMode();
    }
  });

  // Copy poem to clipboard
  els.btnCopy.addEventListener('click', async () => {
    const lines = state.order.map((id) => getVerseById(id).text).join('\n');
    const fullText = `La ciudad también sabe perderse\n(Orden: ${formatOrder(state.order)})\n\n${lines}`;
    try {
      await navigator.clipboard.writeText(fullText);
      showToast('Poema copiado al portapapeles con el orden actual.');
    } catch {
      showToast('No se pudo copiar automáticamente.');
    }
  });
}

document.addEventListener('DOMContentLoaded', init);
