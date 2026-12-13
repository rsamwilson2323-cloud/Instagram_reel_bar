(() => {
  // Prevent running duplicate instances
  if (window.__igReelControlsActive) {
    console.log("Instagram Reel controls are already active!");
    return;
  }
  window.__igReelControlsActive = true;

  let currentSpeed = 1;

  // Format seconds into M:SS
  const formatTime = (sec) => {
    if (!isFinite(sec) || isNaN(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // Find the currently visible video in the viewport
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

  // Create floating bottom bar
  const bar = document.createElement("div");
  Object.assign(bar.style, {
    position: "fixed",
    bottom: "14px",
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: "999999",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "rgba(18, 18, 18, 0.85)",
    backdropFilter: "blur(8px)",
    padding: "8px 14px",
    borderRadius: "24px",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    color: "#fff",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    fontSize: "12px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.5)",
    userSelect: "none",
  });

  // Time display
  const timeLabel = document.createElement("span");
  timeLabel.textContent = "0:00 / 0:00";
  timeLabel.style.minWidth = "72px";
  timeLabel.style.fontVariantNumeric = "tabular-nums";

  // Seek slider (scrubber)
  const slider = document.createElement("input");
  slider.type = "range";
  slider.min = "0";
  slider.max = "100";
  slider.step = "0.1";
  slider.value = "0";
  Object.assign(slider.style, {
    width: "160px",
    cursor: "pointer",
    accentColor: "#ff3040",
    height: "4px",
  });

  // Speed toggle button (1x -> 2x -> 4x)
  const speedBtn = document.createElement("button");
  speedBtn.textContent = "1x";
  Object.assign(speedBtn.style, {
    background: "#262626",
    color: "#fff",
    border: "1px solid rgba(255,255,255,0.25)",
    borderRadius: "12px",
    padding: "3px 9px",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer",
    minWidth: "38px",
  });

  // Cycle speeds on click
  speedBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    currentSpeed = currentSpeed === 1 ? 2 : currentSpeed === 2 ? 4 : 1;
    speedBtn.textContent = `${currentSpeed}x`;
    speedBtn.style.background = currentSpeed === 1 ? "#262626" : "#0095f6";
    const vid = getActiveVideo();
    if (vid) vid.playbackRate = currentSpeed;
  });

  // Handle manual scrubbing
  let isDragging = false;
  slider.addEventListener("mousedown", () => (isDragging = true));
  slider.addEventListener("mouseup", () => (isDragging = false));
  slider.addEventListener("input", (e) => {
    e.stopPropagation();
    const vid = getActiveVideo();
    if (vid && vid.duration) {
      vid.currentTime = (parseFloat(slider.value) / 100) * vid.duration;
      timeLabel.textContent = `${formatTime(vid.currentTime)} / ${formatTime(vid.duration)}`;
    }
  });

  // Prevent clicks on the bar from pausing/muting the Reel underneath
  bar.addEventListener("click", (e) => e.stopPropagation());

  bar.appendChild(timeLabel);
  bar.appendChild(slider);
  bar.appendChild(speedBtn);
  document.body.appendChild(bar);

  // Sync UI and playback speed with whichever Reel is currently on screen
  setInterval(() => {
    const vid = getActiveVideo();
    if (!vid) {
      bar.style.display = "none";
      return;
    }

    bar.style.display = "flex";

    // Keep chosen speed applied when scrolling to a new Reel
    if (vid.playbackRate !== currentSpeed) {
      vid.playbackRate = currentSpeed;
    }

    if (!isDragging && vid.duration) {
      slider.value = ((vid.currentTime / vid.duration) * 100).toString();
      timeLabel.textContent = `${formatTime(vid.currentTime)} / ${formatTime(vid.duration)}`;
    }
  }, 150);

  console.log("✅ Instagram Reel controls loaded!");
})();