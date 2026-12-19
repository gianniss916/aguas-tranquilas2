/* =========================================================
   ÁGUAS TRANQUILAS — LÓGICA PRINCIPAL DO PWA
   ========================================================= */

(function () {
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function buildWhatsAppUrl(text) {
    const phone = String(CONTEUDO.config.seuWhatsApp || "").replace(/\D/g, "");
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  }

  function extractYouTubeId(url) {
    if (!url) return null;
    const match = url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
    return match ? match[1] : null;
  }

  /* =========================================================
     1. TEMA CLARO / ESCURO
     ========================================================= */
  const themeToggle = $("#themeToggle");
  const themeIcon = $("#themeIcon");
  const themeColorMeta = $("#themeColorMeta");

  function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    themeIcon.textContent = dark ? "☀️" : "🌙";
    themeColorMeta.setAttribute("content", dark ? "#181324" : "#FFFBF5");
    localStorage.setItem("aguas_theme", dark ? "dark" : "light");
  }

  applyTheme(localStorage.getItem("aguas_theme") === "dark");

  themeToggle.addEventListener("click", () => {
    applyTheme(!document.body.classList.contains("dark"));
  });

  /* =========================================================
     2. NAVEGAÇÃO ENTRE ABAS E SUB-ABAS
     ========================================================= */
  function openTab(tabName) {
    $$(".tab-panel").forEach((p) => p.classList.remove("active"));
    $$(".nav-btn").forEach((b) => b.classList.remove("active"));

    const targetPanel = $(`#tab-${tabName}`);
    const targetNav = $(`.nav-btn[data-tab="${tabName}"]`);
    if (targetPanel) targetPanel.classList.add("active");
    if (targetNav) targetNav.classList.add("active");

    window.scrollTo({ top: 0, behavior: "smooth" });
    if (tabName === "desacelerar") {
      setTimeout(resizeLightCanvas, 60);
    }
  }

  function openTool(toolName) {
    $$(".tool-pill").forEach((b) => b.classList.remove("active"));
    $$(".tool-box").forEach((t) => t.classList.remove("active"));

    const pill = $(`.tool-pill[data-tool="${toolName}"]`);
    const box = $(`#tool-${toolName}`);
    if (pill) pill.classList.add("active");
    if (box) box.classList.add("active");

    if (toolName === "luz") {
      setTimeout(resizeLightCanvas, 60);
    }
  }

  $$(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => openTab(btn.dataset.tab));
  });

  $$(".tool-pill").forEach((btn) => {
    btn.addEventListener("click", () => openTool(btn.dataset.tool));
  });

  $$("[data-goto-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openTab(btn.dataset.gotoTab);
      if (btn.dataset.gotoTool) openTool(btn.dataset.gotoTool);
    });
  });

  $$(".subtab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".subtab-btn").forEach((b) => b.classList.remove("active"));
      $$(".subtab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      $(`#subtab-${btn.dataset.subtab}`).classList.add("active");
    });
  });

  /* =========================================================
     3. MODAL GENÉRICO
     ========================================================= */
  const modalOverlay = $("#modalOverlay");
  const modalBody = $("#modalBody");

  function openModal(html) {
    modalBody.innerHTML = html;
    modalOverlay.classList.remove("hidden");
  }

  function closeModal() {
    modalOverlay.classList.add("hidden");
  }

  $("#modalClose").addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  /* =========================================================
     4. INÍCIO: SAUDAÇÃO, VERSÍCULO DO DIA E ATALHOS
     ========================================================= */
  function setupHome() {
    const hour = new Date().getHours();
    const apelido = CONTEUDO.config.apelidoDela || "meu amor";
    let saudacao = `Olá, ${apelido}`;
    let sub = "Em Cristo há descanso para a sua alma hoje.";

    if (hour >= 5 && hour < 12) {
      saudacao = `Bom dia, ${apelido}`;
      sub = "As misericórdias do Senhor se renovam nesta manhã.";
    } else if (hour >= 12 && hour < 18) {
      saudacao = `Boa tarde, ${apelido}`;
      sub = "Vai no seu ritmo. Jesus caminha ao seu lado.";
    } else {
      saudacao = `Boa noite, ${apelido}`;
      sub = "Desacelera a mente e entrega o seu descanso ao Pai.";
    }

    $("#greetingTitle").textContent = saudacao;
    $("#greetingSubtitle").textContent = sub;

    // Links Spotify
    const spotifyMain = CONTEUDO.config.playlistNossaSpotify || "https://open.spotify.com/";
    const spotifyWorship = CONTEUDO.config.playlistLouvoresSpotify || spotifyMain;
    $("#homeSpotifyBtn").href = spotifyMain;
    $("#desacelerarSpotifyLink").href = spotifyMain;
    $("#worshipSpotifyCard").href = spotifyWorship;

    // Botão rápido de WhatsApp no Início abre opções prontas
    $("#homeWhatsAppBtn").addEventListener("click", () => {
      const linksHtml = CONTEUDO.mensagensWhatsApp
        .map(
          (m) => `
          <a class="wa-btn" href="${buildWhatsAppUrl(m.texto)}" target="_blank" rel="noopener">
            <span>${escapeHtml(m.label)}</span>
            <span>↗</span>
          </a>`
        )
        .join("");

      openModal(`
        <h3 class="serif-subtitle">Falar comigo 💛</h3>
        <p class="mini-text">Escolha uma mensagem — ela já abre prontinha no WhatsApp, é só apertar enviar:</p>
        <div class="wa-list">${linksHtml}</div>
      `);
    });

    // Cartão do dia determinístico por dia do ano + botão trocar
    const dayIndex = Math.floor(Date.now() / 86400000);
    let verseIdx = dayIndex % CONTEUDO.versiculosDoDia.length;
    let quoteIdx = dayIndex % CONTEUDO.frasesCristas.length;

    function renderDailyCard() {
      const v = CONTEUDO.versiculosDoDia[verseIdx];
      const q = CONTEUDO.frasesCristas[quoteIdx];
      $("#dailyVerseText").textContent = `“${v.texto}”`;
      $("#dailyVerseRef").textContent = v.ref;
      $("#dailyChristianQuote").textContent = `“${q.texto}”`;
      $("#dailyChristianAuthor").textContent = `— ${q.autor}`;
    }

    renderDailyCard();

    $("#btnNovoVersiculo").addEventListener("click", () => {
      verseIdx = (verseIdx + 1) % CONTEUDO.versiculosDoDia.length;
      quoteIdx = (quoteIdx + 1) % CONTEUDO.frasesCristas.length;
      renderDailyCard();
    });
  }

  /* =========================================================
     5. JOGO 1: HARMONIA DE CORES (VISUOESPACIAL — EMILY HOLMES)
     ========================================================= */
  const GRADIENT_PALETTES = [
    // Amanhecer Rosa & Amarelo
    { tl: [250, 212, 224], tr: [253, 236, 178], bl: [216, 140, 170], br: [238, 186, 138] },
    // Lavanda & Manteiga
    { tl: [232, 214, 245], tr: [252, 235, 186], bl: [165, 138, 198], br: [236, 174, 186] },
    // Pêssego & Céu Suave
    { tl: [252, 219, 206], tr: [210, 230, 246], bl: [228, 152, 165], br: [152, 182, 216] },
    // Jardim Pastel
    { tl: [251, 226, 232], tr: [220, 238, 216], bl: [232, 190, 148], br: [148, 184, 162] },
  ];

  let paletteIdx = 0;
  let colorBoard = [];
  let selectedTileIndex = null;
  const LOCKED_INDICES = new Set([0, 3, 12, 15]); // Os 4 cantos ficam fixos

  function lerp(a, b, t) {
    return Math.round(a + (b - a) * t);
  }

  function bilinearColor(pal, row, col) {
    const u = col / 3;
    const v = row / 3;
    const rgb = [0, 1, 2].map((i) => {
      const top = lerp(pal.tl[i], pal.tr[i], u);
      const bot = lerp(pal.bl[i], pal.br[i], u);
      return lerp(top, bot, v);
    });
    return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
  }

  function initColorGame() {
    const pal = GRADIENT_PALETTES[paletteIdx % GRADIENT_PALETTES.length];
    const solved = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const idx = r * 4 + c;
        solved.push({ correctIdx: idx, color: bilinearColor(pal, r, c) });
      }
    }

    // Embaralha apenas as 12 peças livres
    const movableIndices = [];
    for (let i = 0; i < 16; i++) {
      if (!LOCKED_INDICES.has(i)) movableIndices.push(i);
    }

    const shuffledItems = movableIndices.map((i) => solved[i]);
    for (let i = shuffledItems.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledItems[i], shuffledItems[j]] = [shuffledItems[j], shuffledItems[i]];
    }

    // Garante que não comece já resolvido
    if (shuffledItems.every((item, k) => item.correctIdx === movableIndices[k])) {
      [shuffledItems[0], shuffledItems[1]] = [shuffledItems[1], shuffledItems[0]];
    }

    colorBoard = [...solved];
    movableIndices.forEach((boardPos, k) => {
      colorBoard[boardPos] = shuffledItems[k];
    });

    selectedTileIndex = null;
    $("#colorWinMsg").classList.add("hidden");
    renderColorGrid();
  }

  function renderColorGrid() {
    const grid = $("#colorGrid");
    grid.innerHTML = "";

    colorBoard.forEach((tile, idx) => {
      const el = document.createElement("button");
      el.type = "button";
      el.className = "color-tile";
      if (LOCKED_INDICES.has(idx)) el.classList.add("locked");
      if (selectedTileIndex === idx) el.classList.add("selected");
      el.style.backgroundColor = tile.color;
      el.setAttribute("aria-label", `Bloco de cor ${idx + 1}`);

      el.addEventListener("click", () => {
        if (LOCKED_INDICES.has(idx)) return;
        if (selectedTileIndex === null) {
          selectedTileIndex = idx;
          renderColorGrid();
        } else if (selectedTileIndex === idx) {
          selectedTileIndex = null;
          renderColorGrid();
        } else {
          [colorBoard[selectedTileIndex], colorBoard[idx]] = [
            colorBoard[idx],
            colorBoard[selectedTileIndex],
          ];
          selectedTileIndex = null;
          renderColorGrid();
          checkColorWin();
        }
      });

      grid.appendChild(el);
    });
  }

  function checkColorWin() {
    const won = colorBoard.every((tile, idx) => tile.correctIdx === idx);
    if (won) {
      $("#colorWinMsg").classList.remove("hidden");
    }
  }

  $("#btnNovoDegrade").addEventListener("click", () => {
    paletteIdx++;
    initColorGame();
  });

  /* =========================================================
     6. JOGO 2: CÉU DE LUZ (FASCINAÇÃO SUAVE + PENTATÔNICA)
     ========================================================= */
  const canvas = $("#lightCanvas");
  const ctx = canvas.getContext("2d");
  let lightSoundEnabled = true;
  let audioCtx = null;
  let ripples = [];
  let stars = [];
  let tapCount = 0;
  let whisperTimer = null;

  // Escala pentatônica maior suave (Dó, Ré, Mi, Sol, Lá) — sempre afinada!
  const PENTATONIC = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
  const RIPPLE_COLORS = ["#f9c6d6", "#fde49c", "#e4c9f8", "#fff0d6"];

  function playSoftChime(xRatio) {
    if (!lightSoundEnabled) return;
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      const noteIdx = Math.min(
        PENTATONIC.length - 1,
        Math.max(0, Math.floor(xRatio * PENTATONIC.length))
      );
      osc.type = "sine";
      osc.frequency.setValueAtTime(PENTATONIC[noteIdx], now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.11, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.5);
    } catch (e) {
      // Silencioso caso o navegador bloqueie áudio
    }
  }

  function resizeLightCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (stars.length === 0) {
      for (let i = 0; i < 36; i++) {
        stars.push({
          x: Math.random() * rect.width,
          y: Math.random() * rect.height,
          r: Math.random() * 1.6 + 0.4,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }
  }

  function spawnRipple(x, y, playAudio = true) {
    const rect = canvas.getBoundingClientRect();
    const color = RIPPLE_COLORS[Math.floor(Math.random() * RIPPLE_COLORS.length)];
    ripples.push({ x, y, r: 4, maxR: 55 + Math.random() * 40, alpha: 0.85, color });
    if (playAudio) playSoftChime(x / (rect.width || 1));

    tapCount++;
    if (tapCount % 4 === 1 && CONTEUDO.sussurrosCeuDeLuz.length > 0) {
      const msg =
        CONTEUDO.sussurrosCeuDeLuz[
          Math.floor(tapCount / 4) % CONTEUDO.sussurrosCeuDeLuz.length
        ];
      const wEl = $("#canvasWhisper");
      wEl.textContent = msg;
      wEl.classList.add("show");
      clearTimeout(whisperTimer);
      whisperTimer = setTimeout(() => wEl.classList.remove("show"), 3200);
    }
  }

  let lastDragTime = 0;
  function handlePointer(e, isMove) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (isMove) {
      const now = Date.now();
      if (now - lastDragTime < 140) return;
      lastDragTime = now;
    }
    spawnRipple(x, y, true);
  }

  let isPointerDown = false;
  canvas.addEventListener("pointerdown", (e) => {
    isPointerDown = true;
    handlePointer(e, false);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (isPointerDown) handlePointer(e, true);
  });
  window.addEventListener("pointerup", () => {
    isPointerDown = false;
  });

  $("#btnToggleSound").addEventListener("click", (e) => {
    lightSoundEnabled = !lightSoundEnabled;
    e.currentTarget.textContent = lightSoundEnabled ? "🔊 Som ligado" : "🔇 Silencioso";
    e.currentTarget.setAttribute("aria-pressed", String(lightSoundEnabled));
  });

  function animateLightCanvas(t) {
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      ctx.clearRect(0, 0, rect.width, rect.height);

      // Estrelinhas respirando devagar
      stars.forEach((s) => {
        const a = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(t * 0.0015 + s.phase));
        ctx.fillStyle = `rgba(255, 245, 230, ${a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Ondas suaves
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 1.1;
        rp.alpha *= 0.975;

        ctx.strokeStyle = rp.color;
        ctx.globalAlpha = Math.max(0, rp.alpha);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = rp.color;
        ctx.globalAlpha = Math.max(0, rp.alpha * 0.22);
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r * 0.45, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = 1;
        if (rp.alpha < 0.02 || rp.r > rp.maxR) ripples.splice(i, 1);
      }
    }
    requestAnimationFrame(animateLightCanvas);
  }

  /* =========================================================
     7. JOGO 3: ENTREGAR A CRISTO (DESFUSÃO COGNITIVA / ACT)
     ========================================================= */
  const CLOUD_PROMISES = [
    "“Lança o teu cuidado sobre o Senhor, e Ele te susterá.” — Salmos 55:22",
    "“Em paz me deito e logo adormeço, pois só Tu, Senhor, me fazes viver em segurança.” — Salmos 4:8",
    "“A minha graça te basta, porque o meu poder se aperfeiçoa na fraqueza.” — 2 Coríntios 12:9",
    "“Não temas, porque Eu sou contigo; Eu te fortaleço e te ajudo.” — Isaías 41:10",
  ];

  $("#btnReleaseCloud").addEventListener("click", () => {
    const input = $("#cloudInput");
    const txt = input.value.trim();
    if (!txt) {
      input.focus();
      return;
    }

    const inputWrap = $("#cloudInputWrap");
    const cloud = $("#floatingCloud");
    const promiseBox = $("#cloudPromise");

    inputWrap.classList.add("hidden");
    promiseBox.classList.add("hidden");

    cloud.textContent = txt.length > 110 ? txt.slice(0, 110) + "..." : txt;
    cloud.classList.remove("hidden");
    // Reinicia animação
    cloud.style.animation = "none";
    void cloud.offsetWidth;
    cloud.style.animation = "";

    input.value = "";

    setTimeout(() => {
      cloud.classList.add("hidden");
      const randomPromise = CLOUD_PROMISES[Math.floor(Math.random() * CLOUD_PROMISES.length)];
      $("#cloudPromiseText").textContent = randomPromise;
      promiseBox.classList.remove("hidden");
    }, 3200);
  });

  $("#btnCloudAgain").addEventListener("click", () => {
    $("#cloudPromise").classList.add("hidden");
    $("#cloudInputWrap").classList.remove("hidden");
  });

  /* =========================================================
     8. FERRAMENTA 4: PAUSA (RESPIRAÇÃO + 5-4-3-2-1)
     ========================================================= */
  let breathMode = "478";
  let breathRunning = false;
  let breathTimer = null;

  const BREATH_CYCLES = {
    "478": [
      { label: "Inspira...", prayer: "O Senhor é o meu pastor", sec: 4, scale: 1.42 },
      { label: "Segura...", prayer: "Ele está aqui comigo", sec: 7, scale: 1.42 },
      { label: "Solta devagar...", prayer: "Eu descanso em Ti", sec: 8, scale: 0.92 },
    ],
    "4444": [
      { label: "Inspira...", prayer: "Recebo a Tua paz", sec: 4, scale: 1.42 },
      { label: "Segura...", prayer: "Tu és o meu abrigo", sec: 4, scale: 1.42 },
      { label: "Solta...", prayer: "Entrego o meu medo", sec: 4, scale: 0.92 },
      { label: "Descansa...", prayer: "Estou segura em Cristo", sec: 4, scale: 0.92 },
    ],
  };

  $$("[data-breath]").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$("[data-breath]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      breathMode = btn.dataset.breath;
      if (breathRunning) stopBreathing();
    });
  });

  function stopBreathing() {
    breathRunning = false;
    clearTimeout(breathTimer);
    const circle = $("#breathCircle");
    circle.style.transitionDuration = "0.6s";
    circle.style.transform = "scale(1)";
    $("#breathLabel").textContent = "Pronta?";
    $("#breathPrayer").textContent = "";
    $("#btnBreathToggle").textContent = "Começar respiração";
  }

  function runBreathStep(stepIdx) {
    if (!breathRunning) return;
    const steps = BREATH_CYCLES[breathMode];
    const step = steps[stepIdx % steps.length];
    const circle = $("#breathCircle");

    $("#breathLabel").textContent = step.label;
    $("#breathPrayer").textContent = step.prayer;
    circle.style.transitionDuration = `${step.sec}s`;
    circle.style.transform = `scale(${step.scale})`;

    breathTimer = setTimeout(() => runBreathStep(stepIdx + 1), step.sec * 1000);
  }

  $("#btnBreathToggle").addEventListener("click", () => {
    if (breathRunning) {
      stopBreathing();
    } else {
      breathRunning = true;
      $("#btnBreathToggle").textContent = "Pausar";
      runBreathStep(0);
    }
  });

  // Aterramento 5-4-3-2-1
  $$(".ground-item").forEach((item) => {
    item.addEventListener("click", () => item.classList.toggle("done"));
  });

  $("#btnResetGrounding").addEventListener("click", () => {
    $$(".ground-item").forEach((item) => item.classList.remove("done"));
  });

  /* =========================================================
     9. PALAVRA & FÉ (SENTIMENTOS, PREGAÇÕES E FRASES)
     ========================================================= */
  function setupWordTab() {
    const chipsBox = $("#feelingsChips");
    chipsBox.innerHTML = "";

    CONTEUDO.sentimentos.forEach((s) => {
      const btn = document.createElement("button");
      btn.className = "chip";
      btn.textContent = s.nome;
      btn.addEventListener("click", () => {
        $$("#feelingsChips .chip").forEach((c) => c.classList.remove("active"));
        btn.classList.add("active");

        $("#feelingTitle").textContent = s.titulo;
        $("#feelingVerses").innerHTML = s.versiculos
          .map(
            (v) => `
            <div class="mini-verse">
              “${escapeHtml(v.texto)}”
              <strong>${escapeHtml(v.ref)}</strong>
            </div>`
          )
          .join("");

        $("#feelingQuotes").innerHTML = s.frases
          .map(
            (f) => `
            <div class="quote-card">
              <p>“${escapeHtml(f.texto)}”</p>
              <span>— ${escapeHtml(f.autor)}</span>
            </div>`
          )
          .join("");

        $("#feelingPrayer").textContent = s.oracao;
        $("#feelingResult").classList.remove("hidden");
      });
      chipsBox.appendChild(btn);
    });

    // Pregações
    const sermonsList = $("#sermonsList");
    sermonsList.innerHTML = "";
    CONTEUDO.pregacoes.forEach((p, idx) => {
      const item = document.createElement("div");
      item.className = "sermon-item";

      if (p.tipo === "youtube") {
        const ytId = extractYouTubeId(p.url);
        item.innerHTML = `
          <div class="sermon-top">
            <div>
              <h4>${escapeHtml(p.titulo)}</h4>
              <p class="sermon-meta">▶️ YouTube • ${escapeHtml(p.pregador)}</p>
            </div>
          </div>
          <button class="btn btn-soft" data-open-yt="${idx}">Assistir aqui sem distrações</button>
          <div id="yt-holder-${idx}"></div>
        `;
        item.querySelector("[data-open-yt]").addEventListener("click", (e) => {
          const holder = $(`#yt-holder-${idx}`);
          if (holder.innerHTML) {
            holder.innerHTML = "";
            e.currentTarget.textContent = "Assistir aqui sem distrações";
          } else if (ytId) {
            holder.innerHTML = `<iframe class="yt-embed" src="https://www.youtube-nocookie.com/embed/${ytId}?rel=0" title="${escapeHtml(p.titulo)}" allowfullscreen loading="lazy"></iframe>`;
            e.currentTarget.textContent = "Fechar vídeo";
          } else {
            window.open(p.url, "_blank", "noopener");
          }
        });
      } else {
        item.innerHTML = `
          <h4>${escapeHtml(p.titulo)}</h4>
          <p class="sermon-meta">🎧 Spotify • ${escapeHtml(p.pregador)}</p>
          <a class="btn btn-soft" href="${escapeHtml(p.url)}" target="_blank" rel="noopener">Ouvir no Spotify ↗</a>
        `;
      }

      sermonsList.appendChild(item);
    });

    // Frases de Grandes Cristãos
    let showAllQuotes = false;
    function renderQuotes() {
      const list = showAllQuotes
        ? CONTEUDO.frasesCristas
        : CONTEUDO.frasesCristas.slice(0, 4);

      $("#quotesShowcase").innerHTML = list
        .map(
          (q) => `
          <div class="quote-card">
            <p>“${escapeHtml(q.texto)}”</p>
            <span>— ${escapeHtml(q.autor)}</span>
          </div>`
        )
        .join("");

      $("#btnMoreQuotes").textContent = showAllQuotes ? "Mostrar menos" : "Ver todas";
    }

    renderQuotes();
    $("#btnMoreQuotes").addEventListener("click", () => {
      showAllQuotes = !showAllQuotes;
      renderQuotes();
    });
  }

  /* =========================================================
     10. NÓS (WHATSAPP, CARTINHAS, ÁUDIOS E FOTOS)
     ========================================================= */
  function setupNosTab() {
    // WhatsApp
    $("#whatsappButtons").innerHTML = CONTEUDO.mensagensWhatsApp
      .map(
        (m) => `
        <a class="wa-btn" href="${buildWhatsAppUrl(m.texto)}" target="_blank" rel="noopener">
          <span>${escapeHtml(m.label)}</span>
          <span>↗</span>
        </a>`
      )
      .join("");

    // Cartinhas
    const lettersList = $("#lettersList");
    lettersList.innerHTML = "";
    CONTEUDO.cartinhas.forEach((c) => {
      const btn = document.createElement("button");
      btn.className = "letter-envelope";
      btn.innerHTML = `
        <span>${escapeHtml(c.emoji || "💌")}</span>
        <strong>${escapeHtml(c.titulo)}</strong>
      `;
      btn.addEventListener("click", () => {
        openModal(`
          <h3 class="serif-subtitle">${escapeHtml(c.emoji || "💌")} ${escapeHtml(c.titulo)}</h3>
          <p style="white-space: pre-wrap; font-size: 0.95rem; line-height: 1.7;">${escapeHtml(c.texto)}</p>
        `);
      });
      lettersList.appendChild(btn);
    });

    // Áudios
    const audiosList = $("#audiosList");
    if (!CONTEUDO.audios || CONTEUDO.audios.length === 0) {
      audiosList.innerHTML = `<p class="mini-text">Em breve seus áudios vão aparecer aqui 💛</p>`;
    } else {
      audiosList.innerHTML = CONTEUDO.audios
        .map(
          (a) => `
          <div class="audio-item">
            <strong>🎙️ ${escapeHtml(a.titulo)}</strong>
            <span class="mini-text">${escapeHtml(a.descricao || "")}</span>
            ${
              a.arquivo
                ? `<audio controls preload="none" src="${escapeHtml(a.arquivo)}"></audio>`
                : `<p class="mini-text" style="margin-top:6px;">(Adicione o caminho do .mp3 no arquivo conteudo.js)</p>`
            }
          </div>`
        )
        .join("");
    }

    // Fotos
    const photosList = $("#photosList");
    if (!CONTEUDO.fotos || CONTEUDO.fotos.length === 0) {
      photosList.innerHTML = `<p class="mini-text" style="grid-column: 1 / -1;">Quando você subir fotos na pasta <code>/fotos</code> e listar no <code>conteudo.js</code>, nosso mural vai ficar lindo aqui 📸</p>`;
    } else {
      photosList.innerHTML = CONTEUDO.fotos
        .map(
          (f) => `
          <figure class="photo-card">
            <img src="${escapeHtml(f.imagem)}" alt="${escapeHtml(f.legenda || "Lembrança nossa")}" loading="lazy" />
            <figcaption>${escapeHtml(f.legenda || "")}</figcaption>
          </figure>`
        )
        .join("");
    }
  }

  /* =========================================================
     11. MEU DIÁRIO & GRATIDÃO (100% PRIVADO NO CELULAR DELA)
     ========================================================= */
  const DIARY_KEY = "aguas_diario_privado_v1";
  let currentDiaryTag = "Gratidão 🌻";

  function loadDiary() {
    try {
      return JSON.parse(localStorage.getItem(DIARY_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveDiary(entries) {
    localStorage.setItem(DIARY_KEY, JSON.stringify(entries));
  }

  function renderDiary() {
    const entries = loadDiary();
    $("#diaryCount").textContent = `${entries.length} ${entries.length === 1 ? "registro" : "registros"}`;
    const list = $("#diaryList");

    if (entries.length === 0) {
      list.innerHTML = `<p class="mini-text">Nenhum registro ainda. Escreva no seu tempo — este cantinho é só seu 💛</p>`;
      return;
    }

    list.innerHTML = "";
    entries.forEach((entry) => {
      const div = document.createElement("div");
      div.className = "diary-entry";
      div.innerHTML = `
        <div class="diary-entry-head">
          <span><strong>${escapeHtml(entry.tag)}</strong> • ${escapeHtml(entry.date)}</span>
          <button class="text-btn" data-del-diary="${entry.id}" aria-label="Apagar registro">Apagar</button>
        </div>
        <p>${escapeHtml(entry.text)}</p>
      `;
      div.querySelector("[data-del-diary]").addEventListener("click", () => {
        const updated = loadDiary().filter((e) => e.id !== entry.id);
        saveDiary(updated);
        renderDiary();
      });
      list.appendChild(div);
    });
  }

  $$("[data-dtag]").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$("[data-dtag]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentDiaryTag = btn.dataset.dtag;
    });
  });

  $("#btnSaveDiary").addEventListener("click", () => {
    const input = $("#diaryInput");
    const text = input.value.trim();
    if (!text) return;

    const entries = loadDiary();
    const now = new Date();
    const formattedDate = now.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });

    entries.unshift({
      id: Date.now(),
      tag: currentDiaryTag,
      date: formattedDate,
      text,
    });

    saveDiary(entries);
    input.value = "";
    renderDiary();
  });

  /* =========================================================
     12. INICIALIZAÇÃO & SERVICE WORKER (PWA OFFLINE)
     ========================================================= */
  setupHome();
  initColorGame();
  setupWordTab();
  setupNosTab();
  renderDiary();
  resizeLightCanvas();
  requestAnimationFrame(animateLightCanvas);
  window.addEventListener("resize", resizeLightCanvas);

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
