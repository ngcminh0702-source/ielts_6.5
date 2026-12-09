/**
 * ============================================================================
 * IELTS 6.5 COMMAND CENTER — BAN A EDITION (MODULAR CORE ENGINE v3.1)
 * Repo: ngcminh0702-source/ielts_6.5
 * ============================================================================
 * Cập nhật v3.1:
 *   + Bôi đen bất kỳ từ / cụm từ / câu nào trên MỌI trang -> Dịch nghĩa tức thì (AI + Cache + Lưu SRS)
 *   + Tích hợp trang mới: phrasal.html (7. Phrasal Verbs theo sách English Phrasal Verbs in Use)
 *
 * Bộ não dùng chung cho toàn bộ 8 trang HTML trên GitHub Pages:
 *   0. index.html      (Command Hub & Lộ trình 36 tuần)
 *   1. vocab.html      (Ca 1: 20p — Từ vựng SRS + Cloze Test)
 *   2. grammar.html    (Ca 2: 30p — 18 Chuyên đề Ngữ pháp Ban A, Aim >= 8/10)
 *   3. reading.html    (Ca 2: 30p — Reading Lab & Cambridge, Aim >= 75%)
 *   4. listening.html  (Ca 3: 40p — Dictation >= 85% & Đề Listening)
 *   5. writing.html    (Ca 4: 30p — Writing Task 1/2, AI chấm >= 6.0)
 *   6. speaking.html   (Ca 4: 30p — Speaking A-R-E, AI chấm >= 6.0)
 *   7. phrasal.html    (Ca 1: Phrasal Verbs theo English Phrasal Verbs in Use)
 */

window.IELTS_CORE = (() => {
  "use strict";

  const STORAGE_KEY = "ielts_65_ban_a_modular_v3";
  const TRANS_CACHE_KEY = "ielts_65_translate_cache_v1";

  // 4 Ca học cưỡng chế mỗi ngày (Tổng chuẩn = 120 phút/ngày)
  const DAILY_SHIFTS = [
    {
      id: 1,
      code: "CA 1",
      name: "Từ vựng SRS & Phrasal",
      targetMin: 20,
      page: "vocab.html",
      altPage: "phrasal.html",
      icon: "fa-layer-group",
      color: "indigo",
      aimText: "Xử lý 100% thẻ SRS đến hạn + Cloze Test ≥ 80% (hoặc Phrasal Verbs ≥ 8/10)"
    },
    {
      id: 2,
      code: "CA 2",
      name: "Ngữ pháp / Đọc hiểu",
      targetMin: 30,
      page: "grammar.html",
      altPage: "reading.html",
      icon: "fa-square-root-variable",
      color: "cyan",
      aimText: "Ngữ pháp ≥ 8/10 điểm (Tháng 1–2) hoặc Reading ≥ 75% (Tháng 3–9)"
    },
    {
      id: 3,
      code: "CA 3",
      name: "Nghe Dictation & Đề",
      targetMin: 40,
      page: "listening.html",
      icon: "fa-headphones",
      color: "amber",
      aimText: "Dictation đạt ≥ 85% hoặc Giải đề Listening đạt Aim"
    },
    {
      id: 4,
      code: "CA 4",
      name: "Viết / Nói Output",
      targetMin: 30,
      page: "writing.html",
      altPage: "speaking.html",
      icon: "fa-pen-nib",
      color: "emerald",
      aimText: "Ngày chẵn: Writing ≥ 6.0 | Ngày lẻ: Speaking A-R-E ≥ 6.0"
    }
  ];

  // Danh sách Gemini API Models hiện hành (2026)
  const GEMINI_MODELS = [
    { id: "gemini-4-hydrogen", label: "gemini-4-hydrogen (Mặc định • Nhanh & Free tier)" },
    { id: "gemini-3.8-flash", label: "gemini-3.8-flash (Ổn định • Free tier)" },
    { id: "gemini-3.5-flash-lite", label: "gemini-3.5-flash-lite (Siêu nhẹ • Free tier)" },
    { id: "gemini-4-neon", label: "gemini-4-neon (Suy luận sâu • Chấm Writing/Speaking)" },
    { id: "gemini-4-carbon", label: "gemini-4-carbon (Mạnh nhất • Paid API)" }
  ];

  // Từ vựng dự phòng cho Lockdown khi trang hiện tại chưa nạp data_vocab
  const FALLBACK_LOCKDOWN_WORDS = [
    { word: "accommodation", ipa: "/əˌkɒm.əˈdeɪ.ʃən/", pos: "n", meaning: "Chỗ ở, nơi lưu trú", example: "Finding affordable accommodation near university is challenging." },
    { word: "substantial", ipa: "/səbˈstæn.ʃəl/", pos: "adj", meaning: "Đáng kể, lớn lao", example: "The government invested a substantial amount in public transit." },
    { word: "mitigate", ipa: "/ˈmɪt.ɪ.ɡeɪt/", pos: "v", meaning: "Giảm nhẹ tác động xấu", example: "Urban trees help mitigate the effects of air pollution." },
    { word: "detrimental", ipa: "/ˌdet.rɪˈmen.təl/", pos: "adj", meaning: "Có hại, gây tổn hại", example: "Sleep deprivation has a detrimental effect on memory." },
    { word: "fluctuate", ipa: "/ˈflʌk.tʃu.eɪt/", pos: "v", meaning: "Dao động lên xuống", example: "Oil prices fluctuated wildly throughout the decade." },
    { word: "infrastructure", ipa: "/ˈɪn.frəˌstrʌk.tʃər/", pos: "n", meaning: "Cơ sở hạ tầng", example: "Modern transport infrastructure boosts economic growth." },
    { word: "legislation", ipa: "/ˌledʒ.ɪˈsleɪ.ʃən/", pos: "n", meaning: "Pháp luật, đạo luật", example: "Strict legislation is needed to curb industrial emissions." },
    { word: "inevitable", ipa: "/ɪˈnev.ɪ.tə.bəl/", pos: "adj", meaning: "Không thể tránh khỏi", example: "Automation is an inevitable trend in manufacturing." },
    { word: "empirical", ipa: "/ɪmˈpɪr.ɪ.kəl/", pos: "adj", meaning: "Dựa trên thực nghiệm", example: "Scientific claims require solid empirical evidence." },
    { word: "deteriorate", ipa: "/dɪˈtɪə.ri.ə.reɪt/", pos: "v", meaning: "Trở nên tồi tệ hơn", example: "Air quality in the city deteriorated rapidly." },
    { word: "allocate", ipa: "/ˈæl.ə.keɪt/", pos: "v", meaning: "Phân bổ (ngân sách)", example: "Authorities should allocate more funding to healthcare." },
    { word: "viable", ipa: "/ˈvaɪ.ə.bəl/", pos: "adj", meaning: "Khả thi, thực hiện được", example: "Solar power is now an economically viable alternative." }
  ];

  // =========================================================================
  // 1. STATE & PERSISTENCE (LOCALSTORAGE DÙNG CHUNG 8 TRANG)
  // =========================================================================
  function getTodayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function isEvenDay() {
    return new Date().getDate() % 2 === 0;
  }

  function getDefaultState() {
    return {
      version: 3.1,
      theme: "light",
      accent: "en-GB",
      apiKey: "",
      geminiModel: "gemini-4-hydrogen",
      customModel: "",
      strictMode: true,
      enableSelectionTranslate: true,
      streak: 1,
      lastDate: getTodayStr(),
      // Hệ thống ép học 120 phút/ngày + Nợ phút
      dailyTargetMinutes: 120,
      debtMinutes: 0,
      todaySeconds: 0,
      shiftSeconds: { 1: 0, 2: 0, 3: 0, 4: 0 },
      shiftKpiPassed: { 1: false, 2: false, 3: false, 4: false },
      studyLog: {},
      // Tiến độ học tập từng kỹ năng
      roadmapCompleted: {},
      grammarScores: {},
      phrasalScores: {},      // "pv1": 9 (thang 10)
      vocabSrs: {},
      customVocab: [],
      dictationScores: {},
      readingScores: {},
      writingHistory: [],
      speakingHistory: [],
      customPacks: {
        grammar: [],
        phrasal: [],
        reading: [],
        dictation: [],
        writing: [],
        speaking: []
      },
      lockdownIntervalMin: 45,
      lockdownSecondsLeft: 45 * 60
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const parsed = JSON.parse(raw);
      const def = getDefaultState();
      return {
        ...def,
        ...parsed,
        shiftSeconds: { ...def.shiftSeconds, ...(parsed.shiftSeconds || {}) },
        shiftKpiPassed: { ...def.shiftKpiPassed, ...(parsed.shiftKpiPassed || {}) },
        customPacks: { ...def.customPacks, ...(parsed.customPacks || {}) },
        phrasalScores: { ...(parsed.phrasalScores || {}) },
        studyLog: { ...(parsed.studyLog || {}) }
      };
    } catch (e) {
      return getDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error("IELTS_CORE saveState error:", e);
    }
  }

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      state = loadState();
      updateHeaderWidgets();
    }
  });

  function checkNewDayRollover() {
    const today = getTodayStr();
    if (state.lastDate !== today) {
      const prevDate = state.lastDate;
      const doneMin = Math.floor((state.todaySeconds || 0) / 60);
      const requiredYesterday = (state.dailyTargetMinutes || 120) + (state.debtMinutes || 0);
      const deficit = Math.max(0, requiredYesterday - doneMin);
      const passedYesterday = deficit === 0;

      state.studyLog[prevDate] = {
        minutes: doneMin,
        required: requiredYesterday,
        passed: passedYesterday
      };

      if (deficit > 0) {
        state.debtMinutes = Math.min(120, deficit);
        state.streak = 0;
      } else {
        state.debtMinutes = 0;
        state.streak = (state.streak || 0) + 1;
      }

      state.lastDate = today;
      state.todaySeconds = 0;
      state.shiftSeconds = { 1: 0, 2: 0, 3: 0, 4: 0 };
      state.shiftKpiPassed = { 1: false, 2: false, 3: false, 4: false };
      saveState();
    }
  }

  // =========================================================================
  // 2. BỘ ĐẾM THỰC HỌC 120 PHÚT CHỐNG GIAN LẬN
  // =========================================================================
  let lastInteractionTs = Date.now();
  let currentShiftId = 0;
  let trackerStarted = false;
  let tickListeners = [];

  ["click", "keydown", "touchstart", "scroll", "input", "mousemove"].forEach((evt) => {
    window.addEventListener(evt, () => {
      lastInteractionTs = Date.now();
    }, { passive: true });
  });

  window.addEventListener("beforeunload", () => saveState());
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") saveState();
  });

  function getStudySummary() {
    checkNewDayRollover();
    const baseMin = state.dailyTargetMinutes || 120;
    const debtMin = state.debtMinutes || 0;
    const totalReqMin = baseMin + debtMin;
    const totalReqSec = totalReqMin * 60;
    const todaySec = state.todaySeconds || 0;
    const doneMin = Math.floor(todaySec / 60);
    const remSec = Math.max(0, totalReqSec - todaySec);
    const pct = Math.min(100, Math.round((todaySec / totalReqSec) * 100));
    const isIdle = (Date.now() - lastInteractionTs) > 60000;
    const isCounting = document.visibilityState === "visible" && !isIdle && !isLockdownOpen();

    let nextShiftId = 4;
    let allShiftsPassed = true;
    for (let i = 1; i <= 4; i++) {
      if (!state.shiftKpiPassed[i]) {
        nextShiftId = i;
        allShiftsPassed = false;
        break;
      }
    }

    return {
      baseMin,
      debtMin,
      totalReqMin,
      todaySec,
      doneMin,
      remSec,
      pct,
      streak: state.streak || 0,
      isCounting,
      isIdle,
      nextShiftId,
      allShiftsPassed,
      shiftSeconds: { ...state.shiftSeconds },
      shiftKpiPassed: { ...state.shiftKpiPassed },
      lockdownSecondsLeft: state.lockdownSecondsLeft || 45 * 60,
      dueSrsCount: getDueSrsWords().length
    };
  }

  function startActiveTracker(shiftId = 0, onTick = null) {
    checkNewDayRollover();
    currentShiftId = shiftId;
    if (typeof onTick === "function") tickListeners.push(onTick);
    if (trackerStarted) return;
    trackerStarted = true;

    setInterval(() => {
      const isVisible = document.visibilityState === "visible";
      const isIdle = (Date.now() - lastInteractionTs) > 60000;
      const locked = isLockdownOpen();

      if (isVisible && !isIdle && !locked) {
        state.todaySeconds = (state.todaySeconds || 0) + 1;
        if (currentShiftId >= 1 && currentShiftId <= 4) {
          state.shiftSeconds[currentShiftId] = (state.shiftSeconds[currentShiftId] || 0) + 1;
        }

        const today = getTodayStr();
        const doneMin = Math.floor(state.todaySeconds / 60);
        const totalReq = (state.dailyTargetMinutes || 120) + (state.debtMinutes || 0);
        state.studyLog[today] = {
          minutes: doneMin,
          required: totalReq,
          passed: doneMin >= totalReq
        };

        state.lockdownSecondsLeft = (state.lockdownSecondsLeft || 45 * 60) - 1;
        if (state.lockdownSecondsLeft <= 0) {
          state.lockdownSecondsLeft = (state.lockdownIntervalMin || 45) * 60;
          saveState();
          triggerLockdown();
        }

        if (state.todaySeconds % 5 === 0) saveState();
      }

      const summary = getStudySummary();
      updateHeaderWidgets(summary);
      tickListeners.forEach((cb) => {
        try { cb(summary); } catch (e) { console.error(e); }
      });
    }, 1000);
  }

  // =========================================================================
  // 3. CỔNG KHÓA TUẦN TỰ CA 1 -> CA 2 -> CA 3 -> CA 4 (PIPELINE GATEKEEPER)
  // =========================================================================
  function getShiftTargetUrl(shiftId) {
    if (shiftId === 1) return "vocab.html";
    if (shiftId === 2) {
      const grammarDone = Object.values(state.grammarScores || {}).filter((s) => s >= 8).length;
      return grammarDone >= 12 ? "reading.html" : "grammar.html";
    }
    if (shiftId === 3) return "listening.html";
    return isEvenDay() ? "writing.html" : "speaking.html";
  }

  function checkShiftGate(requiredShiftId) {
    checkNewDayRollover();
    if (!state.strictMode || requiredShiftId <= 1) return { allowed: true };

    for (let i = 1; i < requiredShiftId; i++) {
      if (!state.shiftKpiPassed[i]) {
        return {
          allowed: false,
          blockedBy: DAILY_SHIFTS[i - 1],
          targetUrl: getShiftTargetUrl(i),
          doneMin: Math.floor((state.shiftSeconds[i] || 0) / 60)
        };
      }
    }
    return { allowed: true };
  }

  function enforceShiftGate(requiredShiftId) {
    const gate = checkShiftGate(requiredShiftId);
    if (gate.allowed) return false;

    const existing = document.getElementById("core-gate-blocker");
    if (existing) existing.remove();

    const overlay = document.createElement("div");
    overlay.id = "core-gate-blocker";
    overlay.className = "fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 text-white";
    overlay.innerHTML = `
      <div class="max-w-md w-full bg-slate-900 border-2 border-rose-500 rounded-3xl p-6 text-center space-y-4 shadow-2xl">
        <div class="w-14 h-14 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto text-2xl">
          <i class="fa-solid fa-lock"></i>
        </div>
        <span class="inline-block text-[11px] font-mono uppercase px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 font-bold">
          Cổng Khóa Kỷ Luật Ban A
        </span>
        <h2 class="text-xl font-extrabold">Chưa thể mở khóa Ca ${requiredShiftId}!</h2>
        <p class="text-sm text-slate-300 leading-relaxed">
          Bạn chưa đạt Aim KPI của <strong>${gate.blockedBy.code}: ${gate.blockedBy.name}</strong> hôm nay.<br>
          <span class="text-xs text-amber-300 font-mono block mt-1">Yêu cầu: ${gate.blockedBy.aimText}</span>
        </p>
        <div class="flex flex-col gap-2 pt-2">
          <a href="${gate.targetUrl}" class="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg transition">
            Làm ngay ${gate.blockedBy.code}: ${gate.blockedBy.name} &rarr;
          </a>
          <a href="index.html" class="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition">
            Về Command Hub kiểm tra lộ trình
          </a>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    return true;
  }

  function markShiftKpiPassed(shiftId, customMsg = "") {
    const wasPassed = !!state.shiftKpiPassed[shiftId];
    state.shiftKpiPassed[shiftId] = true;
    saveState();
    updateHeaderWidgets();

    if (!wasPassed) {
      showNextShiftBanner(shiftId, customMsg);
    }
  }

  function showNextShiftBanner(completedShiftId, customMsg = "") {
    const old = document.getElementById("core-next-shift-banner");
    if (old) old.remove();

    const nextId = completedShiftId + 1;
    const isFinishedAll = nextId > 4;
    const nextShift = !isFinishedAll ? DAILY_SHIFTS[nextId - 1] : null;
    const nextUrl = !isFinishedAll ? getShiftTargetUrl(nextId) : "index.html";

    const banner = document.createElement("div");
    banner.id = "core-next-shift-banner";
    banner.className = "fixed bottom-4 inset-x-4 sm:left-auto sm:right-5 sm:max-w-md z-40 bg-emerald-600 text-white rounded-2xl p-4 shadow-2xl border border-emerald-400/50 flex flex-col gap-2.5";
    banner.innerHTML = `
      <div class="flex items-start justify-between gap-3">
        <div class="flex items-start gap-2.5">
          <div class="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
            <i class="fa-solid fa-trophy text-amber-300"></i>
          </div>
          <div>
            <div class="text-[11px] font-mono uppercase text-emerald-100 font-bold">Đã đạt Aim KPI Ca ${completedShiftId}!</div>
            <p class="text-xs sm:text-sm font-bold leading-snug">
              ${customMsg || (isFinishedAll ? "Bạn đã hoàn thành đủ 4 Ca hôm nay!" : `Đã mở khóa ${nextShift.code}: ${nextShift.name}.`)}
            </p>
          </div>
        </div>
        <button onclick="this.closest('#core-next-shift-banner').remove()" class="text-white/70 hover:text-white">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
      <a href="${nextUrl}" class="w-full py-2.5 px-4 rounded-xl bg-white text-emerald-700 hover:bg-emerald-50 font-extrabold text-xs text-center shadow-sm transition">
        ${isFinishedAll ? "Về Command Hub xem tổng kết ngày &rarr;" : `Chuyển ngay sang ${nextShift.code}: ${nextShift.name} &rarr;`}
      </a>`;
    document.body.appendChild(banner);
  }

  // =========================================================================
  // 4. SRS (SPACED REPETITION 1 - 2 - 4 - 8 - 15 - 30 NGÀY)
  // =========================================================================
  function recordSrs(word, intervalDays, meta = null) {
    const key = String(word || "").trim().toLowerCase();
    if (!key) return;
    const prev = state.vocabSrs[key] || { interval: 0, reps: 0 };
    let nextInt = intervalDays;
    if (intervalDays > 1 && prev.interval >= 2) {
      nextInt = Math.min(30, prev.interval * 2);
    }
    state.vocabSrs[key] = {
      ...prev,
      ...(meta || {}),
      word: key,
      interval: nextInt,
      reps: (prev.reps || 0) + 1,
      due: Date.now() + nextInt * 86400000
    };
    saveState();
    updateHeaderWidgets();
  }

  function addVocabToSrs(vocabObj) {
    if (!vocabObj || !vocabObj.word) return;
    const lower = vocabObj.word.trim().toLowerCase();
    const existingIdx = (state.customVocab || []).findIndex((v) => v.word.toLowerCase() === lower);
    const entry = {
      day: vocabObj.day || 60,
      word: lower,
      ipa: vocabObj.ipa || "/—/",
      pos: vocabObj.pos || "vocab",
      meaning: vocabObj.meaning || "Từ đã lưu",
      family: vocabObj.family || "—",
      collocation: vocabObj.collocation || "—",
      example: vocabObj.example || ""
    };
    if (existingIdx === -1) {
      state.customVocab.push(entry);
    } else if (vocabObj.meaning && vocabObj.meaning !== "Từ đã lưu") {
      state.customVocab[existingIdx] = { ...state.customVocab[existingIdx], ...entry };
    }
    recordSrs(lower, 1, entry);
  }

  function getDueSrsWords() {
    const now = Date.now();
    return Object.entries(state.vocabSrs || {})
      .filter(([_, v]) => v && v.due <= now)
      .map(([word, v]) => ({ word, ...v }));
  }

  // =========================================================================
  // 5. POP-UP LOCKDOWN CƯỠNG CHẾ (MỖI 45 PHÚT — GÕ ĐÚNG 3 TỪ LIÊN TIẾP)
  // =========================================================================
  let lockdownQueue = [];
  let lockdownIdx = 0;

  function isLockdownOpen() {
    const el = document.getElementById("core-lockdown-modal");
    return !!(el && !el.classList.contains("hidden"));
  }

  function buildLockdownPool() {
    const pool = [];
    Object.values(state.vocabSrs || {}).forEach((v) => {
      if (v && v.word && v.meaning) pool.push(v);
    });
    (state.customVocab || []).forEach((v) => {
      if (v && v.word && !pool.some((p) => p.word === v.word)) pool.push(v);
    });
    if (Array.isArray(window.VOCAB_DATA_POOL)) {
      window.VOCAB_DATA_POOL.forEach((v) => {
        if (v && v.word && !pool.some((p) => p.word === v.word)) pool.push(v);
      });
    }
    if (pool.length < 3) {
      FALLBACK_LOCKDOWN_WORDS.forEach((v) => {
        if (!pool.some((p) => p.word === v.word)) pool.push(v);
      });
    }
    return pool.sort(() => 0.5 - Math.random()).slice(0, 3);
  }

  function triggerLockdown() {
    ensureSharedModals();
    lockdownQueue = buildLockdownPool();
    lockdownIdx = 0;
    renderLockdownCard();
    document.getElementById("core-lockdown-modal").classList.remove("hidden");
    setTimeout(() => {
      const inp = document.getElementById("core-ld-input");
      if (inp) inp.focus();
    }, 100);
  }

  function renderLockdownCard() {
    const item = lockdownQueue[lockdownIdx];
    if (!item) return;
    document.getElementById("core-ld-step").innerText = `Từ ${lockdownIdx + 1} / 3`;
    document.getElementById("core-ld-word").innerText = item.word;
    document.getElementById("core-ld-ipa").innerText = item.ipa || "";
    document.getElementById("core-ld-meaning").innerText = `${item.pos ? `(${item.pos}) ` : ""}${item.meaning || ""}`;
    document.getElementById("core-ld-example").innerText = item.example ? `"${item.example}"` : "";
    const inp = document.getElementById("core-ld-input");
    inp.value = "";
    document.getElementById("core-ld-feedback").innerText = "";
    speak(item.word, 0.9);
  }

  function submitLockdownAnswer(e) {
    if (e) e.preventDefault();
    const item = lockdownQueue[lockdownIdx];
    const inp = document.getElementById("core-ld-input");
    const fb = document.getElementById("core-ld-feedback");
    const val = (inp.value || "").trim().toLowerCase();
    const target = item.word.trim().toLowerCase();

    if (val === target) {
      recordSrs(item.word, 2, item);
      lockdownIdx++;
      if (lockdownIdx >= lockdownQueue.length) {
        document.getElementById("core-lockdown-modal").classList.add("hidden");
        state.lockdownSecondsLeft = (state.lockdownIntervalMin || 45) * 60;
        saveState();
        showToast("Đã vượt qua Lockdown 3/3 từ! Tiếp tục học nào.", "success");
      } else {
        renderLockdownCard();
      }
    } else {
      fb.innerText = `Chưa chính xác! Hãy gõ đúng từ "${item.word}"`;
      inp.classList.add("border-rose-500");
      setTimeout(() => inp.classList.remove("border-rose-500"), 600);
    }
  }

  // =========================================================================
  // 6. HIGHLIGHT-TO-TRANSLATE ENGINE (BÔI ĐEN DỊCH TỨC THÌ TRÊN MỌI TRANG)
  // =========================================================================
  let selectedTextBuf = "";
  let lastTranslatedResult = null;
  let selectionDebounce = null;

  function loadTransCache() {
    try {
      return JSON.parse(localStorage.getItem(TRANS_CACHE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function saveTransCache(cache) {
    try {
      const keys = Object.keys(cache);
      if (keys.length > 250) {
        keys.slice(0, keys.length - 250).forEach((k) => delete cache[k]);
      }
      localStorage.setItem(TRANS_CACHE_KEY, JSON.stringify(cache));
    } catch (e) {}
  }

  function lookupLocalDictionary(text) {
    const clean = text.trim().toLowerCase();
    // 1. Check SRS / customVocab
    const srsHit = state.vocabSrs[clean];
    if (srsHit && srsHit.meaning && !srsHit.meaning.startsWith("Từ lưu từ")) {
      return {
        source: "Kho SRS cục bộ",
        translation: srsHit.meaning,
        ipa: srsHit.ipa || "",
        pos: srsHit.pos || "",
        collocation: srsHit.collocation || "",
        note: srsHit.example || ""
      };
    }
    // 2. Check VOCAB_DATA_POOL if loaded
    if (Array.isArray(window.VOCAB_DATA_POOL)) {
      const vHit = window.VOCAB_DATA_POOL.find((v) => v.word.toLowerCase() === clean);
      if (vHit) {
        return {
          source: "Từ điển IELTS 60 Ngày",
          translation: vHit.meaning,
          ipa: vHit.ipa || "",
          pos: vHit.pos || "",
          collocation: vHit.collocation || "",
          note: vHit.example || ""
        };
      }
    }
    // 3. Check PHRASAL_VERBS_DATA if loaded
    if (Array.isArray(window.PHRASAL_VERBS_DATA)) {
      for (const mod of window.PHRASAL_VERBS_DATA) {
        const pvHit = (mod.items || []).find((it) => it.pv.toLowerCase() === clean);
        if (pvHit) {
          return {
            source: "English Phrasal Verbs in Use",
            translation: pvHit.meaning,
            ipa: pvHit.grammar || "",
            pos: "phrasal verb",
            collocation: pvHit.formalEq ? `Đồng nghĩa học thuật: ${pvHit.formalEq}` : "",
            note: pvHit.example || ""
          };
        }
      }
    }
    // 4. Check translation cache
    const cache = loadTransCache();
    if (cache[clean]) {
      return { ...cache[clean], source: "Bộ nhớ đệm (0ms)" };
    }
    return null;
  }

  function hideSelectionBar() {
    const bar = document.getElementById("core-sel-bar");
    if (bar) bar.classList.add("hidden");
  }

  function closeTranslatePopup() {
    const pop = document.getElementById("core-trans-popup");
    if (pop) pop.classList.add("hidden");
  }

  function positionFloatingEl(el, rect) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const elW = el.offsetWidth || 220;
    const elH = el.offsetHeight || 44;

    let left = rect.left + (rect.width / 2) - (elW / 2);
    left = Math.max(10, Math.min(vw - elW - 10, left));

    let top = rect.top - elH - 10;
    if (top < 64) {
      top = Math.min(vh - elH - 10, rect.bottom + 10);
    }
    el.style.left = `${Math.round(left)}px`;
    el.style.top = `${Math.round(top)}px`;
  }

  function handleTextSelectionEvent(evt) {
    if (state.enableSelectionTranslate === false) return;
    if (evt && evt.target && evt.target.closest && (evt.target.closest("#core-sel-bar") || evt.target.closest("#core-trans-popup"))) {
      return;
    }

    clearTimeout(selectionDebounce);
    selectionDebounce = setTimeout(() => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) {
        hideSelectionBar();
        return;
      }

      const raw = sel.toString().replace(/\s+/g, " ").trim();
      // Chỉ bật khi bôi đen đoạn có ít nhất 2 ký tự chữ cái và dưới 450 ký tự
      if (raw.length < 2 || raw.length > 450 || !/[a-zA-Z]/.test(raw)) {
        hideSelectionBar();
        return;
      }

      let rect = null;
      try {
        const range = sel.getRangeAt(0);
        rect = range.getBoundingClientRect();
      } catch (e) {
        return;
      }
      if (!rect || (rect.width === 0 && rect.height === 0)) return;

      selectedTextBuf = raw;
      ensureSharedModals();
      const bar = document.getElementById("core-sel-bar");
      bar.classList.remove("hidden");
      positionFloatingEl(bar, rect);
    }, 180);
  }

  async function translateSelectionNow() {
    const text = selectedTextBuf.trim();
    if (!text) return;
    hideSelectionBar();
    ensureSharedModals();

    const pop = document.getElementById("core-trans-popup");
    const body = document.getElementById("core-trans-body");
    const origEl = document.getElementById("core-trans-orig");
    const saveBtn = document.getElementById("core-trans-save-btn");

    origEl.innerText = text.length > 140 ? text.slice(0, 140) + "..." : text;
    pop.classList.remove("hidden");

    // 1. Tra cứu tức thì ở kho cục bộ & Cache trước (0ms, không tốn token)
    const localHit = lookupLocalDictionary(text);
    if (localHit) {
      lastTranslatedResult = { word: text, ...localHit };
      renderTranslateResult(localHit);
      if (saveBtn) saveBtn.classList.toggle("hidden", text.split(/\s+/).length > 5);
      return;
    }

    // 2. Gọi Gemini API dịch sát ngữ cảnh
    body.innerHTML = `
      <div class="flex items-center gap-2 py-3 text-indigo-600 dark:text-indigo-400 text-xs font-semibold">
        <i class="fa-solid fa-spinner fa-spin"></i>
        <span>Đang dịch nghĩa chuẩn IELTS bằng Gemini AI...</span>
      </div>`;

    const isSingleOrPhrase = text.split(/\s+/).length <= 5;
    const prompt = isSingleOrPhrase
      ? `Dịch từ/cụm từ tiếng Anh sau sang tiếng Việt chuẩn học thuật IELTS: "${text}".
Trả về DUY NHẤT 1 JSON object thuần túy:
{"translation":"nghĩa tiếng Việt chính xác, ngắn gọn","ipa":"/phiên âm IPA nếu là từ hoặc cụm ngắn/","pos":"từ loại (n/v/adj/adv/phrasal verb/idiom)","collocation":"1 collocation hoặc từ đồng nghĩa Paraphrase đắt giá","note":"1 câu ví dụ ngắn hoặc lưu ý cách dùng"}`
      : `Dịch câu/đoạn tiếng Anh sau sang tiếng Việt tự nhiên, rõ nghĩa, chính xác từng thuật ngữ: "${text}".
Trả về DUY NHẤT 1 JSON object thuần túy:
{"translation":"bản dịch tiếng Việt đầy đủ, mượt mà","ipa":"","pos":"Câu / Đoạn","collocation":"1-2 cụm từ khóa quan trọng trong câu + nghĩa","note":"Phân tích cực ngắn cấu trúc ngữ pháp đáng chú ý (nếu có)"}`;

    const res = await callGemini(prompt, {
      expectJson: true,
      systemInstruction: "Bạn là từ điển Anh-Việt chuyên IELTS. Trả về DUY NHẤT 1 JSON object hợp lệ."
    });

    if (res.ok && res.json && res.json.translation) {
      const data = {
        source: "Gemini AI Dịch nhanh",
        translation: res.json.translation,
        ipa: res.json.ipa || "",
        pos: res.json.pos || "",
        collocation: res.json.collocation || "",
        note: res.json.note || ""
      };
      // Lưu vào cache cục bộ
      const cache = loadTransCache();
      cache[text.toLowerCase()] = data;
      saveTransCache(cache);

      // Đẩy từ mới dịch lên sheet Dict trên Google Sheets
      if (typeof window.saveDictToCloud === "function") {
        window.saveDictToCloud(text, data);
      }

      lastTranslatedResult = { word: text, ...data };
      renderTranslateResult(data);
      if (saveBtn) saveBtn.classList.toggle("hidden", text.split(/\s+/).length > 6);
    } else {
      body.innerHTML = `<p class="text-xs text-rose-600 dark:text-rose-400 leading-relaxed">${formatMarkdown(res.text || "Không dịch được. Hãy kiểm tra Gemini API Key trong phần Cài đặt!")}</p>`;
    }
  }

  function renderTranslateResult(data) {
    const body = document.getElementById("core-trans-body");
    body.innerHTML = `
      <div class="space-y-2 text-xs sm:text-sm">
        <div class="flex flex-wrap items-center gap-1.5">
          ${data.pos ? `<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">${data.pos}</span>` : ""}
          ${data.ipa ? `<span class="font-mono text-xs text-cyan-600 dark:text-cyan-400">${data.ipa}</span>` : ""}
          <span class="ml-auto text-[10px] font-mono text-slate-400">${data.source || "AI"}</span>
        </div>
        <p class="font-bold text-slate-900 dark:text-white leading-relaxed">${data.translation}</p>
        ${data.collocation ? `<p class="text-xs text-amber-700 dark:text-amber-300 bg-amber-500/10 px-2.5 py-1.5 rounded-lg font-medium"><i class="fa-solid fa-link mr-1"></i>${data.collocation}</p>` : ""}
        ${data.note ? `<p class="text-xs text-slate-500 dark:text-slate-400 italic leading-relaxed">${data.note}</p>` : ""}
      </div>`;
  }

  function speakSelectedText() {
    if (selectedTextBuf) speak(selectedTextBuf, 0.9);
  }

  function saveSelectedToSrs() {
    const text = (lastTranslatedResult && lastTranslatedResult.word) || selectedTextBuf;
    if (!text) return;
    if (text.split(/\s+/).length > 6) {
      return showToast("Chỉ nên lưu từ hoặc cụm từ ngắn (≤ 6 từ) vào thẻ SRS!", "info");
    }
    addVocabToSrs({
      day: 60,
      word: text,
      ipa: (lastTranslatedResult && lastTranslatedResult.ipa) || "/saved/",
      pos: (lastTranslatedResult && lastTranslatedResult.pos) || "phrase",
      meaning: (lastTranslatedResult && lastTranslatedResult.translation) || "Cụm từ bôi đen lưu nhanh",
      collocation: (lastTranslatedResult && lastTranslatedResult.collocation) || text,
      example: (lastTranslatedResult && lastTranslatedResult.note) || ""
    });
    hideSelectionBar();
    showToast(`Đã lưu "${text}" kèm nghĩa vào kho SRS!`, "success");
  }

  function initSelectionTranslator() {
    document.addEventListener("mouseup", handleTextSelectionEvent);
    document.addEventListener("touchend", handleTextSelectionEvent);
    document.addEventListener("selectionchange", () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) hideSelectionBar();
    });
  }

  // =========================================================================
  // 7. GEMINI API ENGINE (HỖ TRỢ MODEL 2026 + RETRY + JSON MODE)
  // =========================================================================
  async function callGemini(promptText, options = {}) {
    const apiKey = (state.apiKey || "").trim();
    const model = (state.customModel && state.customModel.trim())
      ? state.customModel.trim()
      : (state.geminiModel || "gemini-4-hydrogen");

    if (!apiKey) {
      return {
        ok: false,
        text: "⚠️ Bạn chưa nhập Gemini API Key. Bấm biểu tượng Bánh răng (Cài đặt) ở góc trên để dán Key từ Google AI Studio (Key chỉ lưu cục bộ trên máy bạn)."
      };
    }

    const systemInstruction = options.systemInstruction ||
      "Bạn là Gia sư IELTS 6.5+ dành cho học viên tư duy Ban A (Toán-Lý-Hóa). Giải thích ngắn gọn, công thức hóa, logic, dùng tiếng Việt kết hợp thuật ngữ tiếng Anh chuẩn xác.";

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const payload = {
      contents: [{ parts: [{ text: promptText }] }],
      systemInstruction: { parts: [{ text: systemInstruction }] }
    };

    if (options.expectJson) {
      payload.generationConfig = { responseMimeType: "application/json" };
    }

    const delays = [1000, 2500, 4500];
    let lastErr = "";

    for (let attempt = 0; attempt <= delays.length; attempt++) {
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        if (!res.ok) {
          const errBody = await res.text().catch(() => "");
          lastErr = `HTTP ${res.status}`;
          if (res.status === 400 || res.status === 401 || res.status === 403) {
            return { ok: false, text: `❌ Lỗi xác thực API Key (${res.status}). Hãy kiểm tra lại Key trong Cài đặt.` };
          }
          if (res.status === 404) {
            return { ok: false, text: `❌ Model "${model}" không tìm thấy (404). Hãy đổi model khác trong phần Cài đặt (ví dụ: gemini-4-hydrogen hoặc gemini-3.8-flash).` };
          }
          if (attempt === delays.length) {
            return { ok: false, text: `❌ Không thể kết nối Gemini API (${lastErr}). ${errBody.slice(0, 120)}` };
          }
          await new Promise((r) => setTimeout(r, delays[attempt]));
          continue;
        }

        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        if (!text) return { ok: false, text: "❌ API trả về nội dung trống. Vui lòng thử lại." };

        if (options.expectJson) {
          try {
            const clean = text.replace(/```json|```/g, "").trim();
            return { ok: true, text, json: JSON.parse(clean) };
          } catch (e) {
            return { ok: false, text: "❌ Lỗi phân tích JSON từ AI. Vui lòng thử lại.", raw: text };
          }
        }
        return { ok: true, text };
      } catch (err) {
        lastErr = err.message || "Network error";
        if (attempt === delays.length) {
          return { ok: false, text: `❌ Lỗi mạng khi gọi Gemini API: ${lastErr}` };
        }
        await new Promise((r) => setTimeout(r, delays[attempt]));
      }
    }
    return { ok: false, text: "❌ Không thể kết nối Gemini API." };
  }

  // =========================================================================
  // 8. SPEECH SYNTHESIS (UK / US) & TOAST & THEME
  // =========================================================================
  function speak(text, rate = 0.9) {
    if (!text || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      const accent = state.accent || "en-GB";
      utter.lang = accent;
      utter.rate = rate;
      const voices = window.speechSynthesis.getVoices();
      const matched =
        voices.find((v) => v.lang.includes(accent) && /Google|Natural|Daniel|Samantha|Serena/i.test(v.name)) ||
        voices.find((v) => v.lang.includes(accent));
      if (matched) utter.voice = matched;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      console.warn("Speech error:", e);
    }
  }

  function applyTheme() {
    const html = document.documentElement;
    const icon = document.getElementById("core-theme-icon");
    if (state.theme === "dark") {
      html.classList.add("dark");
      if (icon) icon.className = "fa-solid fa-sun text-amber-400 text-xs sm:text-sm";
    } else {
      html.classList.remove("dark");
      if (icon) icon.className = "fa-solid fa-moon text-slate-700 text-xs sm:text-sm";
    }
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  }

  function showToast(msg, type = "info") {
    ensureSharedModals();
    const box = document.getElementById("core-toast-container");
    const el = document.createElement("div");
    const bg = type === "success" ? "bg-emerald-600" : type === "error" ? "bg-rose-600" : "bg-slate-800";
    const ic = type === "success" ? "fa-circle-check" : type === "error" ? "fa-triangle-exclamation" : "fa-circle-info";
    el.className = `${bg} text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 transition-opacity duration-300 pointer-events-auto`;
    el.innerHTML = `<i class="fa-solid ${ic}"></i><span>${msg}</span>`;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      setTimeout(() => el.remove(), 300);
    }, 3200);
  }

  // =========================================================================
  // 9. SAO LƯU & NẠP GÓI DỮ LIỆU JSON / CSV (THÁNG 3-9 & CAM 15-20)
  // =========================================================================
  function exportBackup() {
    const payload = {
      backupType: "ielts_65_full_state",
      exportedAt: new Date().toISOString(),
      data: state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ielts-65-backup-${getTodayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Đã xuất file sao lưu toàn bộ tiến độ (.json)!", "success");
  }

  function importDataPack(rawInput) {
    const raw = (rawInput || "").trim();
    if (!raw) return showToast("Vui lòng dán dữ liệu JSON hoặc CSV trước!", "error");

    try {
      if (raw.startsWith("{") || raw.startsWith("[")) {
        const parsed = JSON.parse(raw);

        if (parsed.backupType === "ielts_65_full_state" && parsed.data) {
          state = { ...getDefaultState(), ...parsed.data };
          saveState();
          showToast("Đã khôi phục toàn bộ tiến độ học tập! Đang tải lại trang...", "success");
          setTimeout(() => location.reload(), 900);
          return true;
        }

        let addedTotal = 0;
        if (Array.isArray(parsed)) {
          parsed.forEach((v) => {
            if (v.word && !state.customVocab.some((x) => x.word === v.word)) {
              state.customVocab.push(v);
              addedTotal++;
            }
          });
        } else {
          if (Array.isArray(parsed.vocab)) {
            parsed.vocab.forEach((v) => {
              if (v.word && !state.customVocab.some((x) => x.word === v.word)) {
                state.customVocab.push(v);
                addedTotal++;
              }
            });
          }
          ["grammar", "phrasal", "reading", "dictation", "listening", "writing", "speaking"].forEach((key) => {
            if (Array.isArray(parsed[key])) {
              state.customPacks[key] = state.customPacks[key] || [];
              parsed[key].forEach((item) => {
                const exists = item.id && state.customPacks[key].some((x) => x.id === item.id);
                if (!exists) {
                  state.customPacks[key].push(item);
                  addedTotal++;
                }
              });
            }
          });
        }

        saveState();
        showToast(`Đã nạp thành công ${addedTotal} mục dữ liệu mới! Đang cập nhật...`, "success");
        setTimeout(() => location.reload(), 900);
        return true;
      } else {
        const lines = raw.split(/\r?\n/).filter(Boolean);
        let added = 0;
        lines.forEach((line) => {
          const p = line.split(",").map((s) => s.trim());
          if (p.length >= 5) {
            const word = p[1].toLowerCase();
            if (!state.customVocab.some((x) => x.word === word)) {
              state.customVocab.push({
                day: parseInt(p[0], 10) || 61,
                word,
                ipa: p[2] || "/—/",
                pos: p[3] || "n/v",
                meaning: p[4],
                family: p[5] || "—",
                collocation: p[6] || "—",
                example: p[7] || ""
              });
              added++;
            }
          }
        });
        saveState();
        showToast(`Đã nạp ${added} từ vựng từ CSV!`, "success");
        setTimeout(() => location.reload(), 900);
        return true;
      }
    } catch (e) {
      showToast("Lỗi định dạng JSON/CSV. Vui lòng kiểm tra lại cấu trúc dữ liệu!", "error");
      return false;
    }
  }

  // =========================================================================
  // 10. GIAO DIỆN DÙNG CHUNG (TOP COMMAND BAR + MODALS + TRANSLATE POPUP)
  // =========================================================================
  function formatTimeMMSS(totalSec) {
    const m = String(Math.floor(totalSec / 60)).padStart(2, "0");
    const s = String(totalSec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function renderTopBar(config = {}) {
    const pageTitle = config.title || "IELTS 6.5 Command Hub";
    const shiftId = config.shiftId || 0;
    const activePage = config.activePage || "index.html";

    const navLinks = [
      { href: "index.html", label: "Hub", icon: "fa-house" },
      { href: "vocab.html", label: "1. Từ vựng", icon: "fa-layer-group" },
      { href: "phrasal.html", label: "2. Phrasal Verbs", icon: "fa-bolt-lightning" },
      { href: "grammar.html", label: "3. Ngữ pháp", icon: "fa-square-root-variable" },
      { href: "reading.html", label: "4. Đọc", icon: "fa-book-open-reader" },
      { href: "listening.html", label: "5. Nghe", icon: "fa-headphones" },
      { href: "writing.html", label: "6. Viết", icon: "fa-pen-nib" },
      { href: "speaking.html", label: "7. Nói", icon: "fa-microphone-lines" }
    ];

    const headerHtml = `
      <header class="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm">
        <div class="max-w-7xl mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2.5">
            <a href="index.html" class="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center text-white font-mono font-extrabold text-sm shadow-md shrink-0">
              6.5
            </a>
            <div>
              <h1 class="font-extrabold text-sm sm:text-base tracking-tight leading-tight">${pageTitle}</h1>
              <div class="flex items-center gap-1.5 text-[10px] font-mono text-slate-500 dark:text-slate-400">
                <span id="core-live-dot" class="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
                <span id="core-live-status">Đang tính giờ thực học</span>
                <span class="hidden sm:inline text-indigo-500">&bull; Bôi đen chữ bất kỳ để dịch</span>
              </div>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <div class="flex items-center gap-1.5 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 px-2.5 py-1.5 rounded-xl" title="Thời gian thực học hôm nay / Mục tiêu ngày">
              <i class="fa-solid fa-clock text-indigo-600 dark:text-indigo-400 text-xs"></i>
              <span id="core-daily-clock" class="font-mono font-extrabold text-xs text-indigo-700 dark:text-indigo-300">0p / 120p</span>
              <span id="core-debt-badge" class="hidden text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-rose-600 text-white"></span>
            </div>

            <button onclick="IELTS_CORE.triggerLockdown()" class="flex items-center gap-1.5 bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-500/30 text-amber-700 dark:text-amber-300 px-2.5 py-1.5 rounded-xl text-xs font-mono font-bold hover:bg-amber-100 transition" title="Đếm ngược Lockdown cưỡng chế">
              <i class="fa-solid fa-bolt text-[11px]"></i>
              <span id="core-lockdown-clock">45:00</span>
            </button>

            <a href="vocab.html?mode=srs" class="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs font-bold hover:bg-rose-100 transition" title="Số thẻ từ vựng đến hạn ôn">
              <i class="fa-solid fa-brain text-[11px]"></i>
              <span id="core-srs-badge" class="font-mono">0</span>
            </a>

            <div class="flex items-center gap-1 px-2 py-1.5 rounded-xl bg-orange-50 dark:bg-orange-500/15 border border-orange-200 dark:border-orange-500/30 text-orange-600 dark:text-orange-400 font-mono font-bold text-xs" title="Chuỗi ngày đạt 120 phút liên tiếp">
              <i class="fa-solid fa-fire text-[11px]"></i>
              <span id="core-streak-val">1</span>
            </div>

            <button onclick="IELTS_CORE.openSettingsModal()" class="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition relative" title="Cài đặt Gemini API Key, Model & Nạp gói dữ liệu">
              <i class="fa-solid fa-gear text-xs sm:text-sm"></i>
              <span id="core-api-dot" class="absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-500"></span>
            </button>

            <button onclick="IELTS_CORE.toggleTheme()" class="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition" title="Đổi giao diện Sáng / Tối">
              <i id="core-theme-icon" class="fa-solid fa-moon text-xs sm:text-sm"></i>
            </button>
          </div>
        </div>

        <nav class="border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/70">
          <div class="max-w-7xl mx-auto px-3 sm:px-5 py-1.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            ${navLinks.map((lnk) => {
              const active = lnk.href === activePage;
              return `
                <a href="${lnk.href}" class="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  active
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800"
                }">
                  <i class="fa-solid ${lnk.icon} text-[11px]"></i>
                  <span>${lnk.label}</span>
                </a>`;
            }).join("")}
          </div>
        </nav>
      </header>`;

    const mount = document.getElementById("core-header-mount");
    if (mount) mount.innerHTML = headerHtml;
    else document.body.insertAdjacentHTML("afterbegin", headerHtml);

    ensureSharedModals();
    applyTheme();
    updateHeaderWidgets();
    initSelectionTranslator();
    startActiveTracker(shiftId);
  }

  function updateHeaderWidgets(summary = null) {
    const s = summary || getStudySummary();
    const clockEl = document.getElementById("core-daily-clock");
    if (clockEl) clockEl.innerText = `${s.doneMin}p / ${s.totalReqMin}p (${s.pct}%)`;

    const debtEl = document.getElementById("core-debt-badge");
    if (debtEl) {
      if (s.debtMin > 0) {
        debtEl.classList.remove("hidden");
        debtEl.innerText = `Nợ +${s.debtMin}p`;
      } else {
        debtEl.classList.add("hidden");
      }
    }
    const ldEl = document.getElementById("core-lockdown-clock");
    if (ldEl) ldEl.innerText = formatTimeMMSS(s.lockdownSecondsLeft);

    const srsEl = document.getElementById("core-srs-badge");
    if (srsEl) srsEl.innerText = s.dueSrsCount;

    const streakEl = document.getElementById("core-streak-val");
    if (streakEl) streakEl.innerText = s.streak;

    const dotEl = document.getElementById("core-live-dot");
    const statusEl = document.getElementById("core-live-status");
    if (dotEl && statusEl) {
      if (s.isCounting) {
        dotEl.className = "inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse";
        statusEl.innerText = "Đang đếm thực học";
      } else {
        dotEl.className = "inline-block w-2 h-2 rounded-full bg-amber-500";
        statusEl.innerText = "Tạm dừng (không tương tác)";
      }
    }

    const apiDot = document.getElementById("core-api-dot");
    if (apiDot) {
      apiDot.className = (state.apiKey && state.apiKey.trim().length > 10)
        ? "absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-500"
        : "absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-500";
    }
  }

  function ensureSharedModals() {
    if (document.getElementById("core-toast-container")) return;

    const modalsHtml = `
      <div id="core-toast-container" class="fixed bottom-4 left-4 z-50 flex flex-col gap-2 pointer-events-none max-w-sm"></div>

      <!-- FLOATING SELECTION ACTION BAR (BÔI ĐEN DỊCH TỨC THÌ) -->
      <div id="core-sel-bar" class="fixed z-50 hidden bg-slate-900 dark:bg-slate-800 text-white rounded-xl shadow-2xl border border-indigo-500/50 p-1 flex items-center gap-1 select-none">
        <button type="button" onmousedown="event.preventDefault()" onclick="IELTS_CORE.translateSelectionNow()" class="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold flex items-center gap-1.5 transition">
          <i class="fa-solid fa-language"></i><span>Dịch nghĩa</span>
        </button>
        <button type="button" onmousedown="event.preventDefault()" onclick="IELTS_CORE.speakSelectedText()" class="px-2 py-1.5 rounded-lg hover:bg-white/15 text-xs font-bold transition" title="Nghe phát âm">
          <i class="fa-solid fa-volume-high"></i>
        </button>
        <button type="button" onmousedown="event.preventDefault()" onclick="IELTS_CORE.saveSelectedToSrs()" class="px-2 py-1.5 rounded-lg hover:bg-emerald-600/80 text-emerald-300 hover:text-white text-xs font-bold transition" title="Lưu nhanh vào SRS">
          +SRS
        </button>
      </div>

      <!-- FLOATING TRANSLATION RESULT CARD -->
      <div id="core-trans-popup" class="fixed bottom-5 right-4 left-4 sm:left-auto sm:w-[390px] z-50 hidden bg-white dark:bg-slate-900 rounded-2xl border-2 border-indigo-500/60 shadow-2xl overflow-hidden">
        <div class="px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white flex items-center justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <i class="fa-solid fa-language text-sm shrink-0"></i>
            <span id="core-trans-orig" class="text-xs font-extrabold truncate">word</span>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" onclick="IELTS_CORE.speakSelectedText()" class="w-7 h-7 rounded-lg hover:bg-white/20 flex items-center justify-center text-xs" title="Nghe lại">
              <i class="fa-solid fa-volume-high"></i>
            </button>
            <button type="button" id="core-trans-save-btn" onclick="IELTS_CORE.saveSelectedToSrs()" class="px-2 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-[10px] font-extrabold" title="Lưu vào SRS kèm nghĩa">
              + Lưu SRS
            </button>
            <button type="button" onclick="IELTS_CORE.closeTranslatePopup()" class="w-7 h-7 rounded-lg hover:bg-white/20 flex items-center justify-center text-xs">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
        </div>
        <div id="core-trans-body" class="p-4 max-h-[45vh] overflow-y-auto"></div>
      </div>

      <!-- LOCKDOWN MODAL -->
      <div id="core-lockdown-modal" class="fixed inset-0 z-50 hidden bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-4">
        <div class="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl border-2 border-indigo-500 shadow-2xl overflow-hidden">
          <div class="bg-gradient-to-r from-indigo-600 to-cyan-600 px-5 py-4 text-white flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <i class="fa-solid fa-lock text-lg"></i>
              <div>
                <h3 class="font-extrabold text-sm">LOCKDOWN CƯỠNG CHẾ TỪ VỰNG</h3>
                <p class="text-[11px] text-indigo-100">Gõ chính xác 3 từ vựng liên tiếp để mở khóa</p>
              </div>
            </div>
            <span id="core-ld-step" class="font-mono text-xs font-bold bg-black/25 px-2.5 py-1 rounded-lg">Từ 1 / 3</span>
          </div>
          <div class="p-5 space-y-4">
            <div class="bg-slate-50 dark:bg-slate-800/70 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                <div>
                  <h2 id="core-ld-word" class="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">word</h2>
                  <p id="core-ld-ipa" class="font-mono text-xs text-cyan-600 dark:text-cyan-400"></p>
                </div>
                <button type="button" onclick="IELTS_CORE.speak(document.getElementById('core-ld-word').innerText, 0.9)" class="w-10 h-10 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shadow-md">
                  <i class="fa-solid fa-volume-high"></i>
                </button>
              </div>
              <p id="core-ld-meaning" class="text-sm font-bold pt-1"></p>
              <p id="core-ld-example" class="text-xs italic text-slate-500 dark:text-slate-400"></p>
            </div>
            <form onsubmit="IELTS_CORE.submitLockdownAnswer(event)" class="space-y-2.5">
              <input type="text" id="core-ld-input" autocomplete="off" placeholder="Gõ chính xác từ tiếng Anh ở trên..." class="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 font-mono text-sm focus:outline-none focus:border-indigo-500" />
              <p id="core-ld-feedback" class="text-xs font-semibold text-rose-500 min-h-[16px]"></p>
              <button type="submit" class="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-md transition">
                Xác nhận &amp; Tiếp tục
              </button>
            </form>
          </div>
        </div>
      </div>

      <!-- SETTINGS & DATA PACK MODAL -->
      <div id="core-settings-modal" class="fixed inset-0 z-50 hidden bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="max-w-xl w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 sm:p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
          <div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 class="font-extrabold text-base flex items-center gap-2">
              <i class="fa-solid fa-sliders text-indigo-500"></i>Cài đặt Hệ thống &amp; Nạp Gói Dữ Liệu
            </h3>
            <button onclick="IELTS_CORE.closeSettingsModal()" class="w-8 h-8 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>

          <div class="space-y-2.5 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div class="flex items-center justify-between">
              <span class="text-xs font-extrabold uppercase text-emerald-600 dark:text-emerald-400">1. Gemini API Key &amp; Model (2026)</span>
              <a href="https://aistudio.google.com/apikey" target="_blank" class="text-[11px] font-semibold text-indigo-500 hover:underline">Lấy Key &rarr;</a>
            </div>
            <p class="text-[11px] text-slate-500">Key chỉ lưu cục bộ trong <code>localStorage</code> trình duyệt của bạn, không bao giờ đẩy lên GitHub.</p>
            <input type="password" id="core-set-apikey" placeholder="Dán AIzaSy... vào đây" class="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono text-xs" />
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <select id="core-set-model" class="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono text-xs">
                ${GEMINI_MODELS.map((m) => `<option value="${m.id}">${m.label}</option>`).join("")}
              </select>
              <input type="text" id="core-set-custom-model" placeholder="Hoặc tự nhập mã model mới..." class="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono text-xs" />
            </div>
          </div>

          <div class="space-y-2.5 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <span class="text-xs font-extrabold uppercase text-indigo-600 dark:text-indigo-400">2. Kỷ luật Cưỡng chế, Dịch bôi đen &amp; Giọng đọc</span>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <div>
                <label class="block text-[11px] text-slate-500 mb-1">KPI phút/ngày</label>
                <input type="number" id="core-set-targetmin" min="45" max="240" class="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono" />
              </div>
              <div>
                <label class="block text-[11px] text-slate-500 mb-1">Chu kỳ Lockdown</label>
                <select id="core-set-lockdown" class="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono">
                  <option value="30">Mỗi 30 phút</option>
                  <option value="45">Mỗi 45 phút</option>
                  <option value="60">Mỗi 60 phút</option>
                </select>
              </div>
              <div>
                <label class="block text-[11px] text-slate-500 mb-1">Giọng phát âm</label>
                <select id="core-set-accent" class="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono">
                  <option value="en-GB">🇬🇧 Anh - Anh (UK)</option>
                  <option value="en-US">🇺🇸 Anh - Mỹ (US)</option>
                </select>
              </div>
            </div>
            <label class="flex items-center gap-2 pt-1 cursor-pointer text-xs font-semibold">
              <input type="checkbox" id="core-set-strict" class="w-4 h-4 rounded text-indigo-600" />
              <span>Bật Cổng Khóa Tuần Tự (Bắt buộc xong Ca 1 mới mở Ca 2 &rarr; Ca 3 &rarr; Ca 4)</span>
            </label>
            <label class="flex items-center gap-2 cursor-pointer text-xs font-semibold">
              <input type="checkbox" id="core-set-seltrans" class="w-4 h-4 rounded text-indigo-600" />
              <span>Bật Bôi đen Dịch nghĩa Tức thì trên toàn bộ 8 trang web</span>
            </label>
            <button onclick="IELTS_CORE.saveSettingsFromModal()" class="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-sm transition">
              Lưu toàn bộ cấu hình
            </button>
          </div>

          <div class="space-y-2.5 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <span class="text-xs font-extrabold uppercase text-amber-600 dark:text-amber-400">3. Nạp Gói Dữ Liệu (Tháng 3–9 / Cam 15–20) &amp; Sao lưu</span>
            <p class="text-[11px] text-slate-500">Dán gói JSON trích xuất từ NotebookLM, file sao lưu tiến độ, hoặc danh sách CSV từ vựng:</p>
            <textarea id="core-set-datapack" rows="3" placeholder="Dán nội dung JSON hoặc CSV vào đây..." class="w-full rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 p-2.5 font-mono text-xs"></textarea>
            <div class="flex flex-wrap justify-between gap-2">
              <button onclick="IELTS_CORE.exportBackup()" class="px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-xs font-bold transition">
                <i class="fa-solid fa-download mr-1"></i>Sao lưu tiến độ (.JSON)
              </button>
              <button onclick="IELTS_CORE.importDataPack(document.getElementById('core-set-datapack').value)" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition">
                <i class="fa-solid fa-file-import mr-1"></i>Nạp vào hệ thống
              </button>
            </div>
          </div>
        </div>
      </div>`;

    document.body.insertAdjacentHTML("beforeend", modalsHtml);
  }

  function openSettingsModal() {
    ensureSharedModals();
    document.getElementById("core-set-apikey").value = state.apiKey || "";
    document.getElementById("core-set-model").value = state.geminiModel || "gemini-4-hydrogen";
    document.getElementById("core-set-custom-model").value = state.customModel || "";
    document.getElementById("core-set-targetmin").value = state.dailyTargetMinutes || 120;
    document.getElementById("core-set-lockdown").value = String(state.lockdownIntervalMin || 45);
    document.getElementById("core-set-accent").value = state.accent || "en-GB";
    document.getElementById("core-set-strict").checked = !!state.strictMode;
    document.getElementById("core-set-seltrans").checked = state.enableSelectionTranslate !== false;
    document.getElementById("core-settings-modal").classList.remove("hidden");
  }

  function closeSettingsModal() {
    const el = document.getElementById("core-settings-modal");
    if (el) el.classList.add("hidden");
  }

  function saveSettingsFromModal() {
    state.apiKey = document.getElementById("core-set-apikey").value.trim();
    state.geminiModel = document.getElementById("core-set-model").value;
    state.customModel = document.getElementById("core-set-custom-model").value.trim();
    const tMin = parseInt(document.getElementById("core-set-targetmin").value, 10);
    if (!isNaN(tMin) && tMin >= 45 && tMin <= 240) state.dailyTargetMinutes = tMin;
    const ldMin = parseInt(document.getElementById("core-set-lockdown").value, 10);
    if (!isNaN(ldMin)) {
      state.lockdownIntervalMin = ldMin;
      state.lockdownSecondsLeft = Math.min(state.lockdownSecondsLeft || ldMin * 60, ldMin * 60);
    }
    state.accent = document.getElementById("core-set-accent").value;
    state.strictMode = document.getElementById("core-set-strict").checked;
    state.enableSelectionTranslate = document.getElementById("core-set-seltrans").checked;
    saveState();
    updateHeaderWidgets();
    closeSettingsModal();
    showToast("Đã lưu cấu hình thành công!", "success");
  }

  function formatMarkdown(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, '<code class="font-mono text-xs bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-indigo-600 dark:text-indigo-400">$1</code>')
      .replace(/\n/g, "<br>");
  }

  return {
    DAILY_SHIFTS,
    GEMINI_MODELS,
    getState: () => state,
    saveState,
    getTodayStr,
    isEvenDay,
    getStudySummary,
    startActiveTracker,
    getShiftTargetUrl,
    checkShiftGate,
    enforceShiftGate,
    markShiftKpiPassed,
    showNextShiftBanner,
    recordSrs,
    addVocabToSrs,
    getDueSrsWords,
    triggerLockdown,
    submitLockdownAnswer,
    translateSelectionNow,
    closeTranslatePopup,
    speakSelectedText,
    saveSelectedToSrs,
    callGemini,
    speak,
    applyTheme,
    toggleTheme,
    showToast,
    exportBackup,
    importDataPack,
    renderTopBar,
    updateHeaderWidgets,
    openSettingsModal,
    closeSettingsModal,
    saveSettingsFromModal,
    formatMarkdown
  };
})();
