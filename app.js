/**
 * Poemas infinitos — Interactive Literary Platform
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
    focus: 'Evidencia de lectura · Registro 01',
    src: 'assets/audio/version-1.ogg',
    driveUrl: 'https://drive.google.com/file/d/1cTA5qnng37-16rlPa1CRJYSNXG1zt8tv/view'
  },
  {
    id: 'v2',
    title: 'Versión 2 · El otro lado del espejo',
    description: 'Segunda propuesta de ritmo, pausa y tratamiento vocal del poema.',
    focus: 'Evidencia de lectura · Registro 02',
    src: 'assets/audio/version-2.ogg',
    driveUrl: 'https://drive.google.com/file/d/1vP7s9jQGOE5DKWwpo01MEEeY4OZFhHP6/view'
  },
  {
    id: 'v3',
    title: 'Versión 3 · El otro lado del espejo',
    description: 'Tercera evidencia sonora para explorar otro matiz interpretativo.',
    focus: 'Evidencia de lectura · Registro 03',
    src: 'assets/audio/version-3.ogg',
    driveUrl: 'https://drive.google.com/file/d/1-zKduZoC0OBbqdO9GGCORG4M5c1VHTau/view'
  }
];

const TREE_AUDIOS = [
  {
    id: 'a1',
    title: 'Árbol de versos 1',
    description: 'Primer registro sonoro de lectura ramificada para la exploración experimental.',
    focus: 'Árbol de versos · Audio 01',
    src: 'assets/audio/arbol-1.ogg',
    driveUrl: 'https://drive.google.com/file/d/1eqjqwBBjKkDrOxk2Wi4yg9i0b387LbtY/view'
  },
  {
    id: 'a2',
    title: 'Árbol de versos 2',
    description: 'Segundo registro sonoro que explora otro recorrido entre ramas poéticas.',
    focus: 'Árbol de versos · Audio 02',
    src: 'assets/audio/arbol-2.ogg',
    driveUrl: 'https://drive.google.com/file/d/1V497S16_78cPqB-p3n0jPr8El0CRNfeU/view'
  },
  {
    id: 'a3',
    title: 'Árbol de versos 3',
    description: 'Tercer registro sonoro para contrastar ritmo, tono y sentido en el árbol.',
    focus: 'Árbol de versos · Audio 03',
    src: 'assets/audio/arbol-3.ogg',
    driveUrl: 'https://drive.google.com/file/d/1U2ZS4JM1Ol7xEX4Tid62w_2ePl_JQMGz/view'
  }
];

const TEAM_AUTHORS = [
  {
    name: 'Eduim Mora',
    role: 'Estudiante de Humanidades y Lengua Castellana',
    university: 'Universidad Distrital Francisco José de Caldas',
    image: 'assets/team/eduim-mora.jpg',
    photoPosition: 'center center',
    photoScale: 1
  },
  {
    name: 'Esteban Páez',
    role: 'Estudiante de Humanidades y Lengua Castellana',
    university: 'Universidad Distrital Francisco José de Caldas',
    image: 'assets/team/esteban-paez.jpg',
    photoPosition: 'center 20%',
    photoScale: 1
  },
  {
    name: 'Melany Franco',
    role: 'Estudiante de Humanidades y Lengua Castellana',
    university: 'Universidad Distrital Francisco José de Caldas',
    image: 'assets/team/melany-franco.jpg',
    photoPosition: 'center 20%',
    photoScale: 1
  }
];

const COMMUNITY_API_URL = 'https://api.restful-api.dev/objects/ff808181a2289a8e01a233ed5a5a4680';
const COMMUNITY_STORAGE_KEY = 'poemas_infinitos_comunidad_v2';

/* Experimental branching tree data (4 levels) */
const TREE_LEVELS = [
  [
    { tag: 'Umbral · La ciudad', verse: 'En la esquina donde la lluvia borra los nombres,' },
    { tag: 'Espejo · El pájaro', verse: 'Detrás del vidrio alguien sueña con abrir las alas,' },
    { tag: 'Silencio · La noche', verse: 'Cuando el reloj detiene su marcha sobre la mesa,' }
  ],
  [
    { tag: 'Ruta · Memoria', verse: 'una sombra recoge las palabras que no supimos decir' },
    { tag: 'Ruta · Calles', verse: 'las ventanas despiertan secretos que nadie se atreve a contar' },
    { tag: 'Ruta · Mar', verse: 'cada ola devuelve preguntas que la tierra quiso esconder' }
  ],
  [
    { tag: 'Desvío · Resistencia', verse: 'y nacen flores entre piedras sin pedir permiso al jardín,' },
    { tag: 'Desvío · Azar', verse: 'mientras el destino ensaya otra casualidad que se repite,' },
    { tag: 'Desvío · Tiempo', verse: 'aunque nuestras huellas sigan intactas en el mismo lugar,' }
  ],
  [
    { tag: 'Cierre · Encuentro', verse: 'porque perderse también es otra forma de aprender a vivir.' },
    { tag: 'Cierre · Puerta', verse: 'y al mirar por la cerradura descubrimos que alguien más entró.' },
    { tag: 'Cierre · Infinito', verse: 'demostrando que ningún poema termina en un único orden.' }
  ]
];

/* Boom Latinoamericano authors (from BBC Mundo article) */
const BOOM_AUTHORS = [
  {
    name: 'Gabriel García Márquez',
    work: 'Cien años de soledad (1967)',
    image: 'assets/authors/garcia-marquez.webp',
    note: 'El tiempo circular, la memoria colectiva y lo maravilloso cotidiano como territorio literario.'
  },
  {
    name: 'Julio Cortázar',
    work: 'Rayuela (1963)',
    image: 'assets/authors/cortazar.webp',
    note: 'Pionero de la lectura no lineal: un tablero de dirección que invita al lector a elegir su propio orden.'
  },
  {
    name: 'Carlos Fuentes',
    work: 'La muerte de Artemio Cruz (1962)',
    image: 'assets/authors/carlos-fuentes.webp',
    note: 'Narrativa fragmentada en múltiples voces y tiempos que reconstruyen una vida desde distintos ángulos.'
  },
  {
    name: 'Mario Vargas Llosa y Carmen Balcells',
    work: 'La ciudad y los perros · Impulso editorial',
    image: 'assets/authors/vargas-llosa-balcells.webp',
    note: 'La ciudad como laberinto de perspectivas y la red editorial que proyectó al Boom latinoamericano al mundo.'
  },
  {
    name: 'Cristina Peri Rossi',
    work: 'Voz poética y narrativa del exilio',
    image: 'assets/authors/cristina-peri-rossi.webp',
    note: 'Exploración del deseo, la palabra y el desplazamiento como espacios de resistencia literaria.'
  },
  {
    name: 'Encuentro del Boom',
    work: 'Vargas Llosa, Cortázar, Fuentes y García Márquez',
    image: 'assets/authors/boom-grupo.webp',
    note: 'Una generación que rompió la linealidad tradicional y convirtió al lector en cómplice activo del texto.'
  }
];

/* YouTube external literary inspirations */
const YOUTUBE_LINKS = [
  {
    badge: 'YouTube · Lectura no lineal',
    title: 'Julio Cortázar y «Rayuela»: leer sin un único orden',
    desc: 'Cómo funciona el tablero de dirección y por qué el lector se vuelve coautor del recorrido.',
    url: 'https://www.youtube.com/results?search_query=Julio+Cortazar+Rayuela+lectura+no+lineal'
  },
  {
    badge: 'YouTube · Boom Latinoamericano',
    title: 'Gabriel García Márquez y el Boom latinoamericano',
    desc: 'Documentales, entrevistas y análisis sobre la revolución narrativa latinoamericana del siglo XX.',
    url: 'https://www.youtube.com/results?search_query=Boom+latinoamericano+Gabriel+Garcia+Marquez+documental'
  },
  {
    badge: 'YouTube · Poesía experimental',
    title: 'Poesía combinatoria y literatura potencial (Oulipo)',
    desc: 'Exploraciones sobre cómo un conjunto finito de versos genera miles de poemas posibles.',
    url: 'https://www.youtube.com/results?search_query=poesia+combinatoria+Oulipo+Raymond+Queneau'
  }
];

// Application State
const state = {
  order: [...POEM1_PRESETS.original],
  viewMode: 'full',
  stepIndex: 0,
  history: [],
  draggedIndex: null,
  stanzaOrder: [1, 2, 3, 4, 5, 6, 7, 8],
  stanzaView: 'list', // 'list' | 'tree'
  stanzaTreeOrder: [],
  draggedStanzaIndex: null,
  treePath: [],
  communityPoems: [],
  communityExpanded: false
};

// DOM References
const els = {
  navToggle: document.getElementById('nav-toggle'),
  mainNav: document.getElementById('main-nav'),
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
  stanzasListContainer: document.getElementById('stanzas-list-container'),
  stanzasTreeContainer: document.getElementById('stanzas-tree-container'),
  stanzasGrid: document.getElementById('stanzas-grid'),
  stanzasOrderCode: document.getElementById('stanzas-order-code'),
  stanzaModeBtns: document.querySelectorAll('.chip[data-stanza-mode]'),
  btnShuffleStanzas: document.getElementById('btn-shuffle-stanzas'),
  btnStanzaViewList: document.getElementById('stanza-view-list'),
  btnStanzaViewTree: document.getElementById('stanza-view-tree'),
  stanzaTreeProgress: document.getElementById('stanza-tree-progress'),
  stanzaTreeNodes: document.getElementById('stanza-tree-nodes'),
  stanzaTreeEmpty: document.getElementById('stanza-tree-empty'),
  stanzaTreeOptions: document.getElementById('stanza-tree-options'),
  btnStanzaTreeBack: document.getElementById('btn-stanza-tree-back'),
  btnStanzaTreeReset: document.getElementById('btn-stanza-tree-reset'),
  btnStanzaTreeCopy: document.getElementById('btn-stanza-tree-copy'),
  treeLevelBadge: document.getElementById('tree-level-badge'),
  treeChoices: document.getElementById('tree-choices'),
  treePoemPreview: document.getElementById('tree-poem-preview'),
  treeEmptyHint: document.getElementById('tree-empty-hint'),
  btnTreeBack: document.getElementById('btn-tree-back'),
  btnTreeReset: document.getElementById('btn-tree-reset'),
  btnCopyTree: document.getElementById('btn-copy-tree'),
  treeAudioGrid: document.getElementById('tree-audio-grid'),
  communityForm: document.getElementById('community-form'),
  poemTitleInput: document.getElementById('poem-title-input'),
  poemAuthorInput: document.getElementById('poem-author-input'),
  poemAnonCheckbox: document.getElementById('poem-anon-checkbox'),
  poemBodyInput: document.getElementById('poem-body-input'),
  communityCountBadge: document.getElementById('community-count-badge'),
  communityList: document.getElementById('community-list'),
  communityEmpty: document.getElementById('community-empty'),
  communityMoreWrap: document.getElementById('community-more-wrap'),
  btnCommunityToggle: document.getElementById('btn-community-toggle'),
  btnCommunityRefresh: document.getElementById('btn-community-refresh'),
  btnCommunitySubmit: document.getElementById('btn-community-submit'),
  authorsGrid: document.getElementById('authors-grid'),
  youtubeGrid: document.getElementById('youtube-grid'),
  teamGrid: document.getElementById('team-grid'),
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
   Mobile Navigation & Scroll Reveal
   ========================================================================== */

function setupNavigation() {
  if (!els.navToggle || !els.mainNav) return;

  els.navToggle.addEventListener('click', () => {
    const isOpen = els.mainNav.classList.toggle('is-open');
    els.navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  els.mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      els.mainNav.classList.remove('is-open');
      els.navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function setupSidePortraitsReveal() {
  const portraits = document.querySelectorAll('[data-reveal]');
  if (!portraits.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { threshold: 0.1 }
  );

  // Reveal side portraits progressively as the user scrolls past the hero
  const revealOnScroll = () => {
    const scrollY = window.scrollY;
    portraits.forEach((el, idx) => {
      const threshold = 320 + idx * 240;
      el.classList.toggle('is-visible', scrollY > threshold);
      observer.observe(el);
    });
  };

  window.addEventListener('scroll', revealOnScroll, { passive: true });
  revealOnScroll();
}

/* ==========================================================================
   Poem 1: La ciudad también sabe perderse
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

  els.verseList.innerHTML = '';
  state.order.forEach((verseId, idx) => {
    const verse = getVerseById(verseId);
    const li = document.createElement('li');
    li.className = 'verse-item entering';
    li.style.animationDelay = `${idx * 26}ms`;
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

    li.querySelectorAll('.move-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dir = Number(btn.dataset.dir);
        moveVerse(idx, idx + dir);
      });
    });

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
   Poem 2: El otro lado del espejo (Audio + Stanzas)
   ========================================================================== */

function renderAudioGrid(container, items) {
  if (!container) return;
  container.innerHTML = '';

  items.forEach((audioItem) => {
    const card = document.createElement('article');
    card.className = 'audio-card';

    card.innerHTML = `
      <div class="audio-card-top">
        <div>
          <h4 class="audio-card-title">${audioItem.title}</h4>
          <p class="audio-card-desc">${audioItem.description}</p>
          <span class="audio-focus-tag">${audioItem.focus}</span>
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
      document.querySelectorAll('.audio-player-element').forEach((other) => {
        if (other !== audioEl && !other.paused) {
          other.pause();
        }
      });
      card.classList.add('is-playing');
    });

    audioEl.addEventListener('pause', () => card.classList.remove('is-playing'));
    audioEl.addEventListener('ended', () => card.classList.remove('is-playing'));

    container.appendChild(card);
  });
}

function renderPoem2Audios() {
  renderAudioGrid(els.audioGrid, POEM2_AUDIOS);
}

function getStanzaById(id) {
  return POEM2_STANZAS.find((s) => s.id === id);
}

function moveStanza(fromIdx, toIdx) {
  if (toIdx < 0 || toIdx >= state.stanzaOrder.length) return;
  const next = [...state.stanzaOrder];
  const [moved] = next.splice(fromIdx, 1);
  next.splice(toIdx, 0, moved);
  state.stanzaOrder = next;
  renderPoem2Stanzas();
}

function setStanzaView(view) {
  state.stanzaView = view;
  const isList = view === 'list';
  els.stanzasListContainer.hidden = !isList;
  els.stanzasTreeContainer.hidden = isList;
  els.btnStanzaViewList.classList.toggle('active', isList);
  els.btnStanzaViewList.setAttribute('aria-pressed', String(isList));
  els.btnStanzaViewTree.classList.toggle('active', !isList);
  els.btnStanzaViewTree.setAttribute('aria-pressed', String(!isList));
  if (isList) {
    renderPoem2Stanzas();
  } else {
    renderPoem2Tree();
  }
}

function renderPoem2Stanzas() {
  const originalIds = [1, 2, 3, 4, 5, 6, 7, 8];
  const reverseIds = [8, 7, 6, 5, 4, 3, 2, 1];

  els.stanzasOrderCode.textContent = formatOrder(state.stanzaOrder);
  els.stanzaModeBtns.forEach((btn) => {
    const mode = btn.dataset.stanzaMode;
    const isMatch =
      (mode === 'original' && arraysEqual(state.stanzaOrder, originalIds)) ||
      (mode === 'silencio' && arraysEqual(state.stanzaOrder, reverseIds));
    btn.classList.toggle('active', isMatch);
  });

  els.stanzasGrid.innerHTML = '';

  state.stanzaOrder.forEach((stanzaId, idx) => {
    const stanza = getStanzaById(stanzaId);
    const card = document.createElement('article');
    card.className = 'stanza-card';
    card.draggable = true;
    card.dataset.index = idx;

    const interpId = `interp-${stanza.id}`;
    card.innerHTML = `
      <div>
        <div class="stanza-header">
          <div class="stanza-header-left">
            <span class="stanza-num">Verso 0${stanza.id}</span>
            <span class="stanza-symbol">${stanza.symbol}</span>
          </div>
          <div class="stanza-move-controls">
            <button type="button" class="stanza-move-btn" data-dir="-1" aria-label="Mover antes Verso ${stanza.id}" ${idx === 0 ? 'disabled' : ''}>↑</button>
            <button type="button" class="stanza-move-btn" data-dir="1" aria-label="Mover después Verso ${stanza.id}" ${idx === state.stanzaOrder.length - 1 ? 'disabled' : ''}>↓</button>
          </div>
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

    card.querySelectorAll('.stanza-move-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        moveStanza(idx, idx + Number(btn.dataset.dir));
      });
    });

    card.addEventListener('dragstart', (e) => {
      state.draggedStanzaIndex = idx;
      card.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });

    card.addEventListener('dragend', () => {
      state.draggedStanzaIndex = null;
      card.classList.remove('dragging');
    });

    card.addEventListener('dragover', (e) => e.preventDefault());

    card.addEventListener('drop', (e) => {
      e.preventDefault();
      if (state.draggedStanzaIndex !== null && state.draggedStanzaIndex !== idx) {
        moveStanza(state.draggedStanzaIndex, idx);
      }
    });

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

function renderPoem2Tree() {
  const chosen = state.stanzaTreeOrder;
  const remaining = POEM2_STANZAS.filter((s) => !chosen.includes(s.id));

  els.stanzaTreeProgress.textContent = `${chosen.length} de 8 versos anexados`;
  els.stanzasOrderCode.textContent = chosen.length ? formatOrder(chosen) : '—';
  els.btnStanzaTreeBack.disabled = chosen.length === 0;
  els.btnStanzaTreeCopy.disabled = chosen.length === 0;
  els.stanzaTreeEmpty.hidden = chosen.length > 0;

  // Render trunk nodes
  els.stanzaTreeNodes.innerHTML = '';
  chosen.forEach((stanzaId, idx) => {
    const stanza = getStanzaById(stanzaId);
    const li = document.createElement('li');
    li.className = 'stanza-tree-node';
    li.innerHTML = `
      <div class="stanza-tree-node-meta">Rama ${idx + 1} · Verso 0${stanza.id} (${stanza.symbol})</div>
      <p class="stanza-tree-node-lines">${stanza.lines}</p>
    `;
    els.stanzaTreeNodes.appendChild(li);
  });

  // Render available branches to annex
  els.stanzaTreeOptions.innerHTML = '';
  if (remaining.length === 0) {
    const doneMsg = document.createElement('div');
    doneMsg.className = 'tree-complete-box';
    doneMsg.innerHTML = `<p>Has conectado los 8 versos de «El otro lado del espejo» en tu propio árbol de lectura.</p>`;
    els.stanzaTreeOptions.appendChild(doneMsg);
    return;
  }

  remaining.forEach((stanza) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'stanza-branch-option';
    const firstLine = stanza.lines.split('\n')[0];
    btn.innerHTML = `
      <div class="stanza-branch-option-meta">
        <span>Verso 0${stanza.id} · ${stanza.symbol}</span>
        <span>+ Anexar rama</span>
      </div>
      <div class="stanza-branch-option-preview">${firstLine}...</div>
    `;
    btn.addEventListener('click', () => {
      state.stanzaTreeOrder.push(stanza.id);
      renderPoem2Tree();
    });
    els.stanzaTreeOptions.appendChild(btn);
  });
}

/* ==========================================================================
   Section 03: Árbol de versos (Branching Tree Builder)
   ========================================================================== */

function renderTree() {
  const level = state.treePath.length;
  const maxLevels = TREE_LEVELS.length;

  els.btnTreeBack.disabled = level === 0;
  els.btnCopyTree.disabled = level === 0;
  els.treeEmptyHint.hidden = level > 0;

  // Render assembled poem preview
  els.treePoemPreview.innerHTML = '';
  state.treePath.forEach((node) => {
    const li = document.createElement('li');
    li.className = 'tree-poem-line';
    li.textContent = node.verse;
    els.treePoemPreview.appendChild(li);
  });

  // Render current branch choices or completion state
  els.treeChoices.innerHTML = '';

  if (level >= maxLevels) {
    els.treeLevelBadge.textContent = `Recorrido completo (${maxLevels} de ${maxLevels})`;
    const doneBox = document.createElement('div');
    doneBox.className = 'tree-complete-box';
    doneBox.innerHTML = `
      <p>Has tejido un poema completo a partir de tus decisiones. Puedes copiarlo o reiniciar el árbol para explorar otra ramificación.</p>
      <button type="button" class="btn btn-primary" id="btn-tree-restart-inline">Explorar otro camino</button>
    `;
    doneBox.querySelector('#btn-tree-restart-inline').addEventListener('click', () => {
      state.treePath = [];
      renderTree();
    });
    els.treeChoices.appendChild(doneBox);
    return;
  }

  const levelLabels = [
    'Nivel 1 de 4 · Elige el inicio',
    'Nivel 2 de 4 · Elige la dirección',
    'Nivel 3 de 4 · Elige el desvío',
    'Nivel 4 de 4 · Elige el cierre'
  ];
  els.treeLevelBadge.textContent = levelLabels[level];

  TREE_LEVELS[level].forEach((branch) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tree-branch-btn';
    btn.innerHTML = `
      <span class="tree-branch-tag">${branch.tag}</span>
      <span class="tree-branch-verse">${branch.verse}</span>
    `;
    btn.addEventListener('click', () => {
      state.treePath.push(branch);
      renderTree();
    });
    els.treeChoices.appendChild(btn);
  });
}

/* ==========================================================================
   Section 04: Referentes Literarios & YouTube
   ========================================================================== */

function renderReferences() {
  els.authorsGrid.innerHTML = '';
  BOOM_AUTHORS.forEach((author) => {
    const card = document.createElement('article');
    card.className = 'author-card';
    card.innerHTML = `
      <img class="author-photo" src="${author.image}" alt="${author.name}" loading="lazy" />
      <div class="author-body">
        <h3 class="author-name">${author.name}</h3>
        <p class="author-work">${author.work}</p>
        <p class="author-note">${author.note}</p>
      </div>
    `;
    els.authorsGrid.appendChild(card);
  });

  els.youtubeGrid.innerHTML = '';
  YOUTUBE_LINKS.forEach((item) => {
    const link = document.createElement('a');
    link.className = 'youtube-card';
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.innerHTML = `
      <div>
        <span class="yt-badge">▶ ${item.badge}</span>
        <h4 class="yt-title">${item.title}</h4>
        <p class="yt-desc">${item.desc}</p>
      </div>
      <span class="yt-cta">Ver en YouTube ↗</span>
    `;
    els.youtubeGrid.appendChild(link);
  });
}

/* ==========================================================================
   Poemas de la comunidad (Compartidos en línea · Máximo 5 visibles + Ver más)
   ========================================================================== */

function saveLocalCommunityCache(poems) {
  try {
    localStorage.setItem(COMMUNITY_STORAGE_KEY, JSON.stringify(poems));
  } catch {
    // Ignore storage errors
  }
}

async function fetchRemoteCommunityPoems({ silent = true } = {}) {
  try {
    const resp = await fetch(COMMUNITY_API_URL, { cache: 'no-store' });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const json = await resp.json();
    const remotePoems = Array.isArray(json?.data?.poems) ? json.data.poems : [];
    state.communityPoems = remotePoems;
    saveLocalCommunityCache(remotePoems);
    renderCommunityPoems();
    if (!silent) showToast('Poemas de la comunidad actualizados.');
  } catch {
    // Fall back to local cache if offline
    try {
      const cached = localStorage.getItem(COMMUNITY_STORAGE_KEY);
      state.communityPoems = cached ? JSON.parse(cached) : [];
    } catch {
      state.communityPoems = [];
    }
    renderCommunityPoems();
    if (!silent) showToast('No se pudo conectar para actualizar.');
  }
}

async function publishCommunityPoem(newPoem) {
  // Fetch latest remote list first so we don't overwrite concurrent submissions
  let currentList = [...state.communityPoems];
  try {
    const getResp = await fetch(COMMUNITY_API_URL, { cache: 'no-store' });
    if (getResp.ok) {
      const json = await getResp.json();
      if (Array.isArray(json?.data?.poems)) {
        currentList = json.data.poems;
      }
    }
  } catch {
    // Continue with local state if GET fails
  }

  const updatedList = [newPoem, ...currentList];

  const putResp = await fetch(COMMUNITY_API_URL, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'poemas-infinitos-comunidad',
      data: { poems: updatedList }
    })
  });

  if (!putResp.ok) {
    throw new Error(`HTTP ${putResp.status}`);
  }

  state.communityPoems = updatedList;
  saveLocalCommunityCache(updatedList);
  renderCommunityPoems();
}

function loadCommunityPoems() {
  try {
    const cached = localStorage.getItem(COMMUNITY_STORAGE_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed)) {
        state.communityPoems = parsed;
      }
    }
  } catch {
    state.communityPoems = [];
  }
  renderCommunityPoems();
  fetchRemoteCommunityPoems({ silent: true });
}

function renderCommunityPoems() {
  const total = state.communityPoems.length;
  const maxVisible = 5;
  const visibleItems = state.communityExpanded
    ? state.communityPoems
    : state.communityPoems.slice(0, maxVisible);

  els.communityCountBadge.textContent = `${total} ${total === 1 ? 'poema' : 'poemas'}`;
  els.communityEmpty.hidden = total > 0;
  els.communityList.innerHTML = '';

  visibleItems.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'community-card';

    const top = document.createElement('div');
    top.className = 'community-card-top';

    const titleEl = document.createElement('h4');
    titleEl.className = 'community-card-title';
    titleEl.textContent = item.title || 'Sin título';

    const authorEl = document.createElement('span');
    authorEl.className = 'community-card-author';
    authorEl.textContent = `Por ${item.author || 'Anónimo'}`;

    const bodyEl = document.createElement('p');
    bodyEl.className = 'community-card-body';
    bodyEl.textContent = item.body;

    top.appendChild(titleEl);
    top.appendChild(authorEl);
    card.appendChild(top);
    card.appendChild(bodyEl);
    els.communityList.appendChild(card);
  });

  if (total > maxVisible) {
    els.communityMoreWrap.hidden = false;
    const remaining = total - maxVisible;
    els.btnCommunityToggle.textContent = state.communityExpanded
      ? 'Ver menos'
      : `Ver más (${remaining} más)`;
  } else {
    els.communityMoreWrap.hidden = true;
  }
}

/* ==========================================================================
   Autores de la página (Universidad Distrital)
   ========================================================================== */

function renderTeamAuthors() {
  if (!els.teamGrid) return;
  els.teamGrid.innerHTML = '';

  TEAM_AUTHORS.forEach((member) => {
    const card = document.createElement('article');
    card.className = 'team-card';
    const scaleStyle = member.photoScale && member.photoScale !== 1
      ? `transform: scale(${member.photoScale}); transform-origin: ${member.photoPosition || 'center'};`
      : '';
    card.innerHTML = `
      <div class="team-photo-wrap">
        <img
          class="team-photo"
          src="${member.image}"
          alt="${member.name}"
          loading="lazy"
          style="object-position: ${member.photoPosition || 'center 20%'}; ${scaleStyle}"
        />
      </div>
      <div class="team-body">
        <h3 class="team-name">${member.name}</h3>
        <p class="team-role">${member.role}</p>
        <p class="team-uni">${member.university}</p>
      </div>
    `;
    els.teamGrid.appendChild(card);
  });
}

/* ==========================================================================
   Init
   ========================================================================== */

function init() {
  setupNavigation();
  setupSidePortraitsReveal();

  recordHistory(state.order);
  renderPoem1();
  renderPoem2Audios();
  renderPoem2Stanzas();
  renderTree();
  renderAudioGrid(els.treeAudioGrid, TREE_AUDIOS);
  loadCommunityPoems();
  renderCommunityPoems();
  renderReferences();
  renderTeamAuthors();

  // Poem 1 controls
  els.btnShuffle.addEventListener('click', () => {
    applyOrder(shuffleOrder(state.order), { record: true });
  });

  els.presetChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const preset = POEM1_PRESETS[chip.dataset.preset];
      if (preset) applyOrder(preset, { record: true });
    });
  });

  els.btnViewFull.addEventListener('click', () => setViewMode('full'));
  els.btnViewStep.addEventListener('click', () => setViewMode('step'));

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

  // Poem 2 stanza mode & tree controls
  els.stanzaModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.stanzaOrder = btn.dataset.stanzaMode === 'silencio'
        ? [8, 7, 6, 5, 4, 3, 2, 1]
        : [1, 2, 3, 4, 5, 6, 7, 8];
      setStanzaView('list');
    });
  });

  els.btnShuffleStanzas.addEventListener('click', () => {
    state.stanzaOrder = shuffleOrder(state.stanzaOrder);
    setStanzaView('list');
  });

  els.btnStanzaViewList.addEventListener('click', () => setStanzaView('list'));
  els.btnStanzaViewTree.addEventListener('click', () => setStanzaView('tree'));

  els.btnStanzaTreeBack.addEventListener('click', () => {
    if (state.stanzaTreeOrder.length > 0) {
      state.stanzaTreeOrder.pop();
      renderPoem2Tree();
    }
  });

  els.btnStanzaTreeReset.addEventListener('click', () => {
    state.stanzaTreeOrder = [];
    renderPoem2Tree();
  });

  els.btnStanzaTreeCopy.addEventListener('click', async () => {
    if (!state.stanzaTreeOrder.length) return;
    const body = state.stanzaTreeOrder.map((id) => getStanzaById(id).lines).join('\n\n');
    const text = `El otro lado del espejo (Árbol: ${formatOrder(state.stanzaTreeOrder)})\n\n${body}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Árbol de «El otro lado del espejo» copiado al portapapeles.');
    } catch {
      showToast('No se pudo copiar automáticamente.');
    }
  });

  // Tree controls
  els.btnTreeBack.addEventListener('click', () => {
    if (state.treePath.length > 0) {
      state.treePath.pop();
      renderTree();
    }
  });

  els.btnTreeReset.addEventListener('click', () => {
    state.treePath = [];
    renderTree();
  });

  els.btnCopyTree.addEventListener('click', async () => {
    if (!state.treePath.length) return;
    const text = `Mi recorrido en Poemas infinitos\n\n${state.treePath.map((n) => n.verse).join('\n')}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Poema ramificado copiado al portapapeles.');
    } catch {
      showToast('No se pudo copiar automáticamente.');
    }
  });

  // Community poems controls
  els.poemAnonCheckbox.addEventListener('change', () => {
    const isAnon = els.poemAnonCheckbox.checked;
    els.poemAuthorInput.disabled = isAnon;
    if (isAnon) {
      els.poemAuthorInput.value = '';
    }
  });

  els.communityForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const body = els.poemBodyInput.value.trim();
    if (!body) return;

    const title = els.poemTitleInput.value.trim() || 'Sin título';
    const isAnon = els.poemAnonCheckbox.checked;
    const author = isAnon ? 'Anónimo' : (els.poemAuthorInput.value.trim() || 'Anónimo');

    els.btnCommunitySubmit.disabled = true;
    els.btnCommunitySubmit.textContent = 'Publicando...';

    try {
      await publishCommunityPoem({
        id: Date.now(),
        title,
        author,
        body,
        createdAt: new Date().toISOString()
      });
      els.communityForm.reset();
      els.poemAuthorInput.disabled = false;
      showToast('Tu poema fue publicado y ya es visible para todos.');
    } catch {
      showToast('No se pudo publicar en línea. Intenta nuevamente.');
    } finally {
      els.btnCommunitySubmit.disabled = false;
      els.btnCommunitySubmit.textContent = 'Publicar poema';
    }
  });

  els.btnCommunityRefresh.addEventListener('click', () => {
    fetchRemoteCommunityPoems({ silent: false });
  });

  els.btnCommunityToggle.addEventListener('click', () => {
    state.communityExpanded = !state.communityExpanded;
    renderCommunityPoems();
  });
}

document.addEventListener('DOMContentLoaded', init);
