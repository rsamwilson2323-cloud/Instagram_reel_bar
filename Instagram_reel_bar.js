(() => {
  if (window.__igReelControlsActive) {
    console.log("insta_reel_bar is already active!");
    return;
  }
  window.__igReelControlsActive = true;

  // ---- Hide Instagram's noisy console errors (added) ----
  const noisePatterns = [
    /Permissions-Policy/i,
    /Permissions policy violation/i,
    /gateway\.instagram\.com/i,
    /TRANSPORT_ESTABLISHMENT_TIMEOUT/i,
    /ErrorUtils/i,
    /lightspeed stream/i,
  ];
  const quiet = (orig) => (...args) => {
    let text = "";
    try {
      text = args
        .map((a) => (typeof a === "string" ? a : (a && a.message) || String(a)))
        .join(" ");
    } catch (_) {}
    if (noisePatterns.some((re) => re.test(text))) return;
    orig.apply(console, args);
  };
  console.error = quiet(console.error);
  console.warn = quiet(console.warn);
  // ---- end of added block ----

  let currentSpeed = 1;
  let isCollapsed = false;

  const formatTime = (sec) => {
    if (!isFinite(sec) || isNaN(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const getActiveVideo = () => {
    const videos = Array.from(document.querySelectorAll("video"));
    let bestVideo = null;
    let maxVisible = 0;

    for (const v of videos) {
      const rect = v.getBoundingClientRect();
      const visibleHeight = Math.max(
        0,
        Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0)
      );
      if (visibleHeight > maxVisible && rect.width > 150) {
        maxVisible = visibleHeight;
        bestVideo = v;
      }
    }
    return bestVideo;
  };

  const safeSetTime = (vid, targetTime) => {
    if (!vid || !isFinite(vid.duration) || vid.duration <= 0) return;
    const clamped = Math.max(0, Math.min(vid.duration - 0.1, targetTime));
    try {
      vid.currentTime = clamped;
    } catch (_) {}
  };

  const safeSetSpeed = (vid, rate) => {
    if (!vid) return;
    try {
      if (vid.playbackRate !== rate) vid.playbackRate = rate;
    } catch (_) {}
  };

  const makeBtn = (label, minWidth = "34px") => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = label;
    Object.assign(btn.style, {
      background: "#262626",
      color: "#fff",
      border: "1px solid rgba(255,255,255,0.25)",
      borderRadius: "10px",
      padding: "3px 8px",
      fontSize: "12px",
      fontWeight: "600",
      cursor: "pointer",
      minWidth,
      lineHeight: "1.2",
    });
    return btn;
  };

  const bar = document.createElement("div");
  bar.id = "insta_reel_bar";
  Object.assign(bar.style, {
    position: "fixed",
    bottom: "14px",
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: "999999",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    background: "rgba(18, 18, 18, 0.88)",
    backdropFilter: "blur(8px)",
    padding: "7px 12px",
    borderRadius: "24px",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    color: "#fff",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    fontSize: "12px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.5)",
    userSelect: "none",
  });

  const controlsWrap = document.createElement("div");
  Object.assign(controlsWrap.style, {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  });

  const playBtn = makeBtn("⏸", "32px");
  const backBtn = makeBtn("-5s", "36px");
  const fwdBtn = makeBtn("+5s", "36px");
  const muteBtn = makeBtn("🔊", "32px");
  const speedBtn = makeBtn("1x", "38px");
  const toggleBarBtn = makeBtn("—", "28px");

  const timeLabel = document.createElement("span");
  timeLabel.textContent = "0:00 / 0:00";
  timeLabel.style.minWidth = "70px";
  timeLabel.style.fontVariantNumeric = "tabular-nums";
  timeLabel.style.marginLeft = "2px";

  const slider = document.createElement("input");
  slider.type = "range";
  slider.min = "0";
  slider.max = "100";
  slider.step = "0.1";
  slider.value = "0";
  Object.assign(slider.style, {
    width: "140px",
    cursor: "pointer",
    accentColor: "#ff3040",
    height: "4px",
  });

  // Finds Instagram's own mute/unmute button near the given video
  const findNativeMuteBtn = (vid) => {
    let node = vid.parentElement;
    for (let i = 0; i < 8 && node; i++, node = node.parentElement) {
      const candidates = node.querySelectorAll(
        '[aria-label*="udio" i], [aria-label*="mute" i], [aria-label*="sound" i]'
      );
      for (const el of candidates) {
        if (bar.contains(el)) continue;
        return el.closest('button, [role="button"]') || el;
      }
    }
    return null;
  };

  playBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const vid = getActiveVideo();
    if (!vid) return;
    if (vid.paused) {
      const p = vid.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } else {
      vid.pause();
    }
  });

  backBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    safeSetTime(getActiveVideo(), (getActiveVideo()?.currentTime || 0) - 5);
  });

  fwdBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    safeSetTime(getActiveVideo(), (getActiveVideo()?.currentTime || 0) + 5);
  });

  muteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const vid = getActiveVideo();
    if (!vid) return;

    const before = vid.muted;
    const nativeBtn = findNativeMuteBtn(vid);

    if (nativeBtn) {
      // Click Instagram's own button so its icon and the real sound stay in sync
      try {
        nativeBtn.click();
      } catch (_) {}
      // If Instagram didn't change the state, fall back to setting it directly
      setTimeout(() => {
        if (vid.muted === before) vid.muted = !before;
        muteBtn.textContent = vid.muted ? "🔇" : "🔊";
      }, 150);
    } else {
      vid.muted = !before;
      muteBtn.textContent = vid.muted ? "🔇" : "🔊";
    }
  });

  speedBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    currentSpeed = currentSpeed === 1 ? 2 : currentSpeed === 2 ? 4 : 1;
    speedBtn.textContent = `${currentSpeed}x`;
    speedBtn.style.background = currentSpeed === 1 ? "#262626" : "#0095f6";
    safeSetSpeed(getActiveVideo(), currentSpeed);
  });

  toggleBarBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    isCollapsed = !isCollapsed;
    controlsWrap.style.display = isCollapsed ? "none" : "flex";
    toggleBarBtn.textContent = isCollapsed ? "+" : "—";
  });

  let isDragging = false;
  slider.addEventListener("mousedown", () => (isDragging = true));
  slider.addEventListener("mouseup", () => (isDragging = false));
  slider.addEventListener("input", (e) => {
    e.stopPropagation();
    const vid = getActiveVideo();
    if (vid && isFinite(vid.duration) && vid.duration > 0) {
      const target = (parseFloat(slider.value) / 100) * vid.duration;
      safeSetTime(vid, target);
      timeLabel.textContent = `${formatTime(target)} / ${formatTime(vid.duration)}`;
    }
  });

  bar.addEventListener("click", (e) => e.stopPropagation());

  controlsWrap.appendChild(playBtn);
  controlsWrap.appendChild(backBtn);
  controlsWrap.appendChild(fwdBtn);
  controlsWrap.appendChild(timeLabel);
  controlsWrap.appendChild(slider);
  controlsWrap.appendChild(muteBtn);
  controlsWrap.appendChild(speedBtn);

  bar.appendChild(controlsWrap);
  bar.appendChild(toggleBarBtn);
  document.body.appendChild(bar);

  setInterval(() => {
    const vid = getActiveVideo();
    if (!vid) {
      bar.style.display = "none";
      return;
    }

    bar.style.display = "flex";
    safeSetSpeed(vid, currentSpeed);

    playBtn.textContent = vid.paused ? "▶" : "⏸";
    muteBtn.textContent = vid.muted ? "🔇" : "🔊";

    if (!isDragging && isFinite(vid.duration) && vid.duration > 0) {
      slider.value = ((vid.currentTime / vid.duration) * 100).toString();
      timeLabel.textContent = `${formatTime(vid.currentTime)} / ${formatTime(vid.duration)}`;
    }
  }, 200);

  console.log("✅ insta_reel_bar loaded safely!");
})();
