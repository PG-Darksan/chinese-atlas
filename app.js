/* ==========================================================================
   華語・中華アトラス（Chinese Learning & Culture Atlas）— Main Application
   Pure Vanilla JS · Zero Dependencies · Web Speech API + Web Audio Tone Synth
   ========================================================================== */

(function () {
  "use strict";

  const LANG = window.CHINESE_LANG_DATA;
  const CULTURE = window.CHINESE_CULTURE_DATA;
  if (!LANG || !CULTURE) return;

  const SVG_NS = "http://www.w3.org/2000/svg";
  const STORE_LEARNED = "chinese_atlas_learned_phrases_v1";
  const STORE_CITIES = "chinese_atlas_visited_cities_v1";
  const STORE_QUIZ_BEST = "chinese_atlas_best_quiz_v1";

  const state = {
    toneSetId: "ma",
    activeTone: 1,
    pinyinCat: "all",
    phraseCat: "all",
    phraseQuery: "",
    showToneColor: true,
    showKana: true,
    onlyUnlearned: false,
    learnedPhrases: loadSet(STORE_LEARNED, []),
    hanziTab: "false-friends",
    ffQuery: "",
    hanziConvQuery: "",
    hskLevel: "all",
    hskIndex: 0,
    hskFlipped: false,
    cultureTab: "festivals",
    cityRegion: "all",
    activeCityId: "beijing",
    visitedCities: loadSet(STORE_CITIES, ["beijing"]),
    quizTrack: "all",
    quizItems: [],
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    bestQuiz: loadJson(STORE_QUIZ_BEST, null),
    zhVoice: null,
    audioCtx: null
  };

  /* ------------------------------------------------------------------------
     Storage & Utility Helpers
     ------------------------------------------------------------------------ */
  function loadJson(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignore private mode / quota errors
    }
  }

  function loadSet(key, defaultArr) {
    const arr = loadJson(key, defaultArr);
    return new Set(Array.isArray(arr) ? arr : defaultArr);
  }

  function saveSet(key, setObj) {
    saveJson(key, Array.from(setObj));
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.classList.remove("is-visible"), 2600);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function renderToneColoredZh(zh, tones) {
    const chars = Array.from(zh);
    if (!Array.isArray(tones) || tones.length !== chars.length) {
      return escHtml(zh);
    }
    return chars
      .map((ch, idx) => {
        const t = tones[idx];
        if (t >= 1 && t <= 5) {
          return `<span class="t${t}">${escHtml(ch)}</span>`;
        }
        return escHtml(ch);
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     Dual Audio Engine: Web Speech API (zh-CN) + Web Audio Tone Pitch Synth
     ------------------------------------------------------------------------ */
  function detectChineseVoice() {
    const statusEl = document.getElementById("voice-engine-status");
    if (!("speechSynthesis" in window)) {
      if (statusEl) statusEl.textContent = "ピッチ音ガイド対応（音声読上げ非対応ブラウザ）";
      return;
    }
    const voices = window.speechSynthesis.getVoices() || [];
    const exact = voices.find((v) => /^zh[-_]?CN$/i.test(v.lang));
    const fallbackZh = voices.find((v) => /^zh/i.test(v.lang));
    state.zhVoice = exact || fallbackZh || null;
    if (statusEl) {
      statusEl.textContent = state.zhVoice
        ? `中国語音声対応（${state.zhVoice.name}）`
        : "中国語音声（OS標準）＋ピッチ音ガイド対応";
    }
  }

  function speakZh(text, rate = 0.96, triggerBtn = null) {
    if (!text) return;
    if (!("speechSynthesis" in window)) {
      showToast("お使いのブラウザは音声読み上げに非対応です（四声ピッチ音は利用可能です）。");
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "zh-CN";
      utter.rate = rate;
      utter.pitch = 1.0;
      if (state.zhVoice) utter.voice = state.zhVoice;

      document.querySelectorAll(".btn-audio.is-speaking").forEach((b) => b.classList.remove("is-speaking"));
      if (triggerBtn) triggerBtn.classList.add("is-speaking");

      utter.onend = () => {
        if (triggerBtn) triggerBtn.classList.remove("is-speaking");
      };
      utter.onerror = () => {
        if (triggerBtn) triggerBtn.classList.remove("is-speaking");
      };

      window.speechSynthesis.speak(utter);
    } catch (_) {
      showToast("音声の再生に失敗しました。ブラウザの音声設定をご確認ください。");
    }
  }

  function playTonePitch(toneNum) {
    const profile = LANG.toneProfiles[toneNum];
    if (!profile) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      if (!state.audioCtx) state.audioCtx = new AudioCtx();
      if (state.audioCtx.state === "suspended") state.audioCtx.resume();

      const ctx = state.audioCtx;
      const now = ctx.currentTime + 0.02;
      const duration = toneNum === 5 ? 0.22 : toneNum === 3 ? 0.62 : 0.48;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";

      const pts = profile.freqPoints;
      osc.frequency.setValueAtTime(pts[0][1], now);
      for (let i = 1; i < pts.length; i += 1) {
        osc.frequency.linearRampToValueAtTime(pts[i][1], now + duration * pts[i][0]);
      }

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.04);
      gain.gain.setValueAtTime(0.16, now + duration - 0.07);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {
      // Ignore Web Audio restriction errors
    }
  }

  function updateProgressRibbon() {
    const pEl = document.getElementById("progress-phrases");
    const cEl = document.getElementById("progress-cities");
    const qEl = document.getElementById("progress-quiz");
    const qBestEl = document.getElementById("quiz-best-score");

    if (pEl) pEl.textContent = `${state.learnedPhrases.size} / ${LANG.phrases.length}`;
    if (cEl) cEl.textContent = `${state.visitedCities.size} / ${CULTURE.cities.length}`;

    if (state.bestQuiz) {
      const text = `${state.bestQuiz.score} / ${state.bestQuiz.total} (${state.bestQuiz.pct}%)`;
      if (qEl) qEl.textContent = text;
      if (qBestEl) qBestEl.textContent = `最高記録：${text}`;
    }
  }

  /* ------------------------------------------------------------------------
     SECTION 1: TONE & PINYIN SOUND LAB
     ------------------------------------------------------------------------ */
  function getCurrentToneSet() {
    return LANG.toneSets.find((s) => s.id === state.toneSetId) || LANG.toneSets[0];
  }

  function renderToneLab() {
    const switcher = document.getElementById("tone-pair-switcher");
    const svgPathsGroup = document.getElementById("tone-svg-paths");
    const cardsGrid = document.getElementById("tone-cards-grid");
    const detailBox = document.getElementById("tone-detail-box");
    if (!switcher || !svgPathsGroup || !cardsGrid || !detailBox) return;

    // Switcher pills
    switcher.innerHTML = LANG.toneSets
      .map(
        (set) => `
        <button type="button" class="pill-btn ${set.id === state.toneSetId ? "is-active" : ""}" data-tone-set="${set.id}">
          ${escHtml(set.label)}
        </button>`
      )
      .join("");

    const currentSet = getCurrentToneSet();
    if (!currentSet.items.some((it) => it.tone === state.activeTone)) {
      state.activeTone = currentSet.items[0].tone;
    }

    // SVG Paths
    svgPathsGroup.innerHTML = "";
    currentSet.items.forEach((item) => {
      const prof = LANG.toneProfiles[item.tone];
      if (!prof) return;
      const path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("d", prof.svgPath);
      path.setAttribute("stroke", prof.colorVar);
      path.setAttribute("class", `tone-path ${item.tone === state.activeTone ? "is-active" : ""}`);
      path.setAttribute("data-tone-num", String(item.tone));
      path.setAttribute("tabindex", "0");
      path.setAttribute("role", "button");
      path.setAttribute("aria-label", `${prof.name} ${item.hanzi} (${item.pinyin})`);
      path.addEventListener("click", () => selectTone(item.tone, true));
      path.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectTone(item.tone, true);
        }
      });
      svgPathsGroup.appendChild(path);
    });

    // Tone Cards
    cardsGrid.innerHTML = currentSet.items
      .map((item) => {
        const prof = LANG.toneProfiles[item.tone];
        const active = item.tone === state.activeTone;
        return `
          <button type="button" class="tone-btn-card ${active ? "is-active" : ""}" data-tone-select="${item.tone}">
            <span class="tone-badge tone-${item.tone}-color">
              <span class="tone-dot tone-dot-${item.tone}"></span>
              ${escHtml(prof.name)}
            </span>
            <span class="tone-char tone-${item.tone}-color">${escHtml(item.hanzi)}</span>
            <span class="tone-pinyin">${escHtml(item.pinyin)}</span>
            <span class="tone-meaning">${escHtml(item.meaning)}</span>
          </button>`;
      })
      .join("");

    // Active Tone Detail Box
    const activeItem = currentSet.items.find((it) => it.tone === state.activeTone) || currentSet.items[0];
    const activeProf = LANG.toneProfiles[activeItem.tone];
    detailBox.style.borderLeftColor = activeProf.colorVar;
    detailBox.innerHTML = `
      <h4>${escHtml(activeProf.name)} — ${escHtml(activeProf.chao)} ／ 例：${escHtml(activeItem.hanzi)} (${escHtml(activeItem.pinyin)})</h4>
      <p>${escHtml(activeProf.tip)}</p>
      <p><strong>実用単語例：</strong>${escHtml(activeItem.example)}</p>
      <div class="tone-action-row">
        <button type="button" class="btn btn-primary btn-sm" id="tone-play-speech">🔊 発音を聴く（${escHtml(activeItem.hanzi)}）</button>
        <button type="button" class="btn btn-secondary btn-sm" id="tone-play-pitch">🎵 ピッチ曲線音のみ</button>
      </div>
    `;

    const speechBtn = document.getElementById("tone-play-speech");
    const pitchBtn = document.getElementById("tone-play-pitch");
    if (speechBtn) {
      speechBtn.addEventListener("click", () => speakZh(activeItem.hanzi, 0.86, speechBtn));
    }
    if (pitchBtn) {
      pitchBtn.addEventListener("click", () => playTonePitch(activeItem.tone));
    }
  }

  function selectTone(toneNum, playAudio) {
    state.activeTone = toneNum;
    renderToneLab();
    if (playAudio) {
      const currentSet = getCurrentToneSet();
      const item = currentSet.items.find((it) => it.tone === toneNum);
      playTonePitch(toneNum);
      if (item) {
        window.setTimeout(() => speakZh(item.hanzi, 0.85), 420);
      }
    }
  }

  function renderPinyinTraps() {
    const grid = document.getElementById("pinyin-grid");
    if (!grid) return;
    const filtered =
      state.pinyinCat === "all"
        ? LANG.pinyinTraps
        : LANG.pinyinTraps.filter((item) => item.category === state.pinyinCat);

    grid.innerHTML = filtered
      .map(
        (item) => `
        <article class="pinyin-card">
          <div class="pinyin-card-top">
            <span class="pinyin-symbol">${escHtml(item.symbol)}</span>
            <span class="pinyin-cat-tag">${escHtml(item.categoryLabel)}</span>
          </div>
          <div class="pinyin-kana">${escHtml(item.kana)}</div>
          <p class="pinyin-tip">${escHtml(item.tip)}</p>
          <div class="pinyin-example">
            <div class="pinyin-ex-word">
              <strong>${escHtml(item.exampleZh)}</strong>
              <div style="font-size:0.78rem; color:var(--ink-muted);">${escHtml(item.examplePy)}（${escHtml(item.exampleJa)}）</div>
            </div>
            <button type="button" class="btn-audio" data-speak="${escHtml(item.exampleZh.replace(/\s*\/\s*/g, "，"))}">🔊 聴く</button>
          </div>
        </article>`
      )
      .join("");
  }

  function renderSandhiRules() {
    const grid = document.getElementById("sandhi-grid");
    if (!grid) return;
    grid.innerHTML = LANG.sandhiRules
      .map(
        (rule) => `
        <article class="sandhi-card">
          <h4>${escHtml(rule.title)}</h4>
          <span class="sandhi-formula">${escHtml(rule.formula)}</span>
          <p>${escHtml(rule.desc)}</p>
          <div class="sandhi-examples">
            ${rule.examples.map((ex) => `<span>• ${escHtml(ex)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     SECTION 2: PRACTICAL PHRASES & GRAMMAR LAB
     ------------------------------------------------------------------------ */
  function renderPhraseFilterBar() {
    const bar = document.getElementById("phrase-filter-bar");
    if (!bar) return;
    bar.innerHTML = LANG.phraseCategories
      .map((cat) => {
        const count =
          cat.id === "all"
            ? LANG.phrases.length
            : LANG.phrases.filter((p) => p.cat === cat.id).length;
        return `
          <button type="button" class="pill-btn ${cat.id === state.phraseCat ? "is-active" : ""}" data-phrase-cat="${cat.id}">
            ${escHtml(cat.label)} (${count})
          </button>`;
      })
      .join("");
  }

  function renderPhrases() {
    const grid = document.getElementById("phrase-grid");
    if (!grid) return;

    grid.classList.toggle("tone-colored", state.showToneColor);
    grid.classList.toggle("hide-kana", !state.showKana);

    const q = state.phraseQuery.trim().toLowerCase();
    const list = LANG.phrases.filter((p) => {
      if (state.phraseCat !== "all" && p.cat !== state.phraseCat) return false;
      if (state.onlyUnlearned && state.learnedPhrases.has(p.id)) return false;
      if (!q) return true;
      return (
        p.zh.toLowerCase().includes(q) ||
        p.pinyin.toLowerCase().includes(q) ||
        p.kana.toLowerCase().includes(q) ||
        p.ja.toLowerCase().includes(q) ||
        p.note.toLowerCase().includes(q)
      );
    });

    if (list.length === 0) {
      grid.innerHTML = `<div class="panel-card" style="grid-column:1/-1; text-align:center;">該当するフレーズがありません。検索条件またはフィルターを変更してください。</div>`;
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const learned = state.learnedPhrases.has(p.id);
        return `
          <article class="phrase-card ${learned ? "is-learned" : ""}">
            <div class="phrase-head">
              <span class="phrase-cat">${escHtml(p.catLabel)}</span>
              <button type="button" class="phrase-check-btn ${learned ? "is-learned" : ""}" data-toggle-learned="${p.id}">
                ${learned ? "✓ 覚えた" : "☆ 覚えたにする"}
              </button>
            </div>
            <div class="phrase-zh">${renderToneColoredZh(p.zh, p.tones)}</div>
            <div class="phrase-pinyin">${escHtml(p.pinyin)}</div>
            <div class="phrase-kana">目安：${escHtml(p.kana)}</div>
            <div class="phrase-ja">${escHtml(p.ja)}</div>
            <p class="phrase-note">${escHtml(p.note)}</p>
            <div class="phrase-actions">
              <button type="button" class="btn-audio" data-speak="${escHtml(p.zh)}">🔊 標準再生</button>
              <button type="button" class="btn-audio btn-audio-slow" data-speak="${escHtml(p.zh)}" data-rate="0.68">🐢 ゆっくり</button>
            </div>
          </article>`;
      })
      .join("");
  }

  function renderGrammarAndBuilder() {
    const grid = document.getElementById("grammar-grid");
    if (grid) {
      grid.innerHTML = LANG.grammarPoints
        .map(
          (g) => `
          <article class="grammar-card">
            <span class="grammar-num">${escHtml(g.num)}</span>
            <h4>${escHtml(g.title)}</h4>
            <div class="grammar-formula">${escHtml(g.formula)}</div>
            <p>${escHtml(g.desc)}</p>
            <div class="grammar-example">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <strong>${escHtml(g.exZh)}</strong>
                <button type="button" class="btn-audio" data-speak="${escHtml(g.exZh.replace(/／/g, "，"))}">🔊 聴く</button>
              </div>
              <div style="font-family:var(--font-mono); font-size:0.8rem; color:var(--vermilion-dark); margin-top:3px;">${escHtml(g.exPy)}</div>
              <div style="font-size:0.83rem; color:var(--ink-secondary); margin-top:2px;">${escHtml(g.exJa)}</div>
            </div>
          </article>`
        )
        .join("");
    }

    const sb = LANG.sentenceBuilder;
    const subSel = document.getElementById("builder-subject");
    const timeSel = document.getElementById("builder-time");
    const placeSel = document.getElementById("builder-place");
    const actSel = document.getElementById("builder-action");
    if (!subSel || !timeSel || !placeSel || !actSel) return;

    function fillSelect(sel, items) {
      sel.innerHTML = items
        .map((it, i) => `<option value="${i}">${escHtml(it.zh)}（${escHtml(it.ja)}）</option>`)
        .join("");
    }
    fillSelect(subSel, sb.subjects);
    fillSelect(timeSel, sb.times);
    fillSelect(placeSel, sb.places);
    fillSelect(actSel, sb.actions);

    function updateBuiltSentence() {
      const s = sb.subjects[Number(subSel.value)] || sb.subjects[0];
      const t = sb.times[Number(timeSel.value)] || sb.times[0];
      const p = sb.places[Number(placeSel.value)] || sb.places[0];
      const a = sb.actions[Number(actSel.value)] || sb.actions[0];

      const fullZh = `${s.zh}${t.zh}${p.zh}${a.zh}。`;
      const fullPy = `${s.py} ${t.py} ${p.py} ${a.py}.`;
      const fullJa = `${s.ja}${t.ja}、${p.ja}${a.ja}。`;
      const gloss = `語順直訳：[${s.zh}＝${s.ja}] ＋ [${t.zh}＝${t.ja}] ＋ [${p.zh}＝${p.ja}] ＋ [${a.zh}＝${a.gloss}]`;

      document.getElementById("builder-zh").textContent = fullZh;
      document.getElementById("builder-py").textContent = fullPy;
      document.getElementById("builder-ja").textContent = fullJa;
      document.getElementById("builder-gloss").textContent = gloss;
    }

    [subSel, timeSel, placeSel, actSel].forEach((sel) => sel.addEventListener("change", updateBuiltSentence));

    const playBtn = document.getElementById("builder-play-btn");
    const slowBtn = document.getElementById("builder-slow-btn");
    const randBtn = document.getElementById("builder-random-btn");

    if (playBtn) {
      playBtn.addEventListener("click", () => speakZh(document.getElementById("builder-zh").textContent, 0.95, playBtn));
    }
    if (slowBtn) {
      slowBtn.addEventListener("click", () => speakZh(document.getElementById("builder-zh").textContent, 0.68, slowBtn));
    }
    if (randBtn) {
      randBtn.addEventListener("click", () => {
        subSel.value = String(Math.floor(Math.random() * sb.subjects.length));
        timeSel.value = String(Math.floor(Math.random() * sb.times.length));
        placeSel.value = String(Math.floor(Math.random() * sb.places.length));
        actSel.value = String(Math.floor(Math.random() * sb.actions.length));
        updateBuiltSentence();
      });
    }

    updateBuiltSentence();
  }

  /* ------------------------------------------------------------------------
     SECTION 3: FALSE FRIENDS, SIMPLIFIED HANZI & HSK FLASHCARDS
     ------------------------------------------------------------------------ */
  function renderFalseFriends() {
    const grid = document.getElementById("ff-grid");
    if (!grid) return;
    const q = state.ffQuery.trim().toLowerCase();
    const list = LANG.falseFriends.filter((item) => {
      if (!q) return true;
      return (
        item.zh.toLowerCase().includes(q) ||
        item.jpKanji.toLowerCase().includes(q) ||
        item.pinyin.toLowerCase().includes(q) ||
        item.jpMeaning.toLowerCase().includes(q) ||
        item.zhMeaning.toLowerCase().includes(q) ||
        item.fix.toLowerCase().includes(q)
      );
    });

    if (list.length === 0) {
      grid.innerHTML = `<div class="panel-card" style="grid-column:1/-1; text-align:center;">該当する同形異義語が見つかりませんでした。</div>`;
      return;
    }

    grid.innerHTML = list
      .map(
        (item) => `
        <article class="ff-card">
          <div class="ff-top">
            <div>
              <div class="ff-word">${escHtml(item.zh)}</div>
              <div class="ff-pinyin">${escHtml(item.pinyin)}（日本漢字：${escHtml(item.jpKanji)}）</div>
            </div>
            <span class="ff-danger">${escHtml(item.danger)}</span>
          </div>
          <div class="ff-compare">
            <div class="ff-col">
              <span class="ff-col-label">日本語のイメージ</span>
              <strong>${escHtml(item.jpMeaning)}</strong>
            </div>
            <div class="ff-col ff-col-zh">
              <span class="ff-col-label">中国語での本当の意味</span>
              <strong>${escHtml(item.zhMeaning)}</strong>
            </div>
          </div>
          <p class="ff-fix">${escHtml(item.fix)}</p>
          <div>
            <button type="button" class="btn-audio" data-speak="${escHtml(item.zh)}">🔊 発音を確認</button>
          </div>
        </article>`
      )
      .join("");
  }

  function renderSimplificationLab() {
    const radGrid = document.getElementById("radical-grid");
    if (radGrid) {
      radGrid.innerHTML = LANG.simplificationRules
        .map(
          (r) => `
          <div class="radical-card">
            <div class="radical-pair">${escHtml(r.pair)}</div>
            <div class="radical-name">${escHtml(r.name)}</div>
            <div class="radical-ex">${escHtml(r.examples)}</div>
          </div>`
        )
        .join("");
    }
    renderHanziConvTable();
  }

  function renderHanziConvTable() {
    const tbody = document.getElementById("hanzi-conv-tbody");
    if (!tbody) return;
    const q = state.hanziConvQuery.trim().toLowerCase();
    const list = LANG.hanziConversions.filter((row) => {
      if (!q) return true;
      return (
        row.jp.toLowerCase().includes(q) ||
        row.zh.toLowerCase().includes(q) ||
        row.py.toLowerCase().includes(q) ||
        row.rule.toLowerCase().includes(q)
      );
    });

    tbody.innerHTML = list
      .map(
        (row) => `
        <tr>
          <td><strong>${escHtml(row.jp)}</strong></td>
          <td style="font-family:var(--font-serif); font-size:1.15rem; font-weight:700; color:var(--vermilion-dark);">${escHtml(row.zh)}</td>
          <td style="font-family:var(--font-mono); font-size:0.84rem;">${escHtml(row.py)}</td>
          <td style="font-size:0.84rem; color:var(--ink-secondary);">${escHtml(row.rule)}</td>
          <td><button type="button" class="btn-audio" data-speak="${escHtml(row.zh.split("/")[0].trim())}">🔊</button></td>
        </tr>`
      )
      .join("");
  }

  function getFilteredHskList() {
    if (state.hskLevel === "all") return LANG.hskVocab;
    const lv = Number(state.hskLevel);
    return LANG.hskVocab.filter((v) => v.level === lv);
  }

  function renderHskFlashcard() {
    const list = getFilteredHskList();
    if (list.length === 0) return;
    if (state.hskIndex >= list.length) state.hskIndex = 0;
    if (state.hskIndex < 0) state.hskIndex = list.length - 1;

    const item = list[state.hskIndex];
    const card = document.getElementById("flashcard");
    const front = document.getElementById("fc-front");
    const back = document.getElementById("fc-back");
    const miniList = document.getElementById("hsk-mini-list");
    if (!card || !front || !back || !miniList) return;

    card.classList.toggle("is-flipped", state.hskFlipped);

    front.innerHTML = `
      <span class="fc-level-pill">HSK ${item.level}級 · ${escHtml(item.pos)}</span>
      <span class="fc-counter">${state.hskIndex + 1} / ${list.length}</span>
      <div class="fc-hanzi">${escHtml(item.zh)}</div>
      <div class="fc-hint">カードをクリックしてピンイン・意味を確認</div>
    `;

    back.innerHTML = `
      <span class="fc-level-pill">HSK ${item.level}級 · ${escHtml(item.pos)}</span>
      <span class="fc-counter">${state.hskIndex + 1} / ${list.length}</span>
      <div class="fc-pinyin">${escHtml(item.py)}</div>
      <div class="fc-meaning">${escHtml(item.ja)}</div>
      <div class="fc-example">${escHtml(item.ex)}</div>
    `;

    miniList.innerHTML = list
      .map(
        (v, idx) => `
        <button type="button" class="hsk-mini-item ${idx === state.hskIndex ? "is-active" : ""}" data-hsk-idx="${idx}">
          <span>
            <span class="hsk-mini-zh">${escHtml(v.zh)}</span>
            <span style="font-family:var(--font-mono); font-size:0.78rem; color:var(--vermilion-dark); margin-left:6px;">${escHtml(v.py)}</span>
          </span>
          <span class="hsk-mini-meta">${escHtml(v.ja)}（HSK${v.level}）</span>
        </button>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     SECTION 4: CHINESE CULTURE ENCYCLOPEDIA
     ------------------------------------------------------------------------ */
  function renderCultureTabs() {
    const bar = document.getElementById("culture-tab-bar");
    if (!bar) return;
    bar.innerHTML = CULTURE.cultureTabs
      .map(
        (t) => `
        <button type="button" class="pill-btn ${t.id === state.cultureTab ? "is-active-vermilion" : ""}" role="tab" aria-selected="${t.id === state.cultureTab}" data-culture-tab="${t.id}">
          ${escHtml(t.label)}
        </button>`
      )
      .join("");
  }

  function renderCultureContent() {
    const container = document.getElementById("culture-content");
    if (!container) return;

    if (state.cultureTab === "festivals") {
      container.innerHTML = `
        <div class="culture-card-grid">
          ${CULTURE.festivals
            .map(
              (f) => `
              <article class="culture-card">
                <div class="culture-card-head">
                  <div>
                    <h3 class="culture-card-title">${escHtml(f.title)}</h3>
                    <span class="culture-zh-sub">${escHtml(f.zh)} (${escHtml(f.py)})</span>
                  </div>
                  <button type="button" class="btn-audio" data-speak="${escHtml(f.zh)}">🔊</button>
                </div>
                <span class="culture-tag" style="align-self:flex-start;">${escHtml(f.timing)}</span>
                <p>${escHtml(f.desc)}</p>
                <div class="culture-jp-compare"><strong>日本との比較：</strong>${escHtml(f.jpCompare)}</div>
              </article>`
            )
            .join("")}
        </div>`;
      return;
    }

    if (state.cultureTab === "cuisine_tea") {
      container.innerHTML = `
        <h3 class="cuisine-section-title">中華料理の骨格「中国八大菜系（はちだいさいけい）」</h3>
        <div class="culture-card-grid">
          ${CULTURE.eightCuisines
            .map(
              (c) => `
              <article class="culture-card">
                <div class="culture-card-head">
                  <div>
                    <h4 class="culture-card-title">${escHtml(c.name)}</h4>
                    <span class="culture-zh-sub">${escHtml(c.zh)} (${escHtml(c.py)})</span>
                  </div>
                  <button type="button" class="btn-audio" data-speak="${escHtml(c.zh)}">🔊</button>
                </div>
                <span class="culture-tag" style="align-self:flex-start;">${escHtml(c.flavor)}</span>
                <p>${escHtml(c.note)}</p>
                <div class="culture-jp-compare"><strong>代表料理：</strong>${escHtml(c.dishes)}</div>
              </article>`
            )
            .join("")}
        </div>

        <h3 class="cuisine-section-title">発酵度で味わう「中国六大茶類」</h3>
        <div class="culture-card-grid">
          ${CULTURE.sixTeas
            .map(
              (tea) => `
              <article class="culture-card">
                <div class="culture-card-head">
                  <div>
                    <h4 class="culture-card-title">${escHtml(tea.name)}</h4>
                    <span class="culture-zh-sub">${escHtml(tea.zh)} (${escHtml(tea.py)})</span>
                  </div>
                  <button type="button" class="btn-audio" data-speak="${escHtml(tea.zh)}">🔊</button>
                </div>
                <p>${escHtml(tea.desc)}</p>
                <div class="culture-jp-compare"><strong>銘茶の例：</strong>${escHtml(tea.rep)}</div>
              </article>`
            )
            .join("")}
        </div>`;
      return;
    }

    if (state.cultureTab === "history") {
      container.innerHTML = `
        <div class="timeline-list">
          ${CULTURE.dynasties
            .map(
              (d) => `
              <article class="timeline-item">
                <div class="timeline-era">
                  <div class="timeline-dynasty">${escHtml(d.dynasty)}</div>
                  <div class="timeline-years">${escHtml(d.years)}</div>
                </div>
                <div class="timeline-body">
                  <h4>${escHtml(d.title)}</h4>
                  <p>${escHtml(d.desc)}</p>
                  <span class="timeline-japan-link">日本との接点：${escHtml(d.japanLink)}</span>
                </div>
              </article>`
            )
            .join("")}
        </div>`;
      return;
    }

    const listMap = {
      arts_thought: CULTURE.artsThought,
      modern_life: CULTURE.modernLife,
      etiquette: CULTURE.etiquette
    };
    const items = listMap[state.cultureTab] || [];
    container.innerHTML = `
      <div class="culture-card-grid">
        ${items
          .map(
            (item) => `
            <article class="culture-card">
              <div class="culture-card-head">
                <div>
                  <h3 class="culture-card-title">${escHtml(item.title)}</h3>
                  <span class="culture-zh-sub">${escHtml(item.zh)} (${escHtml(item.py)})</span>
                </div>
                <span class="culture-tag">${escHtml(item.tag)}</span>
              </div>
              <p style="white-space:pre-line;">${escHtml(item.desc)}</p>
              <div class="culture-jp-compare"><strong>日本人目線のポイント：</strong>${escHtml(item.jpCompare)}</div>
            </article>`
          )
          .join("")}
      </div>`;
  }

  /* ------------------------------------------------------------------------
     SECTION 5: MAJOR 12 CITIES INTERACTIVE MAP & ATLAS
     ------------------------------------------------------------------------ */
  function initChinaMapBase() {
    const shapes = document.getElementById("china-map-shapes");
    if (!shapes) return;
    shapes.innerHTML = "";

    const mainland = document.createElementNS(SVG_NS, "path");
    mainland.setAttribute("d", CULTURE.mapPaths.mainland);
    mainland.setAttribute("class", "map-land");
    shapes.appendChild(mainland);

    const hainan = document.createElementNS(SVG_NS, "path");
    hainan.setAttribute("d", CULTURE.mapPaths.hainan);
    hainan.setAttribute("class", "map-land");
    shapes.appendChild(hainan);

    const yellow = document.createElementNS(SVG_NS, "path");
    yellow.setAttribute("d", CULTURE.mapPaths.yellow);
    yellow.setAttribute("class", "map-river");
    shapes.appendChild(yellow);

    const yangtze = document.createElementNS(SVG_NS, "path");
    yangtze.setAttribute("d", CULTURE.mapPaths.yangtze);
    yangtze.setAttribute("class", "map-river");
    shapes.appendChild(yangtze);
  }

  function renderCityRegionBar() {
    const bar = document.getElementById("city-region-bar");
    if (!bar) return;
    bar.innerHTML = CULTURE.cityRegions
      .map(
        (r) => `
        <button type="button" class="pill-btn ${r.id === state.cityRegion ? "is-active" : ""}" data-city-region="${r.id}">
          ${escHtml(r.label)}
        </button>`
      )
      .join("");
  }

  function renderChinaMapPins() {
    const pinsGroup = document.getElementById("china-map-pins");
    if (!pinsGroup) return;
    pinsGroup.innerHTML = "";

    CULTURE.cities.forEach((city) => {
      const isActive = city.id === state.activeCityId;
      const isDimmed = state.cityRegion !== "all" && city.region !== state.cityRegion;

      const g = document.createElementNS(SVG_NS, "g");
      g.setAttribute("class", `city-pin ${isActive ? "is-active" : ""} ${isDimmed ? "is-dimmed" : ""}`);
      g.setAttribute("transform", `translate(${city.x}, ${city.y})`);
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", `${city.name}（${city.py}）の詳細を見る`);

      const hit = document.createElementNS(SVG_NS, "circle");
      hit.setAttribute("r", "15");
      hit.setAttribute("fill", "transparent");

      const ring = document.createElementNS(SVG_NS, "circle");
      ring.setAttribute("r", isActive ? "12" : "9");
      ring.setAttribute("class", "city-pin-ring");

      const dot = document.createElementNS(SVG_NS, "circle");
      dot.setAttribute("r", isActive ? "7" : "5.5");
      dot.setAttribute("class", "city-pin-dot");

      const label = document.createElementNS(SVG_NS, "text");
      label.setAttribute("x", String(city.labelDx));
      label.setAttribute("y", String(city.labelDy));
      label.setAttribute("text-anchor", city.labelAnchor);
      label.setAttribute("class", "city-pin-label");
      label.textContent = city.name;

      g.appendChild(hit);
      g.appendChild(ring);
      g.appendChild(dot);
      g.appendChild(label);

      g.addEventListener("click", () => selectCity(city.id));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectCity(city.id);
        }
      });

      pinsGroup.appendChild(g);
    });
  }

  function renderCityDetail() {
    const panel = document.getElementById("city-detail-panel");
    if (!panel) return;
    const city = CULTURE.cities.find((c) => c.id === state.activeCityId) || CULTURE.cities[0];

    panel.innerHTML = `
      <div class="city-detail-head">
        <div>
          <span class="city-region-tag">${escHtml(city.regionLabel)}</span>
          <h3 class="city-detail-name">${escHtml(city.name)} <span style="font-size:1.1rem; color:var(--ink-muted);">（${escHtml(city.zh)}）</span></h3>
          <div class="city-detail-pinyin">${escHtml(city.py)} ／ ${escHtml(city.kana)}</div>
        </div>
        <button type="button" class="btn-audio" data-speak="${escHtml(city.zh)}">🔊 地名を聴く</button>
      </div>

      <p style="margin:0 0 14px; font-weight:700; color:var(--vermilion-dark); font-family:var(--font-serif); font-size:1rem;">
        「${escHtml(city.tagline)}」
      </p>

      <div class="city-meta-grid">
        <div class="city-meta-box">
          <span class="city-meta-label">都市人口目安</span>
          <span class="city-meta-val">${escHtml(city.population)}</span>
        </div>
        <div class="city-meta-box">
          <span class="city-meta-label">ベストシーズン</span>
          <span class="city-meta-val">${escHtml(city.bestSeason)}</span>
        </div>
        <div class="city-meta-box">
          <span class="city-meta-label">日本からのアクセス</span>
          <span class="city-meta-val">${escHtml(city.flightFromJp)}</span>
        </div>
        <div class="city-meta-box">
          <span class="city-meta-label">言葉・方言の特色</span>
          <span class="city-meta-val" style="font-weight:500; font-size:0.82rem;">${escHtml(city.languageNote)}</span>
        </div>
      </div>

      <p class="city-summary">${escHtml(city.summary)}</p>

      <div class="city-sub-block">
        <h4>必見のランドマーク・名所</h4>
        <div class="city-chips">
          ${city.landmarks.map((lm) => `<span class="city-chip">${escHtml(lm)}</span>`).join("")}
        </div>
      </div>

      <div class="city-sub-block">
        <h4>必食ご当地グルメ（音声付き）</h4>
        <div class="food-list">
          ${city.foods
            .map(
              (f) => `
              <div class="food-row">
                <div>
                  <strong>${escHtml(f.name)}</strong>
                  <span style="margin-left:6px; font-family:var(--font-serif); color:var(--vermilion-dark);">${escHtml(f.zh)}</span>
                  <span style="margin-left:4px; font-family:var(--font-mono); font-size:0.78rem; color:var(--ink-muted);">${escHtml(f.py)}</span>
                </div>
                <button type="button" class="btn-audio" data-speak="${escHtml(f.zh)}">🔊</button>
              </div>`
            )
            .join("")}
        </div>
      </div>

      <div class="city-tip-box">
        <strong>旅と学習のワンポイント：</strong>${escHtml(city.tip)}
      </div>
    `;
  }

  function renderCityStrip() {
    const strip = document.getElementById("city-strip-grid");
    if (!strip) return;
    const list =
      state.cityRegion === "all"
        ? CULTURE.cities
        : CULTURE.cities.filter((c) => c.region === state.cityRegion);

    strip.innerHTML = list
      .map(
        (c) => `
        <button type="button" class="city-mini-card ${c.id === state.activeCityId ? "is-active" : ""}" data-city-select="${c.id}">
          <div class="city-mini-top">
            <span class="city-mini-name">${escHtml(c.name)} <small style="font-family:var(--font-mono); font-size:0.75rem; color:var(--vermilion-dark);">${escHtml(c.py)}</small></span>
            <span class="city-mini-region">${escHtml(c.regionLabel)}</span>
          </div>
          <span class="city-mini-tag">${escHtml(c.tagline)}</span>
        </button>`
      )
      .join("");
  }

  function selectCity(cityId) {
    state.activeCityId = cityId;
    if (!state.visitedCities.has(cityId)) {
      state.visitedCities.add(cityId);
      saveSet(STORE_CITIES, state.visitedCities);
      updateProgressRibbon();
    }
    renderChinaMapPins();
    renderCityDetail();
    renderCityStrip();
  }

  /* ------------------------------------------------------------------------
     SECTION 6: INTERACTIVE QUIZ ENGINE
     ------------------------------------------------------------------------ */
  function startQuiz(track) {
    state.quizTrack = track;
    const pool =
      track === "all"
        ? shuffleArray(CULTURE.quizQuestions).slice(0, 10)
        : shuffleArray(CULTURE.quizQuestions.filter((q) => q.track === track));

    state.quizItems = pool;
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswered = false;
    renderQuiz();
  }

  function renderQuiz() {
    const box = document.getElementById("quiz-container");
    if (!box) return;

    const total = state.quizItems.length;
    if (total === 0) return;

    if (state.quizIndex >= total) {
      const pct = Math.round((state.quizScore / total) * 100);
      let rank = "入門チャレンジャー（加油！）";
      let msg = "まずは四声ラボや同形異義語を見ながら再挑戦してみましょう！";
      if (pct === 100) {
        rank = "華語・中華マスター（太棒了！）";
        msg = "全問正解！発音・語彙・中国文化・都市知識のすべてが素晴らしいレベルです。";
      } else if (pct >= 80) {
        rank = "中華通エキスパート（非常厉害！）";
        msg = "高い理解度です！中国旅行や現地の人との会話も自信を持って楽しめます。";
      } else if (pct >= 60) {
        rank = "順調なステップアップ（不错！）";
        msg = "基礎がしっかり身についています。間違えた設問の解説を振り返るとさらに伸びます。";
      }

      if (!state.bestQuiz || pct > state.bestQuiz.pct || (pct === state.bestQuiz.pct && state.quizScore > state.bestQuiz.score)) {
        state.bestQuiz = { score: state.quizScore, total, pct };
        saveJson(STORE_QUIZ_BEST, state.bestQuiz);
        updateProgressRibbon();
      }

      box.innerHTML = `
        <div class="quiz-progress-track"><div class="quiz-progress-fill" style="width:100%;"></div></div>
        <div class="quiz-result">
          <p style="margin:0; color:var(--ink-muted); font-size:0.88rem;">診断結果</p>
          <div class="quiz-score-big">${state.quizScore} / ${total} 問正解（${pct}%）</div>
          <span class="quiz-rank-pill">${escHtml(rank)}</span>
          <p style="max-width:520px; margin:0 auto 20px; color:var(--ink-secondary);">${escHtml(msg)}</p>
          <button type="button" class="btn btn-primary" id="quiz-retry-btn">もういちど挑戦する</button>
        </div>
      `;
      const retryBtn = document.getElementById("quiz-retry-btn");
      if (retryBtn) retryBtn.addEventListener("click", () => startQuiz(state.quizTrack));
      return;
    }

    const q = state.quizItems[state.quizIndex];
    const progressPct = Math.round((state.quizIndex / total) * 100);

    box.innerHTML = `
      <div class="quiz-progress-track">
        <div class="quiz-progress-fill" style="width:${progressPct}%;"></div>
      </div>
      <div class="quiz-question-meta">
        <span>第 ${state.quizIndex + 1} 問 / 全 ${total} 問 · <strong>${escHtml(q.trackLabel)}</strong></span>
        <span>現在の正解数：${state.quizScore}</span>
      </div>
      <h3 class="quiz-question-text">${escHtml(q.q)}</h3>
      ${
        q.audioText
          ? `<div style="margin-bottom:16px;"><button type="button" class="btn-audio" data-speak="${escHtml(q.audioText)}">🔊 関連する中国語音声を聴く</button></div>`
          : ""
      }
      <div class="quiz-options" id="quiz-options">
        ${q.options
          .map(
            (opt, idx) => `
            <button type="button" class="quiz-option" data-quiz-opt="${idx}">
              ${String.fromCharCode(65 + idx)}. ${escHtml(opt)}
            </button>`
          )
          .join("")}
      </div>
      <div id="quiz-feedback-slot"></div>
    `;

    const optWrap = document.getElementById("quiz-options");
    optWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-quiz-opt]");
      if (!btn || state.quizAnswered) return;
      state.quizAnswered = true;

      const chosen = Number(btn.getAttribute("data-quiz-opt"));
      const isCorrect = chosen === q.answer;
      if (isCorrect) state.quizScore += 1;

      optWrap.querySelectorAll(".quiz-option").forEach((el, idx) => {
        el.disabled = true;
        if (idx === q.answer) el.classList.add("is-correct");
        else if (idx === chosen) el.classList.add("is-wrong");
      });

      const fbSlot = document.getElementById("quiz-feedback-slot");
      fbSlot.innerHTML = `
        <div class="quiz-feedback ${isCorrect ? "" : "is-wrong"}">
          <strong>${isCorrect ? "✓ 正解！（太棒了！）" : "✕ 惜しい！"}</strong><br />
          ${escHtml(q.explain)}
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="quiz-next-btn">
          ${state.quizIndex + 1 < total ? "次の問題へ →" : "結果を見る →"}
        </button>
      `;

      document.getElementById("quiz-next-btn").addEventListener("click", () => {
        state.quizIndex += 1;
        state.quizAnswered = false;
        renderQuiz();
      });
    });
  }

  /* ------------------------------------------------------------------------
     GLOBAL EVENT DELEGATION & NAVIGATION
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Global speech button delegation
    document.addEventListener("click", (e) => {
      const speakBtn = e.target.closest("[data-speak]");
      if (speakBtn) {
        const text = speakBtn.getAttribute("data-speak");
        const rate = Number(speakBtn.getAttribute("data-rate") || "0.95");
        speakZh(text, rate, speakBtn);
        return;
      }

      // Tone set switcher
      const toneSetBtn = e.target.closest("[data-tone-set]");
      if (toneSetBtn) {
        state.toneSetId = toneSetBtn.getAttribute("data-tone-set");
        renderToneLab();
        return;
      }

      // Tone card click
      const toneCardBtn = e.target.closest("[data-tone-select]");
      if (toneCardBtn) {
        selectTone(Number(toneCardBtn.getAttribute("data-tone-select")), true);
        return;
      }

      // Pinyin filter
      const pinyinBtn = e.target.closest("[data-pinyin-cat]");
      if (pinyinBtn) {
        state.pinyinCat = pinyinBtn.getAttribute("data-pinyin-cat");
        document.querySelectorAll("[data-pinyin-cat]").forEach((b) => b.classList.toggle("is-active", b === pinyinBtn));
        renderPinyinTraps();
        return;
      }

      // Phrase category filter
      const phraseCatBtn = e.target.closest("[data-phrase-cat]");
      if (phraseCatBtn) {
        state.phraseCat = phraseCatBtn.getAttribute("data-phrase-cat");
        renderPhraseFilterBar();
        renderPhrases();
        return;
      }

      // Toggle learned phrase
      const learnedBtn = e.target.closest("[data-toggle-learned]");
      if (learnedBtn) {
        const id = learnedBtn.getAttribute("data-toggle-learned");
        if (state.learnedPhrases.has(id)) {
          state.learnedPhrases.delete(id);
        } else {
          state.learnedPhrases.add(id);
          showToast("フレーズを「覚えた」に記録しました！");
        }
        saveSet(STORE_LEARNED, state.learnedPhrases);
        updateProgressRibbon();
        renderPhrases();
        return;
      }

      // Hanzi tabs
      const hanziTabBtn = e.target.closest("[data-hanzi-tab]");
      if (hanziTabBtn) {
        const targetTab = hanziTabBtn.getAttribute("data-hanzi-tab");
        state.hanziTab = targetTab;
        document.querySelectorAll("[data-hanzi-tab]").forEach((b) => {
          const on = b === hanziTabBtn;
          b.classList.toggle("is-active-vermilion", on);
          b.setAttribute("aria-selected", String(on));
        });
        ["false-friends", "simplification", "hsk"].forEach((t) => {
          const panel = document.getElementById(`panel-${t}`);
          if (panel) panel.hidden = t !== targetTab;
        });
        return;
      }

      // HSK level filter
      const hskLvBtn = e.target.closest("[data-hsk-level]");
      if (hskLvBtn) {
        state.hskLevel = hskLvBtn.getAttribute("data-hsk-level");
        state.hskIndex = 0;
        state.hskFlipped = false;
        document.querySelectorAll("[data-hsk-level]").forEach((b) => b.classList.toggle("is-active", b === hskLvBtn));
        renderHskFlashcard();
        return;
      }

      // HSK mini-list click
      const hskItemBtn = e.target.closest("[data-hsk-idx]");
      if (hskItemBtn) {
        state.hskIndex = Number(hskItemBtn.getAttribute("data-hsk-idx"));
        state.hskFlipped = false;
        renderHskFlashcard();
        return;
      }

      // Culture tab click
      const cultureBtn = e.target.closest("[data-culture-tab]");
      if (cultureBtn) {
        state.cultureTab = cultureBtn.getAttribute("data-culture-tab");
        renderCultureTabs();
        renderCultureContent();
        return;
      }

      // City region filter
      const regionBtn = e.target.closest("[data-city-region]");
      if (regionBtn) {
        state.cityRegion = regionBtn.getAttribute("data-city-region");
        renderCityRegionBar();
        const visible =
          state.cityRegion === "all"
            ? CULTURE.cities
            : CULTURE.cities.filter((c) => c.region === state.cityRegion);
        if (visible.length > 0 && !visible.some((c) => c.id === state.activeCityId)) {
          state.activeCityId = visible[0].id;
        }
        renderChinaMapPins();
        renderCityDetail();
        renderCityStrip();
        return;
      }

      // City mini-card click
      const cityBtn = e.target.closest("[data-city-select]");
      if (cityBtn) {
        selectCity(cityBtn.getAttribute("data-city-select"));
        return;
      }

      // Quiz track selector
      const trackBtn = e.target.closest("[data-quiz-track]");
      if (trackBtn) {
        const track = trackBtn.getAttribute("data-quiz-track");
        document.querySelectorAll("[data-quiz-track]").forEach((b) => b.classList.toggle("is-active-vermilion", b === trackBtn));
        startQuiz(track);
      }
    });

    // Inputs & Toggles
    const phraseSearch = document.getElementById("phrase-search");
    if (phraseSearch) {
      phraseSearch.addEventListener("input", (e) => {
        state.phraseQuery = e.target.value;
        renderPhrases();
      });
    }

    const toneToggle = document.getElementById("toggle-tone-color");
    if (toneToggle) {
      toneToggle.addEventListener("change", (e) => {
        state.showToneColor = e.target.checked;
        renderPhrases();
      });
    }

    const kanaToggle = document.getElementById("toggle-kana");
    if (kanaToggle) {
      kanaToggle.addEventListener("change", (e) => {
        state.showKana = e.target.checked;
        renderPhrases();
      });
    }

    const unlearnedToggle = document.getElementById("toggle-unlearned");
    if (unlearnedToggle) {
      unlearnedToggle.addEventListener("change", (e) => {
        state.onlyUnlearned = e.target.checked;
        renderPhrases();
      });
    }

    const ffSearch = document.getElementById("ff-search");
    if (ffSearch) {
      ffSearch.addEventListener("input", (e) => {
        state.ffQuery = e.target.value;
        renderFalseFriends();
      });
    }

    const hanziConvSearch = document.getElementById("hanzi-conv-search");
    if (hanziConvSearch) {
      hanziConvSearch.addEventListener("input", (e) => {
        state.hanziConvQuery = e.target.value;
        renderHanziConvTable();
      });
    }

    // Flashcard Controls
    const flashcard = document.getElementById("flashcard");
    const flipAction = () => {
      state.hskFlipped = !state.hskFlipped;
      renderHskFlashcard();
    };
    if (flashcard) {
      flashcard.addEventListener("click", flipAction);
      flashcard.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          flipAction();
        }
      });
    }

    const fcFlip = document.getElementById("fc-flip");
    const fcPrev = document.getElementById("fc-prev");
    const fcNext = document.getElementById("fc-next");
    const fcAudio = document.getElementById("fc-audio");
    const fcSlow = document.getElementById("fc-slow");

    if (fcFlip) fcFlip.addEventListener("click", flipAction);
    if (fcPrev) {
      fcPrev.addEventListener("click", () => {
        state.hskIndex -= 1;
        state.hskFlipped = false;
        renderHskFlashcard();
      });
    }
    if (fcNext) {
      fcNext.addEventListener("click", () => {
        state.hskIndex += 1;
        state.hskFlipped = false;
        renderHskFlashcard();
      });
    }
    if (fcAudio) {
      fcAudio.addEventListener("click", () => {
        const list = getFilteredHskList();
        const item = list[state.hskIndex];
        if (item) speakZh(item.zh, 0.92, fcAudio);
      });
    }
    if (fcSlow) {
      fcSlow.addEventListener("click", () => {
        const list = getFilteredHskList();
        const item = list[state.hskIndex];
        if (item) speakZh(item.zh, 0.65, fcSlow);
      });
    }

    // Mobile Navigation Drawer
    const navToggle = document.getElementById("nav-toggle");
    const siteNav = document.getElementById("site-nav");
    if (navToggle && siteNav) {
      navToggle.addEventListener("click", () => {
        const isOpen = siteNav.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.textContent = isOpen ? "✕" : "☰";
      });
      siteNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          siteNav.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
          navToggle.textContent = "☰";
        });
      });
    }

    // Scroll Spy for Navigation
    const navAnchors = Array.from(document.querySelectorAll("#site-nav a"));
    const observedSections = navAnchors
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && observedSections.length > 0) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navAnchors.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
          });
        },
        { rootMargin: "-25% 0px -60% 0px", threshold: 0.01 }
      );
      observedSections.forEach((sec) => io.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     INITIALIZE APPLICATION
     ------------------------------------------------------------------------ */
  function init() {
    detectChineseVoice();
    if ("speechSynthesis" in window) {
      window.speechSynthesis.onvoiceschanged = detectChineseVoice;
    }

    renderToneLab();
    renderPinyinTraps();
    renderSandhiRules();
    renderPhraseFilterBar();
    renderPhrases();
    renderGrammarAndBuilder();
    renderFalseFriends();
    renderSimplificationLab();
    renderHskFlashcard();
    renderCultureTabs();
    renderCultureContent();
    initChinaMapBase();
    renderCityRegionBar();
    renderChinaMapPins();
    renderCityDetail();
    renderCityStrip();
    startQuiz("all");
    updateProgressRibbon();
    bindEvents();

    if (typeof window.initChineseAtlasVisitorCounter === "function") {
      window.initChineseAtlasVisitorCounter();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
