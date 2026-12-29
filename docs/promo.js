(function () {
  const APP_STORE_URL = "https://apps.apple.com/app/apple-store/id6766483875?pt=128866986&ct=pinyin_web_202612&mt=8";

  const COPY = {
    hk: {
      samples: ["香港小學課文（多音字）", "唐詩《春曉》", "茶餐廳菜單"],
      magAdd: "+ 加入聽寫",
      magRemove: "✓ 已加入聽寫",
      dictEmpty: "尚未選詞，請點擊左側課文中的詞語。",
      copied: "✓ 已複製下載連結，可貼到家長群！"
    },
    cn: {
      samples: ["小学语文课文（多音字）", "古诗《春晓》", "日常中文菜单"],
      magAdd: "+ 加入听写",
      magRemove: "✓ 已加入听写",
      dictEmpty: "尚未选词，请点击左侧课文中的词语。",
      copied: "✓ 已复制下载链接，可直接发家长群！"
    },
    en: {
      samples: ["Textbook Polyphones", "Poem: Spring Dawn", "Chinese Menu"],
      magAdd: "+ Add to Dictation",
      magRemove: "✓ In Dictation List",
      dictEmpty: "No words selected yet. Tap any word on the left.",
      copied: "✓ App Store link copied!"
    }
  };

  const SAMPLES = [
    {
      meta: {
        hk: "小學普通話課文節選（繁體）",
        cn: "小学语文课文节选（多音字演示）",
        en: "Primary Chinese Textbook Excerpt (Smart Polyphones)"
      },
      words: [
        { t: "我", p: "wǒ", tone: 3 },
        { t: "長大", cn: "长大", p: "zhǎng dà", tone: 3, poly: true, note: { hk: "「長」在此讀 zhǎng（非 cháng）", cn: "“长”在此读 zhǎng（非 cháng）", en: "长 reads zhǎng (to grow), not cháng" } },
        { t: "以後", cn: "以后", p: "yǐ hòu", tone: 3 },
        { t: "想", p: "xiǎng", tone: 3 },
        { t: "去", p: "qù", tone: 4 },
        { t: "銀行", cn: "银行", p: "yín háng", tone: 2, poly: true, note: { hk: "「行」在此讀 háng（非 xíng）", cn: "“行”在此读 háng（非 xíng）", en: "行 reads háng (bank), not xíng" } },
        { t: "工作", p: "gōng zuò", tone: 1 },
        { t: "，", p: "", tone: 0, punct: true },
        { t: "下班", p: "xià bān", tone: 4 },
        { t: "時", cn: "时", p: "shí", tone: 2 },
        { t: "聽著", cn: "听着", p: "tīng zhe", tone: 1, poly: true, note: { hk: "「著」在此讀輕聲 zhe", cn: "“着”在此读轻声 zhe", en: "着 reads neutral tone zhe" } },
        { t: "快樂", cn: "快乐", p: "kuài lè", tone: 4, poly: true, note: { hk: "「樂」在此讀 lè", cn: "“乐”在此读 lè", en: "乐 reads lè (happy)" } },
        { t: "的", p: "de", tone: 0 },
        { t: "音樂", cn: "音乐", p: "yīn yuè", tone: 1, poly: true, note: { hk: "「樂」在此讀 yuè（非 lè）", cn: "“乐”在此读 yuè（非 lè）", en: "乐 reads yuè (music), not lè" } },
        { t: "。", p: "", tone: 0, punct: true }
      ]
    },
    {
      meta: {
        hk: "唐詩《春曉》· 孟浩然",
        cn: "唐诗《春晓》· 孟浩然",
        en: "Tang Poem: Spring Dawn (Chūn Xiǎo)"
      },
      words: [
        { t: "春眠", p: "chūn mián", tone: 1 },
        { t: "不覺", cn: "不觉", p: "bù jué", tone: 4, poly: true, note: { hk: "「覺」在此讀 jué（非 jiào）", cn: "“觉”在此读 jué（非 jiào）", en: "觉 reads jué (feel/notice), not jiào" } },
        { t: "曉", cn: "晓", p: "xiǎo", tone: 3 },
        { t: "，", p: "", tone: 0, punct: true },
        { t: "處處", cn: "处处", p: "chù chù", tone: 4, poly: true, note: { hk: "「處」在此讀 chù（非 chǔ）", cn: "“处”在此读 chù（非 chǔ）", en: "处 reads chù (everywhere)" } },
        { t: "聞", cn: "闻", p: "wén", tone: 2 },
        { t: "啼鳥", cn: "啼鸟", p: "tí niǎo", tone: 2 },
        { t: "。", p: "", tone: 0, punct: true },
        { t: "夜來", cn: "夜来", p: "yè lái", tone: 4 },
        { t: "風雨", cn: "风雨", p: "fēng yǔ", tone: 1 },
        { t: "聲", cn: "声", p: "shēng", tone: 1 },
        { t: "，", p: "", tone: 0, punct: true },
        { t: "花落", p: "huā luò", tone: 1 },
        { t: "知", p: "zhī", tone: 1 },
        { t: "多少", p: "duō shǎo", tone: 1 },
        { t: "。", p: "", tone: 0, punct: true }
      ]
    },
    {
      meta: {
        hk: "生活場景：茶餐廳菜單掃描",
        cn: "生活场景：中餐厅菜单扫描",
        en: "Travel Scene: Reading a Chinese Restaurant Menu"
      },
      words: [
        { t: "宮保雞丁", cn: "宫保鸡丁", p: "gōng bǎo jī dīng", tone: 1 },
        { t: "·", p: "", tone: 0, punct: true },
        { t: "麻婆豆腐", p: "má pó dòu fu", tone: 2 },
        { t: "·", p: "", tone: 0, punct: true },
        { t: "鮮蝦雲吞麵", cn: "鲜虾云吞面", p: "xiān xiā yún tūn miàn", tone: 1 },
        { t: "·", p: "", tone: 0, punct: true },
        { t: "凍檸檬茶", cn: "冻柠檬茶", p: "dòng níng méng chá", tone: 4 },
        { t: "·", p: "", tone: 0, punct: true },
        { t: "少甜走冰", p: "shǎo tián zǒu bīng", tone: 3 }
      ]
    }
  ];

  const lang = document.documentElement.dataset.pageLang || "hk";
  const textCopy = COPY[lang] || COPY.hk;

  let currentSampleIdx = 0;
  let currentWordIdx = 1;
  let dictationIndices = new Set([1, 5, 13]);

  function wordDisplay(w) {
    if (lang === "cn" && w.cn) return w.cn;
    return w.t;
  }

  function speakText(text) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "zh-CN";
    u.rate = 0.88;
    window.speechSynthesis.speak(u);
  }

  function renderTabs() {
    textCopy.samples.forEach((label, idx) => {
      const btn = document.getElementById("sample-tab-" + idx);
      if (!btn) return;
      btn.textContent = label;
      btn.classList.toggle("active", idx === currentSampleIdx);
    });
  }

  function renderPassage() {
    const sample = SAMPLES[currentSampleIdx];
    const showPinyin = document.getElementById("toggle-pinyin").checked;
    const metaEl = document.getElementById("passage-meta");
    if (metaEl) metaEl.textContent = sample.meta[lang] || sample.meta.hk;

    const container = document.getElementById("passage-container");
    if (!container) return;
    container.innerHTML = "";

    sample.words.forEach((w, idx) => {
      const label = wordDisplay(w);
      if (w.punct) {
        const span = document.createElement("span");
        span.className = "punct";
        span.textContent = label;
        container.appendChild(span);
        return;
      }
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "ruby-word" +
        (dictationIndices.has(idx) ? " selected" : "") +
        (w.poly && showPinyin ? " poly" : "");
      btn.onclick = function () {
        currentWordIdx = idx;
        renderMagnifier();
        speakText(label);
      };
      btn.innerHTML =
        `<span class="ruby-py tone-${w.tone}">${showPinyin ? w.p : ""}</span>` +
        `<span class="ruby-hz">${label}</span>`;
      container.appendChild(btn);
    });

    renderMagnifier();
  }

  function renderMagnifier() {
    const sample = SAMPLES[currentSampleIdx];
    const w = sample.words[currentWordIdx] || sample.words[0];
    const mag = document.getElementById("mag-content");
    if (!mag || !w) return;
    const label = wordDisplay(w);
    const noteText = w.poly && w.note ? w.note[lang] || w.note.hk : "";
    mag.innerHTML =
      `<span class="mag-hz">${label}</span>` +
      `<span class="mag-py tone-${w.tone}">${w.p}</span>` +
      (noteText ? `<span class="mag-note">${noteText}</span>` : "");

    const dictBtn = document.getElementById("mag-dict-btn");
    if (dictBtn) {
      dictBtn.textContent = dictationIndices.has(currentWordIdx)
        ? textCopy.magRemove
        : textCopy.magAdd;
    }
  }

  function renderDictation() {
    const sample = SAMPLES[currentSampleIdx];
    const list = document.getElementById("dict-list");
    const count = document.getElementById("dict-count");
    if (!list || !count) return;

    const items = Array.from(dictationIndices)
      .filter((i) => sample.words[i] && !sample.words[i].punct)
      .sort((a, b) => a - b);

    count.textContent = String(items.length);
    if (!items.length) {
      list.innerHTML = `<div class="dict-empty">${textCopy.dictEmpty}</div>`;
      return;
    }

    list.innerHTML = items
      .map((wordIdx, order) => {
        const w = sample.words[wordIdx];
        const label = wordDisplay(w);
        return `
          <div class="dict-item">
            <div class="dict-word">
              <span>${order + 1}.</span>
              <strong>${label}</strong>
              <span>${w.p}</span>
            </div>
            <div>
              <button type="button" class="icon-btn" data-speak="${label}" aria-label="Speak">🔊</button>
              <button type="button" class="icon-btn" data-remove="${wordIdx}" aria-label="Remove">✕</button>
            </div>
          </div>
        `;
      })
      .join("");

    list.querySelectorAll("[data-speak]").forEach((btn) => {
      btn.addEventListener("click", () => speakText(btn.getAttribute("data-speak")));
    });
    list.querySelectorAll("[data-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dictationIndices.delete(Number(btn.getAttribute("data-remove")));
        renderPassage();
        renderDictation();
      });
    });
  }

  function triggerScan() {
    const beam = document.getElementById("scan-beam");
    const toggle = document.getElementById("toggle-pinyin");
    if (toggle) toggle.checked = true;
    if (beam) {
      beam.classList.remove("scanning");
      void beam.offsetWidth;
      beam.classList.add("scanning");
    }
    renderPassage();
    renderDictation();
  }

  function selectSample(idx) {
    currentSampleIdx = idx;
    if (idx === 0) {
      currentWordIdx = 1;
      dictationIndices = new Set([1, 5, 13]);
    } else if (idx === 1) {
      currentWordIdx = 1;
      dictationIndices = new Set([0, 1, 6]);
    } else {
      currentWordIdx = 0;
      dictationIndices = new Set([2, 6]);
    }
    renderTabs();
    triggerScan();
  }

  window.PinyinDemo = {
    selectSample,
    triggerScan,
    renderPassage,
    readFullPassage() {
      const full = SAMPLES[currentSampleIdx].words.map(wordDisplay).join("");
      speakText(full);
    },
    speakCurrentWord() {
      const w = SAMPLES[currentSampleIdx].words[currentWordIdx];
      if (w) speakText(wordDisplay(w));
    },
    toggleCurrentDictation() {
      const w = SAMPLES[currentSampleIdx].words[currentWordIdx];
      if (!w || w.punct) return;
      if (dictationIndices.has(currentWordIdx)) dictationIndices.delete(currentWordIdx);
      else dictationIndices.add(currentWordIdx);
      renderPassage();
      renderDictation();
    },
    playDictation() {
      const sample = SAMPLES[currentSampleIdx];
      const items = Array.from(dictationIndices)
        .filter((i) => sample.words[i] && !sample.words[i].punct)
        .sort((a, b) => a - b);
      if (!items.length || !("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      items.forEach((wordIdx, i) => {
        const label = wordDisplay(sample.words[wordIdx]);
        const prefix = lang === "en" ? `Word ${i + 1}: ` : `第${i + 1}个词：`;
        const u = new SpeechSynthesisUtterance(`${prefix}${label}。${label}`);
        u.lang = "zh-CN";
        u.rate = 0.82;
        window.speechSynthesis.speak(u);
      });
    },
    clearDictation() {
      dictationIndices.clear();
      renderPassage();
      renderDictation();
    },
    copyShareLink(btnEl) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(APP_STORE_URL).catch(() => {});
      }
      if (!btnEl) return;
      const old = btnEl.textContent;
      btnEl.textContent = textCopy.copied;
      setTimeout(() => {
        btnEl.textContent = old;
      }, 2200);
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    renderTabs();
    selectSample(0);
  });
})();
