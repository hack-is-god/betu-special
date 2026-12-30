/* ==========================================================
   New Year 2027 Surprise — Interactive Logic (v2 Editorial)
   ========================================================== */

(function () {
  const cfg = window.SURPRISE_CONFIG;
  if (!cfg) return;

  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const toast = $("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  function createPlaceholderEl(type, index, label) {
    const div = document.createElement("div");
    const themeIdx = index % 6;
    div.className = `photo-placeholder placeholder-${type}-${themeIdx}`;

    const icon = type === "solo" ? "✨" : "💞";
    const hint = type === "solo" ? "Solo photo slot" : "Our photo slot";
    div.innerHTML = `
      <span class="placeholder-icon" aria-hidden="true">${icon}</span>
      <span class="placeholder-label">${label}</span>
      <span class="placeholder-hint">${hint}</span>
    `;
    return div;
  }

  function populateMediaFrame(frame, item, type, index) {
    frame.innerHTML = "";
    if (item.src && item.src.trim() !== "") {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.title || "Memory photo";
      img.loading = "lazy";
      img.onerror = () => {
        frame.innerHTML = "";
        frame.appendChild(createPlaceholderEl(type, index, item.date || item.title));
      };
      frame.appendChild(img);
    } else {
      frame.appendChild(createPlaceholderEl(type, index, item.date || item.title));
    }
  }

  // ---------- Populate Personal Text ----------
  $("her-name").textContent = cfg.herName;
  $("hero-subtitle").textContent = cfg.heroSubtitle;
  $("my-name-footer").textContent = cfg.myName;
  $("my-name-note").textContent = cfg.myName;
  $("letter-modal-title").textContent = cfg.loveLetter.greeting;
  $("letter-signature").textContent = cfg.loveLetter.signature;
  if ($("entry-her-name")) $("entry-her-name").textContent = cfg.herName;
  if ($("entry-my-name")) $("entry-my-name").textContent = cfg.myName;

  // ---------- Romantic Floating-Hearts Entry Lock ----------
  const entryLock = $("entry-lock");
  const entryCard = $("entry-card");
  const entryForm = $("entry-form");
  const entryInput = $("entry-password");
  const entryError = $("entry-error");
  const togglePwBtn = $("toggle-pw");
  const heartsLayer = $("hearts-layer");

  // ---------- Ambient Floating Hearts (Both Lock Screen & Main Page) ----------
  const ambientHearts = $("ambient-hearts");
  const heartSymbols = ["❤", "💕", "💗", "💖", "♥", "♡"];
  const heartColors = ["#ff80a3", "#f3a9ba", "#f6d594", "#ff6b94", "#e7b9ff"];

  function populateFloatingHearts(container, count, maxOpacity) {
    if (!container) return;
    for (let i = 0; i < count; i++) {
      const h = document.createElement("span");
      h.className = "floating-heart";
      h.textContent = heartSymbols[i % heartSymbols.length];
      h.style.left = `${Math.random() * 96}%`;
      h.style.setProperty("--heart-size", `${12 + Math.random() * 18}px`);
      h.style.setProperty("--heart-dur", `${8 + Math.random() * 9}s`);
      h.style.setProperty("--heart-delay", `${Math.random() * 10}s`);
      h.style.setProperty("--heart-sway", `${(Math.random() > 0.5 ? 1 : -1) * (16 + Math.random() * 30)}px`);
      h.style.setProperty("--heart-opacity", `${(maxOpacity * (0.55 + Math.random() * 0.45)).toFixed(2)}`);
      h.style.setProperty("--heart-color", heartColors[i % heartColors.length]);
      container.appendChild(h);
    }
  }

  populateFloatingHearts(heartsLayer, window.innerWidth < 600 ? 14 : 28, 0.85);
  populateFloatingHearts(ambientHearts, window.innerWidth < 600 ? 8 : 18, 0.34);

  // ---------- Interactive Touch / Mouse Trail & Burst Hearts ----------
  function spawnTouchHeart(x, y, burst = false) {
    const el = document.createElement("span");
    el.className = "touch-heart";
    el.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.color = heartColors[Math.floor(Math.random() * heartColors.length)];
    el.style.fontSize = `${burst ? 14 + Math.random() * 12 : 11 + Math.random() * 9}px`;

    const dx = burst
      ? (Math.random() - 0.5) * 110
      : (Math.random() - 0.5) * 34;
    const dy = burst
      ? -(35 + Math.random() * 75)
      : -(45 + Math.random() * 55);
    el.style.setProperty("--dx", `${dx.toFixed(1)}px`);
    el.style.setProperty("--dy", `${dy.toFixed(1)}px`);
    el.style.setProperty("--rot", `${((Math.random() - 0.5) * 40).toFixed(1)}deg`);
    el.style.setProperty("--dur", `${(burst ? 0.95 + Math.random() * 0.45 : 0.85 + Math.random() * 0.35).toFixed(2)}s`);

    document.body.appendChild(el);
    el.addEventListener("animationend", () => el.remove(), { once: true });
  }

  let lastTrailTime = 0;
  function handleMoveTrail(clientX, clientY) {
    const now = performance.now();
    if (now - lastTrailTime < 75) return; // smooth throttle
    lastTrailTime = now;
    spawnTouchHeart(clientX, clientY, false);
  }

  window.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse" || e.pressure > 0) {
      handleMoveTrail(e.clientX, e.clientY);
    }
  }, { passive: true });

  window.addEventListener("touchmove", (e) => {
    const t = e.touches && e.touches[0];
    if (t) handleMoveTrail(t.clientX, t.clientY);
  }, { passive: true });

  window.addEventListener("pointerdown", (e) => {
    const count = 6;
    for (let i = 0; i < count; i++) {
      spawnTouchHeart(e.clientX, e.clientY, true);
    }
  }, { passive: true });

  if (togglePwBtn && entryInput) {
    togglePwBtn.addEventListener("click", () => {
      const isHidden = entryInput.type === "password";
      entryInput.type = isHidden ? "text" : "password";
      togglePwBtn.textContent = isHidden ? "🙈" : "👁";
    });
  }

  if (entryForm && entryLock) {
    const secret = String(cfg.entryPassword || "betu").trim().toLowerCase();
    const lockTargetTime = new Date(cfg.targetDate).getTime();

    const wrongMsgs = [
      "Oops sweetheart, try again! 💕",
      "Close, meri jaan — try one more time 😉",
      "Haha nice try, cutie! Think from the heart 💖",
      "Wrong secret word, sweetheart — ek baar phir try karo ❤"
    ];
    const earlyMsgs = [
      "Password sahi hai, sweetheart! Par surprise 2027 mein hi khulega — try again at midnight 💕",
      "Aww Betu, I know you're excited… bas thoda aur intezaar, 12 baje try again! ✨",
      "Itni jaldi kya hai, meri jaan? Countdown khatam hone do, phir sab kuch tumhara hai 😘",
      "Sweetheart, try again on Jan 1 at 12:00 AM — promise wait karne ka maza double hoga ❤"
    ];
    let wrongIdx = 0;
    let earlyIdx = 0;

    function updateEntryCountdown() {
      const diff = lockTargetTime - Date.now();
      const ecDays = $("ec-days");
      const ecHours = $("ec-hours");
      const ecMins = $("ec-minutes");
      const ecSecs = $("ec-seconds");
      if (!ecDays) return;

      if (diff <= 0) {
        ecDays.textContent = "00";
        ecHours.textContent = "00";
        ecMins.textContent = "00";
        ecSecs.textContent = "00";
        return;
      }
      ecDays.textContent = String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, "0");
      ecHours.textContent = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, "0");
      ecMins.textContent = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0");
      ecSecs.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
    }
    updateEntryCountdown();
    setInterval(updateEntryCountdown, 1000);

    entryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const entered = (entryInput.value || "").trim().toLowerCase();

      if (entered !== secret) {
        entryError.classList.remove("early-msg");
        entryError.textContent = wrongMsgs[wrongIdx % wrongMsgs.length];
        wrongIdx++;
        entryCard.classList.remove("lock-shake");
        void entryCard.offsetWidth;
        entryCard.classList.add("lock-shake");
        entryInput.value = "";
        entryInput.focus();
        return;
      }

      // Right password, but block entry before New Year 2027 when lock is active!
      if (Boolean(cfg.lockPhotosBeforeNewYear) && Date.now() < lockTargetTime) {
        entryError.classList.add("early-msg");
        entryError.textContent = earlyMsgs[earlyIdx % earlyMsgs.length];
        earlyIdx++;
        entryCard.classList.remove("lock-shake");
        void entryCard.offsetWidth;
        entryCard.classList.add("lock-shake");

        // Cute heart burst even when locked early!
        const r = entryCard.getBoundingClientRect();
        for (let i = 0; i < 8; i++) {
          spawnTouchHeart(r.left + r.width / 2, r.top + r.height * 0.35, true);
        }
        return;
      }

      // Unlocked!
      entryError.textContent = "";
      entryError.classList.remove("early-msg");
      entryLock.classList.add("unlocked");
      document.body.classList.remove("entry-locked");
      if (typeof launchBurst === "function") launchBurst(7);

      // Start full romantic song smoothly on unlock
      const bgAudio = $("bg-audio");
      const mBtn = $("music-toggle");
      const mLbl = $("music-label");
      if (bgAudio && cfg.musicFile && bgAudio.paused) {
        if (bgAudio.currentTime === 0 && startAt > 0) seekToStart();
        bgAudio.play().then(() => {
          if (mBtn) mBtn.classList.add("playing");
          if (mLbl) mLbl.textContent = `Pause · ${cfg.musicTitle || "Song"}`;
        }).catch(() => {});
      }
      setTimeout(() => {
        showToast(`Happy New Year, ${cfg.herName}! ❤`);
      }, 420);
    });
  }

  const letterBody = $("letter-body");
  cfg.loveLetter.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    letterBody.appendChild(p);
  });

  // ---------- Scroll Progress & Active Nav Pill ----------
  const progressBar = $("scroll-progress");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks
    .map((a) => document.getElementById(a.dataset.section))
    .filter(Boolean);

  function updateScrollUI() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;

    const mid = window.scrollY + window.innerHeight * 0.35;
    let activeId = "";
    for (const sec of sections) {
      if (sec.offsetTop <= mid) activeId = sec.id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.dataset.section === activeId);
    });
  }
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // ---------- New Year Full Lock State ----------
  const targetTime = new Date(cfg.targetDate).getTime();

  function isLockedUntilNewYear() {
    return Boolean(cfg.lockPhotosBeforeNewYear) && Date.now() < targetTime;
  }

  function formatRemainingShort() {
    const diff = Math.max(0, targetTime - Date.now());
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    return `${d}d ${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
  }

  function createLockOverlay() {
    const lock = document.createElement("div");
    lock.className = "lock-overlay";
    lock.innerHTML = `
      <span class="lock-badge" aria-hidden="true">🔒</span>
      <span class="lock-title">Locked till 2027</span>
      <span class="lock-sub">Opens Jan 1 · 12:00 AM</span>
    `;
    return lock;
  }

  function handleLockedClick(el) {
    if (el) {
      el.classList.remove("lock-shake");
      void el.offsetWidth;
      el.classList.add("lock-shake");
    }
    showToast(`Patience, ${cfg.herName}! 🔒 Opens in ${formatRemainingShort()}`);
  }

  function unlockEverything() {
    // Unlock photo cards (deck, masonry, accordion)
    document.querySelectorAll(".photo-locked").forEach((card) => {
      card.classList.remove("photo-locked");
      card.classList.add("photos-unlocked");
      setTimeout(() => {
        const lockEl = card.querySelector(".lock-overlay");
        if (lockEl) lockEl.remove();
      }, 650);
    });
    document.querySelectorAll(".deck-thumb.is-locked").forEach((t) => t.classList.remove("is-locked"));
    document.querySelectorAll(".acc-open-hint").forEach((h) => (h.textContent = "Tap for full view ↗"));

    // Unlock Open-When cards
    document.querySelectorAll(".open-card.is-locked").forEach((card) => {
      card.classList.remove("is-locked");
      const pill = card.querySelector(".card-lock-pill");
      if (pill) pill.remove();
      const cta = card.querySelector(".open-card-cta");
      if (cta) cta.innerHTML = "Tap to open <span>→</span>";
    });

    // Unlock Envelope & Letter button
    const env = $("envelope");
    const envBtn = $("open-letter-btn");
    if (env && env.classList.contains("is-locked")) {
      env.classList.remove("is-locked");
      const seal = env.querySelector(".wax-seal");
      if (seal) seal.textContent = "❤";
    }
    if (envBtn && envBtn.classList.contains("is-locked")) {
      envBtn.classList.remove("is-locked");
      envBtn.innerHTML = `<span>Unseal Letter</span><span aria-hidden="true">💌</span>`;
    }
  }

  // ---------- Render Solo Gallery (Story Scroll + Heart Reveal + 3D Deck + Masonry) ----------
  const storyWrap = $("solo-story-wrap");
  const viewStoryBtn = $("view-story-btn");
  const heartsGallery = $("solo-hearts-wrap");
  const viewHeartsBtn = $("view-hearts-btn");
  const deckStage = $("deck-stage");
  const deckThumbs = $("deck-thumbs");
  const deckCounter = $("deck-counter");
  const deckTitle = $("deck-title");
  const deckNote = $("deck-note");
  const deckPrev = $("deck-prev");
  const deckNext = $("deck-next");
  const deckAutoplayBtn = $("deck-autoplay");
  const deckExpandBtn = $("deck-expand");
  const soloGrid = $("solo-grid");
  const soloDeckWrap = $("solo-deck-wrap");
  const viewDeckBtn = $("view-deck-btn");
  const viewWallBtn = $("view-wall-btn");

  let activeSlide = 0;
  let autoplayTimer = null;
  const totalSolo = cfg.soloPhotos.length;
  const slideEls = [];
  const thumbEls = [];

  function setDeckIndex(nextIdx) {
    activeSlide = ((nextIdx % totalSolo) + totalSolo) % totalSolo;
    slideEls.forEach((el, i) => {
      let diff = i - activeSlide;
      if (diff > totalSolo / 2) diff -= totalSolo;
      if (diff < -totalSolo / 2) diff += totalSolo;

      el.classList.remove("pos-center", "pos-prev-1", "pos-next-1", "pos-prev-2", "pos-next-2", "pos-hidden");
      if (diff === 0) el.classList.add("pos-center");
      else if (diff === -1) el.classList.add("pos-prev-1");
      else if (diff === 1) el.classList.add("pos-next-1");
      else if (diff === -2) el.classList.add("pos-prev-2");
      else if (diff === 2) el.classList.add("pos-next-2");
      else el.classList.add("pos-hidden");
    });

    thumbEls.forEach((btn, i) => {
      const active = i === activeSlide;
      btn.classList.toggle("active", active);
      if (active) btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });

    const item = cfg.soloPhotos[activeSlide];
    deckCounter.textContent = `${String(activeSlide + 1).padStart(2, "0")} / ${String(totalSolo).padStart(2, "0")}`;
    deckTitle.textContent = item.title;
    deckNote.textContent = item.note;
  }

  cfg.soloPhotos.forEach((item, idx) => {
    const locked = isLockedUntilNewYear();

    // 0) Super Romantic Drawn-Heart Reveal node
    const hNode = document.createElement("button");
    hNode.type = "button";
    hNode.className = `heart-node${locked ? " photo-locked" : ""}`;
    hNode.setAttribute("aria-label", `Reveal ${item.title}`);
    hNode.style.setProperty("--h-rot", `${((idx % 5) - 2) * 3.2}deg`);
    hNode.style.setProperty("--bob-dur", `${4.2 + (idx % 4) * 0.7}s`);
    hNode.style.setProperty("--bob-delay", `${-(idx * 0.35).toFixed(2)}s`);

    const shape = document.createElement("div");
    shape.className = "heart-shape";
    if (item.src && item.src.trim() !== "") {
      const hImg = document.createElement("img");
      hImg.className = "heart-photo";
      hImg.src = item.src;
      hImg.alt = item.title || "Solo photo";
      hImg.loading = idx < 12 ? "eager" : "lazy";
      if (item.focus) hImg.style.objectPosition = item.focus;
      shape.appendChild(hImg);
    }
    hNode.appendChild(shape);

    const outlineSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    outlineSvg.setAttribute("viewBox", "0 0 100 100");
    outlineSvg.classList.add("heart-outline");
    outlineSvg.innerHTML = `
      <defs>
        <linearGradient id="hgrad-${idx}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f6d594" />
          <stop offset="55%" stop-color="#ff8fb0" />
          <stop offset="100%" stop-color="#e3b8ff" />
        </linearGradient>
      </defs>
      <path d="M50,92 C47,89 4,60 4,32 C4,14 18,4 32,4 C41,4 47,9 50,16 C53,9 59,4 68,4 C82,4 96,14 96,32 C96,60 53,89 50,92 Z" stroke="url(#hgrad-${idx})" />
    `;
    hNode.appendChild(outlineSvg);

    const cLabel = document.createElement("div");
    cLabel.className = "heart-center-label";
    cLabel.innerHTML = locked
      ? `<strong>🔒</strong><span>2027</span>`
      : `<strong>${String(idx + 1).padStart(2, "0")}</strong><span>hover</span>`;
    hNode.appendChild(cLabel);

    const tip = document.createElement("span");
    tip.className = "heart-tooltip";
    tip.textContent = locked ? "Locked till 2027 🔒" : item.title;
    hNode.appendChild(tip);

    // Desktop hover opens immediately; Mobile tap 1 reveals inside heart, tap 2 opens full view
    hNode.addEventListener("click", () => {
      if (isLockedUntilNewYear()) {
        handleLockedClick(hNode);
        return;
      }
      const isTouch = window.matchMedia("(hover: none)").matches;
      if (isTouch && !hNode.classList.contains("revealed")) {
        document.querySelectorAll(".heart-node.revealed").forEach((n) => n.classList.remove("revealed"));
        hNode.classList.add("revealed");
        return;
      }
      openPhotoModal(item, "solo", idx);
    });
    if (heartsGallery) heartsGallery.appendChild(hNode);

    // 1) Deck slide
    const slide = document.createElement("article");
    slide.className = `deck-slide${locked ? " photo-locked" : ""}`;
    slide.setAttribute("role", "button");
    slide.setAttribute("tabindex", "0");
    slide.setAttribute("aria-label", item.title);

    if (item.src && item.src.trim() !== "") {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.title || "Solo photo";
      img.loading = idx < 4 ? "eager" : "lazy";
      slide.appendChild(img);
    } else {
      slide.appendChild(createPlaceholderEl("solo", idx, item.date || item.title));
    }

    const badge = document.createElement("span");
    badge.className = "slide-badge";
    badge.textContent = item.date || `Solo #${String(idx + 1).padStart(2, "0")}`;
    slide.appendChild(badge);
    if (locked) slide.appendChild(createLockOverlay());

    slide.addEventListener("click", () => {
      if (idx !== activeSlide) {
        setDeckIndex(idx);
        return;
      }
      if (isLockedUntilNewYear()) {
        handleLockedClick(slide);
        return;
      }
      openPhotoModal(item, "solo", idx);
    });
    deckStage.appendChild(slide);
    slideEls.push(slide);

    // 2) Thumbnail strip item
    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = `deck-thumb${locked ? " is-locked" : ""}`;
    thumb.setAttribute("aria-label", `Jump to ${item.title}`);
    if (item.src && item.src.trim() !== "") {
      const tImg = document.createElement("img");
      tImg.src = item.src;
      tImg.alt = "";
      tImg.loading = "lazy";
      thumb.appendChild(tImg);
    }
    thumb.addEventListener("click", () => setDeckIndex(idx));
    deckThumbs.appendChild(thumb);
    thumbEls.push(thumb);

    // 3) Masonry wall item
    const mItem = document.createElement("article");
    mItem.className = `masonry-item${locked ? " photo-locked" : ""}`;
    mItem.setAttribute("role", "button");
    mItem.setAttribute("tabindex", "0");
    if (item.src && item.src.trim() !== "") {
      const mImg = document.createElement("img");
      mImg.src = item.src;
      mImg.alt = item.title || "Solo photo";
      mImg.loading = "lazy";
      mItem.appendChild(mImg);
    } else {
      mItem.appendChild(createPlaceholderEl("solo", idx, item.date || item.title));
    }
    const mCap = document.createElement("div");
    mCap.className = "masonry-cap";
    mCap.innerHTML = `<strong>${item.title}</strong><span>${item.date || `#${idx + 1}`}</span>`;
    mItem.appendChild(mCap);
    if (locked) mItem.appendChild(createLockOverlay());

    mItem.addEventListener("click", () => {
      if (isLockedUntilNewYear()) {
        handleLockedClick(mItem);
        return;
      }
      openPhotoModal(item, "solo", idx);
    });
    soloGrid.appendChild(mItem);
  });

  if (totalSolo > 0) setDeckIndex(0);

  deckPrev.addEventListener("click", () => setDeckIndex(activeSlide - 1));
  deckNext.addEventListener("click", () => setDeckIndex(activeSlide + 1));

  deckExpandBtn.addEventListener("click", () => {
    const item = cfg.soloPhotos[activeSlide];
    if (isLockedUntilNewYear()) {
      handleLockedClick(slideEls[activeSlide]);
      return;
    }
    openPhotoModal(item, "solo", activeSlide);
  });

  // Auto slideshow toggle
  deckAutoplayBtn.addEventListener("click", () => {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
      $("autoplay-icon").textContent = "▶";
      $("autoplay-label").textContent = "Auto Slideshow";
    } else {
      autoplayTimer = setInterval(() => setDeckIndex(activeSlide + 1), 2800);
      $("autoplay-icon").textContent = "❚❚";
      $("autoplay-label").textContent = "Pause Slideshow";
    }
  });

  // Touch swipe on the deck stage
  let swipeStartX = 0;
  deckStage.addEventListener("touchstart", (e) => {
    swipeStartX = e.touches[0].clientX;
  }, { passive: true });
  deckStage.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - swipeStartX;
    if (Math.abs(dx) > 40) {
      setDeckIndex(activeSlide + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });

  // Build alternating Romantic Story Scroll (1 or 2 photos per row, different style every time!)
  if (storyWrap) {
    const sweetFooters = [
      "Always you, Anjali ♡",
      "My favorite moment of 2026 ✨",
      "Cannot wait for our 2027 💕",
      "Forever my safe place ❤",
      "You make everything brighter 🌸"
    ];
    let i = 0;
    let blockIdx = 0;
    const total = cfg.soloPhotos.length;

    const attachOpen = (el, item, photoIdx) => {
      el.addEventListener("click", () => {
        if (isLockedUntilNewYear()) {
          handleLockedClick(el);
          return;
        }
        openPhotoModal(item, "solo", photoIdx);
      });
    };

    const makeMediaImg = (item, idx) => {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.title || "Solo photo";
      img.loading = idx < 4 ? "eager" : "lazy";
      if (item.focus) img.style.objectPosition = item.focus;
      return img;
    };

    while (i < total) {
      const pattern = blockIdx % 5;
      const locked = isLockedUntilNewYear();

      // Pattern 2: Dual overlapping pair (2 photos!)
      if (pattern === 2 && i + 1 < total) {
        const a = cfg.soloPhotos[i];
        const b = cfg.soloPhotos[i + 1];
        const row = document.createElement("div");
        row.className = "story-row story-pair";

        const stage = document.createElement("div");
        stage.className = "pair-stage";

        [
          { item: a, idx: i },
          { item: b, idx: i + 1 }
        ].forEach(({ item, idx }) => {
          const card = document.createElement("div");
          card.className = `story-card${locked ? " photo-locked" : ""}`;
          card.appendChild(makeMediaImg(item, idx));
          if (locked) card.appendChild(createLockOverlay());
          attachOpen(card, item, idx);
          stage.appendChild(card);
        });

        const text = document.createElement("div");
        text.className = "story-text";
        text.innerHTML = `
          <span class="story-num">${String(i + 1).padStart(2, "0")} &amp; ${String(i + 2).padStart(2, "0")} · Two Favorites</span>
          <h3 class="story-heading">${a.title} &amp; ${b.title}</h3>
          <p class="story-copy">${a.note} ${b.note}</p>
          <span class="story-hand">${sweetFooters[blockIdx % sweetFooters.length]}</span>
        `;

        row.appendChild(stage);
        row.appendChild(text);
        storyWrap.appendChild(row);
        i += 2;
      } else {
        const item = cfg.soloPhotos[i];
        const row = document.createElement("div");
        const isFlip = pattern === 1 || pattern === 3;
        let variantClass = "story-polaroid";
        if (pattern === 1) variantClass = "story-arch";
        else if (pattern === 3) variantClass = "story-spotlight";
        else if (pattern === 4) variantClass = "story-heart-row";

        row.className = `story-row ${variantClass}${isFlip ? " story-flip" : ""}`;

        const mediaWrap = document.createElement("div");
        mediaWrap.className = "story-media";

        if (pattern === 4) {
          // Heart-shaped photo frame!
          const hWrap = document.createElement("div");
          hWrap.className = `heart-frame-wrap${locked ? " photo-locked" : ""}`;
          const clip = document.createElement("div");
          clip.className = "story-heart-clip";
          clip.appendChild(makeMediaImg(item, i));
          hWrap.appendChild(clip);

          const outline = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          outline.setAttribute("viewBox", "0 0 100 100");
          outline.classList.add("heart-outline");
          outline.innerHTML = `
            <defs>
              <linearGradient id="sgrad-${i}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f6d594" />
                <stop offset="55%" stop-color="#ff8fb0" />
                <stop offset="100%" stop-color="#e3b8ff" />
              </linearGradient>
            </defs>
            <path d="M50,92 C47,89 4,60 4,32 C4,14 18,4 32,4 C41,4 47,9 50,16 C53,9 59,4 68,4 C82,4 96,14 96,32 C96,60 53,89 50,92 Z" fill="none" stroke="url(#sgrad-${i})" stroke-width="2.6" />
          `;
          hWrap.appendChild(outline);
          if (locked) hWrap.appendChild(createLockOverlay());
          attachOpen(hWrap, item, i);
          mediaWrap.appendChild(hWrap);
        } else {
          const card = document.createElement("div");
          card.className = `story-card${locked ? " photo-locked" : ""}`;
          card.appendChild(makeMediaImg(item, i));
          if (pattern === 0) {
            const pCap = document.createElement("span");
            pCap.className = "story-polaroid-cap";
            pCap.textContent = item.date || `#${i + 1}`;
            card.appendChild(pCap);
          }
          if (locked) card.appendChild(createLockOverlay());
          attachOpen(card, item, i);
          mediaWrap.appendChild(card);
        }

        const text = document.createElement("div");
        text.className = "story-text";
        text.innerHTML = `
          <span class="story-num">${item.date || `Moment #${String(i + 1).padStart(2, "0")}`}</span>
          <h3 class="story-heading">${item.title}</h3>
          <p class="story-copy">${item.note}</p>
          <span class="story-hand">${sweetFooters[blockIdx % sweetFooters.length]}</span>
        `;

        row.appendChild(mediaWrap);
        row.appendChild(text);
        storyWrap.appendChild(row);
        i += 1;
      }
      blockIdx++;
    }
  }

  // View Switcher (Story Scroll / Heart Reveal / 3D Deck / Masonry Wall)
  function switchSoloView(mode) {
    viewStoryBtn.classList.toggle("active", mode === "story");
    viewHeartsBtn.classList.toggle("active", mode === "hearts");
    viewDeckBtn.classList.toggle("active", mode === "deck");
    viewWallBtn.classList.toggle("active", mode === "wall");
    storyWrap.classList.toggle("is-hidden", mode !== "story");
    heartsGallery.classList.toggle("is-hidden", mode !== "hearts");
    soloDeckWrap.classList.toggle("is-hidden", mode !== "deck");
    soloGrid.classList.toggle("is-hidden", mode !== "wall");
  }
  viewStoryBtn.addEventListener("click", () => switchSoloView("story"));
  viewHeartsBtn.addEventListener("click", () => switchSoloView("hearts"));
  viewDeckBtn.addEventListener("click", () => switchSoloView("deck"));
  viewWallBtn.addEventListener("click", () => switchSoloView("wall"));

  // Keyboard arrow navigation when no modal is open
  document.addEventListener("keydown", (e) => {
    if (document.body.classList.contains("entry-locked")) return;
    if (document.querySelector(".modal.open")) return;
    if (e.key === "ArrowLeft") setDeckIndex(activeSlide - 1);
    if (e.key === "ArrowRight") setDeckIndex(activeSlide + 1);
  });

  // ---------- Render Us Together: Fairy-Light Love Timeline ----------
  const togetherGrid = $("together-grid");
  const tlTilts = [-2.4, 2.1, -1.8, 2.4, -2.1, 1.9, -1.5];

  cfg.togetherPhotos.forEach((item, idx) => {
    const locked = isLockedUntilNewYear();
    const isRight = idx % 2 === 1;

    const row = document.createElement("article");
    row.className = `tl-item${isRight ? " right" : ""}`;

    const cardWrap = document.createElement("div");
    cardWrap.className = "tl-card-wrap";

    const polaroid = document.createElement("div");
    polaroid.className = `tl-polaroid${locked ? " photo-locked" : ""}`;
    polaroid.style.setProperty("--tl-tilt", `${tlTilts[idx % tlTilts.length]}deg`);
    polaroid.setAttribute("role", "button");
    polaroid.setAttribute("tabindex", "0");
    polaroid.setAttribute("aria-label", item.title);

    const photoBox = document.createElement("div");
    photoBox.className = "tl-photo-box";
    if (item.src && item.src.trim() !== "") {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.title || "Couple photo";
      img.loading = "lazy";
      if (item.focus) img.style.objectPosition = item.focus;
      photoBox.appendChild(img);
    } else {
      photoBox.appendChild(createPlaceholderEl("us", idx, item.date || item.title));
    }
    if (locked) photoBox.appendChild(createLockOverlay());

    const foot = document.createElement("div");
    foot.className = "tl-polaroid-foot";
    foot.innerHTML = `
      <span class="tl-polaroid-cap">${item.date || `Us #0${idx + 1}`}</span>
      <span class="tl-polaroid-open">${locked ? "Locked 🔒" : "Full View ↗"}</span>
    `;

    polaroid.appendChild(photoBox);
    polaroid.appendChild(foot);
    cardWrap.appendChild(polaroid);

    const open = () => {
      if (isLockedUntilNewYear()) {
        handleLockedClick(polaroid);
        return;
      }
      openPhotoModal(item, "us", idx);
    };
    polaroid.addEventListener("click", open);
    polaroid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });

    const node = document.createElement("div");
    node.className = "tl-node";
    node.setAttribute("aria-hidden", "true");
    node.textContent = "❤";

    const story = document.createElement("div");
    story.className = "tl-story";
    story.innerHTML = `
      <span class="tl-tag">Memory ${String(idx + 1).padStart(2, "0")} · You &amp; Me</span>
      <h3 class="tl-title">${item.title}</h3>
      <p class="tl-note">${item.note}</p>
    `;

    row.appendChild(cardWrap);
    row.appendChild(node);
    row.appendChild(story);
    togetherGrid.appendChild(row);
  });

  // ---------- Render Open When Spotlight Cards ----------
  const cardsGrid = $("cards-grid");
  cfg.openWhenCards.forEach((note) => {
    const locked = isLockedUntilNewYear();
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `open-card reveal${locked ? " is-locked" : ""}`;
    btn.innerHTML = `
      ${locked ? '<span class="card-lock-pill" aria-hidden="true">🔒</span>' : ""}
      <span class="open-card-emoji" aria-hidden="true">${note.emoji}</span>
      <span class="open-card-label">${note.label}</span>
      <span class="open-card-cta">${locked ? "Locked till 2027 🔒" : "Tap to open <span>→</span>"}</span>
    `;

    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      btn.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      btn.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });

    btn.addEventListener("click", () => {
      if (isLockedUntilNewYear()) {
        handleLockedClick(btn);
        return;
      }
      $("note-modal-emoji").textContent = note.emoji;
      $("note-modal-title").textContent = note.title;
      $("note-modal-body").textContent = note.body;
      openModal("note-modal");
    });

    cardsGrid.appendChild(btn);
  });

  // ---------- Modal System ----------
  function openModal(id) {
    if (isLockedUntilNewYear()) {
      handleLockedClick();
      return;
    }
    const modal = $(id);
    if (!modal) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const modal = $(id);
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".modal.open")) {
      document.body.style.overflow = "";
    }
  }

  function openPhotoModal(item, type, index) {
    if (isLockedUntilNewYear()) {
      handleLockedClick();
      return;
    }
    const media = $("photo-modal-media");
    populateMediaFrame(media, item, type, index);
    $("photo-modal-tag").textContent = type === "solo" ? `Just You · ${item.date}` : `You & Me · ${item.date}`;
    $("photo-modal-title").textContent = item.title;
    $("photo-modal-note").textContent = item.note;
    openModal("photo-modal");
  }

  document.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", () => closeModal(el.getAttribute("data-close")));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal.open").forEach((m) => closeModal(m.id));
    }
  });

  // ---------- Interactive Envelope / Letter ----------
  const envelope = $("envelope");
  const openLetterBtn = $("open-letter-btn");

  if (isLockedUntilNewYear()) {
    envelope.classList.add("is-locked");
    const seal = envelope.querySelector(".wax-seal");
    if (seal) seal.textContent = "🔒";
    openLetterBtn.classList.add("is-locked");
    openLetterBtn.innerHTML = `<span>Locked till 2027</span><span aria-hidden="true">🔒</span>`;
  }

  function openEnvelopeAndLetter() {
    if (isLockedUntilNewYear()) {
      handleLockedClick(envelope);
      return;
    }
    envelope.classList.add("open");
    envelope.setAttribute("aria-expanded", "true");
    setTimeout(() => {
      openModal("letter-modal");
      launchBurst(6);
    }, 520);
  }

  envelope.addEventListener("click", openEnvelopeAndLetter);
  envelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelopeAndLetter();
    }
  });
  openLetterBtn.addEventListener("click", openEnvelopeAndLetter);

  // ---------- Music Toggle ----------
  const musicBtn = $("music-toggle");
  const musicLabel = $("music-label");
  const audio = $("bg-audio");
  const songName = (cfg.musicTitle && cfg.musicTitle.trim()) || "Song";
  const startAt = Number(cfg.musicStartTime) || 0;

  function seekToStart() {
    if (startAt > 0 && audio.duration && startAt < audio.duration) {
      audio.currentTime = startAt;
    }
  }

  if (cfg.musicFile && cfg.musicFile.trim() !== "") {
    audio.src = cfg.musicFile;
    musicLabel.textContent = songName;
    audio.addEventListener("loadedmetadata", seekToStart, { once: true });
    audio.addEventListener("ended", () => {
      seekToStart();
      audio.play().catch(() => {});
    });
  }

  musicBtn.addEventListener("click", async () => {
    if (!cfg.musicFile || cfg.musicFile.trim() === "") {
      showToast("Song not added yet — add an MP3 path in config.js ♫");
      return;
    }
    try {
      if (audio.paused) {
        if (audio.currentTime === 0 && startAt > 0) seekToStart();
        await audio.play();
        musicBtn.classList.add("playing");
        musicLabel.textContent = `Pause · ${songName}`;
        showToast(`Now playing: ${songName} ♫`);
      } else {
        audio.pause();
        musicBtn.classList.remove("playing");
        musicLabel.textContent = songName;
      }
    } catch {
      showToast("Tap again to play song ♫");
    }
  });

  // ---------- Countdown to New Year 2027 ----------
  let celebratedMidnight = false;
  let lastSec = null;

  function pad(n) {
    return String(Math.max(0, n)).padStart(2, "0");
  }

  function updateCountdown() {
    const now = Date.now();
    const diff = targetTime - now;

    if (diff <= 0) {
      $("days").textContent = "00";
      $("hours").textContent = "00";
      $("minutes").textContent = "00";
      $("seconds").textContent = "00";
      $("countdown-note").textContent = "Welcome to 2027 — Happy New Year! 🎆";
      unlockEverything();
      if (!celebratedMidnight) {
        celebratedMidnight = true;
        launchBurst(9);
      }
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    $("days").textContent = pad(days);
    $("hours").textContent = pad(hours);
    $("minutes").textContent = pad(minutes);

    const secEl = $("seconds");
    secEl.textContent = pad(seconds);
    if (lastSec !== null && lastSec !== seconds) {
      secEl.classList.add("tick");
      setTimeout(() => secEl.classList.remove("tick"), 180);
    }
    lastSec = seconds;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ---------- Scroll Reveal ----------
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // ---------- Twinkling Starfield + Subtle Shooting Stars ----------
  const starsCanvas = $("stars-canvas");
  const sCtx = starsCanvas.getContext("2d");
  let stars = [];
  let shootingStars = [];

  function resizeStars() {
    starsCanvas.width = window.innerWidth;
    starsCanvas.height = window.innerHeight;
    const count = Math.min(140, Math.floor((window.innerWidth * window.innerHeight) / 9000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * starsCanvas.width,
      y: Math.random() * starsCanvas.height,
      r: Math.random() * 1.5 + 0.3,
      baseAlpha: Math.random() * 0.65 + 0.18,
      speed: Math.random() * 0.015 + 0.005,
      phase: Math.random() * Math.PI * 2
    }));
  }

  function maybeSpawnShootingStar() {
    if (shootingStars.length < 1 && Math.random() < 0.004) {
      shootingStars.push({
        x: Math.random() * starsCanvas.width * 0.75,
        y: Math.random() * starsCanvas.height * 0.35,
        vx: 7 + Math.random() * 4,
        vy: 3.5 + Math.random() * 2.5,
        len: 70 + Math.random() * 55,
        alpha: 0.85
      });
    }
  }

  function animateStars() {
    sCtx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);

    for (const st of stars) {
      st.phase += st.speed;
      const alpha = st.baseAlpha + Math.sin(st.phase) * 0.25;
      sCtx.beginPath();
      sCtx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      sCtx.fillStyle = `rgba(255, 240, 212, ${Math.max(0.08, Math.min(1, alpha))})`;
      sCtx.fill();
    }

    maybeSpawnShootingStar();
    shootingStars = shootingStars.filter((ss) => ss.alpha > 0.02);
    for (const ss of shootingStars) {
      ss.x += ss.vx;
      ss.y += ss.vy;
      ss.alpha -= 0.014;

      const grad = sCtx.createLinearGradient(ss.x, ss.y, ss.x - ss.vx * 8, ss.y - ss.vy * 8);
      grad.addColorStop(0, `rgba(255, 241, 207, ${ss.alpha})`);
      grad.addColorStop(1, "rgba(255, 241, 207, 0)");

      sCtx.beginPath();
      sCtx.moveTo(ss.x, ss.y);
      sCtx.lineTo(ss.x - ss.vx * 8, ss.y - ss.vy * 8);
      sCtx.strokeStyle = grad;
      sCtx.lineWidth = 1.6;
      sCtx.stroke();
    }

    requestAnimationFrame(animateStars);
  }

  resizeStars();
  animateStars();

  // ---------- Fireworks Canvas ----------
  const fwCanvas = $("fireworks-canvas");
  const fCtx = fwCanvas.getContext("2d");
  let particles = [];
  const palette = ["#f6d594", "#f3a9ba", "#fff0c8", "#ffb3c6", "#cbb9ff", "#ffffff"];

  function resizeFireworks() {
    fwCanvas.width = window.innerWidth;
    fwCanvas.height = window.innerHeight;
  }

  function spawnFirework(x, y) {
    const count = 48 + Math.floor(Math.random() * 24);
    const color = palette[Math.floor(Math.random() * palette.length)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
      const speed = Math.random() * 4.6 + 1.4;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: Math.random() * 0.013 + 0.011,
        size: Math.random() * 2.5 + 1.1,
        color
      });
    }
  }

  function launchBurst(count = 6) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const x = fwCanvas.width * (0.15 + Math.random() * 0.7);
        const y = fwCanvas.height * (0.14 + Math.random() * 0.42);
        spawnFirework(x, y);
      }, i * 230);
    }
  }

  function animateFireworks() {
    fCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
    particles = particles.filter((p) => p.alpha > 0.02);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.044;
      p.vx *= 0.985;
      p.alpha -= p.decay;

      fCtx.save();
      fCtx.globalAlpha = Math.max(0, p.alpha);
      fCtx.beginPath();
      fCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      fCtx.fillStyle = p.color;
      fCtx.shadowBlur = 12;
      fCtx.shadowColor = p.color;
      fCtx.fill();
      fCtx.restore();
    }
    requestAnimationFrame(animateFireworks);
  }

  resizeFireworks();
  animateFireworks();

  $("celebrate-btn").addEventListener("click", () => launchBurst(7));

  window.addEventListener("resize", () => {
    resizeStars();
    resizeFireworks();
  });
})();
