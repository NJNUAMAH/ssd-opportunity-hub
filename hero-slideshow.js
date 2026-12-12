(function () {
  "use strict";

  const TRANSITIONS = ["wind", "gallery", "bind", "curtain"];
  const INTERVAL_MS = 6500;
  const DURATION_MS = 1150;

  // Existing hero images + conferences-workshops, proposal, and iphc
  const SLIDES = [
    { src: "./images/campus-uesd.jpeg", alt: "UESD campus" },
    { src: "./images/ssd-scholar-guide.jpg", alt: "SSD scholar guidance" },
    { src: "./images/conferences-workshops.jpg", alt: "Conferences and workshops" },
    { src: "./images/proposal.jpg", alt: "Research and project proposal" },
    { src: "./images/iphc.jpg", alt: "IPHC forum" }
  ];

  let layers = [];
  let activeLayerIdx = 0;
  let currentSlideIdx = 0;
  let transitionStep = 0;
  let timerId = null;
  let settleTimerId = null;
  let isTransitioning = false;
  let queuedTargetIdx = null;
  const readySet = new Set();

  function injectStyles() {
    if (document.getElementById("ssdHeroSlideshowStyles")) return;
    const style = document.createElement("style");
    style.id = "ssdHeroSlideshowStyles";
    style.textContent = `
      #heroBg {
        position: absolute;
        inset: 0;
        overflow: hidden;
        background-color: #0b3b28;
        background-image: url("./images/campus-uesd.jpeg");
        background-size: cover;
        background-position: center;
      }
      #heroBg .hero-slide-layer {
        position: absolute;
        inset: 0;
        background-size: cover;
        background-position: center;
        will-change: transform, opacity, clip-path, filter;
        pointer-events: none;
        opacity: 0;
        z-index: 1;
      }
      #heroBg .hero-slide-layer.is-base {
        opacity: 1;
        z-index: 1;
      }
      #heroBg .hero-slide-layer.is-incoming {
        opacity: 1;
        z-index: 2;
      }
      @keyframes heroWindIn {
        0% {
          opacity: 0;
          transform: translateX(7%) scale(1.08) skewX(-3deg);
          filter: blur(6px);
        }
        100% {
          opacity: 1;
          transform: translateX(0) scale(1) skewX(0deg);
          filter: blur(0);
        }
      }
      @keyframes heroGalleryIn {
        0% {
          opacity: 0;
          transform: scale(0.92) translateY(18px);
          filter: saturate(0.75);
        }
        100% {
          opacity: 1;
          transform: scale(1) translateY(0);
          filter: saturate(1);
        }
      }
      @keyframes heroBindIn {
        0% {
          opacity: 0.25;
          clip-path: inset(0 50% 0 50%);
          transform: scale(1.04);
        }
        100% {
          opacity: 1;
          clip-path: inset(0 0 0 0);
          transform: scale(1);
        }
      }
      @keyframes heroCurtainIn {
        0% {
          opacity: 0.4;
          clip-path: inset(0 0 100% 0);
          transform: scale(1.03);
        }
        100% {
          opacity: 1;
          clip-path: inset(0 0 0 0);
          transform: scale(1);
        }
      }
      #heroBg .hero-slide-layer.anim-wind {
        animation: heroWindIn ${DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      #heroBg .hero-slide-layer.anim-gallery {
        animation: heroGalleryIn ${DURATION_MS}ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      #heroBg .hero-slide-layer.anim-bind {
        animation: heroBindIn ${DURATION_MS}ms cubic-bezier(0.25, 1, 0.5, 1) forwards;
      }
      #heroBg .hero-slide-layer.anim-curtain {
        animation: heroCurtainIn ${DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
    `;
    document.head.appendChild(style);
  }

  function preloadSlide(slide) {
    return new Promise((resolve) => {
      if (readySet.has(slide.src)) {
        resolve(slide.src);
        return;
      }
      const img = new Image();
      img.onload = async () => {
        if (typeof img.decode === "function") {
          try { await img.decode(); } catch (_) {}
        }
        readySet.add(slide.src);
        resolve(slide.src);
      };
      img.onerror = () => {
        resolve("./images/campus-uesd.jpeg");
      };
      img.src = slide.src;
    });
  }

  function buildLayers(container) {
    container.innerHTML = "";
    const a = document.createElement("div");
    const b = document.createElement("div");
    a.className = "hero-slide-layer is-base";
    b.className = "hero-slide-layer";
    a.style.backgroundImage = `url("${SLIDES[0].src}")`;
    a.style.opacity = "1";
    b.style.opacity = "0";
    container.appendChild(a);
    container.appendChild(b);
    layers = [a, b];
    activeLayerIdx = 0;
    currentSlideIdx = 0;
  }

  function normalizeCircularIndex(index) {
    const len = SLIDES.length;
    return ((index % len) + len) % len;
  }

  async function showSlide(requestedIdx, forcedTransition) {
    if (!layers.length || SLIDES.length < 2) return;

    const normalized = normalizeCircularIndex(requestedIdx);
    const targetIdx =
      normalized === currentSlideIdx
        ? normalizeCircularIndex(currentSlideIdx + 1)
        : normalized;

    if (isTransitioning) {
      queuedTargetIdx = targetIdx;
      return;
    }

    isTransitioning = true;
    queuedTargetIdx = null;

    const target = SLIDES[targetIdx];
    const resolvedSrc = await preloadSlide(target);

    const baseLayer = layers[activeLayerIdx];
    const incomingLayer = layers[1 - activeLayerIdx];

    transitionStep += 1;
    const transitionName =
      forcedTransition && TRANSITIONS.includes(forcedTransition)
        ? forcedTransition
        : TRANSITIONS[(transitionStep - 1) % TRANSITIONS.length];

    // Ensure outgoing layer stays solidly visible underneath
    baseLayer.style.opacity = "1";
    baseLayer.style.zIndex = "1";

    incomingLayer.classList.remove(
      "is-base",
      "is-incoming",
      "anim-wind",
      "anim-gallery",
      "anim-bind",
      "anim-curtain"
    );
    incomingLayer.style.backgroundImage = `url("${resolvedSrc}")`;
    incomingLayer.style.opacity = "1";
    incomingLayer.style.zIndex = "2";
    incomingLayer.classList.add("is-incoming");

    // Restart animation cleanly
    void incomingLayer.offsetWidth;
    incomingLayer.classList.add(`anim-${transitionName}`);

    if (settleTimerId !== null) {
      window.clearTimeout(settleTimerId);
    }

    settleTimerId = window.setTimeout(() => {
      baseLayer.classList.remove(
        "is-base",
        "is-incoming",
        "anim-wind",
        "anim-gallery",
        "anim-bind",
        "anim-curtain"
      );
      baseLayer.style.opacity = "0";
      baseLayer.style.zIndex = "1";

      incomingLayer.classList.remove(
        "is-incoming",
        "anim-wind",
        "anim-gallery",
        "anim-bind",
        "anim-curtain"
      );
      incomingLayer.classList.add("is-base");
      incomingLayer.style.opacity = "1";
      incomingLayer.style.zIndex = "1";

      activeLayerIdx = 1 - activeLayerIdx;
      currentSlideIdx = targetIdx;
      isTransitioning = false;
      settleTimerId = null;

      if (queuedTargetIdx !== null) {
        const nextQueued = queuedTargetIdx;
        queuedTargetIdx = null;
        showSlide(nextQueued);
      }
    }, DURATION_MS + 40);
  }

  function start() {
    const container = document.getElementById("heroBg");
    if (!container) return;
    injectStyles();
    buildLayers(container);

    // Warm the cache for all slides including conferences-workshops, proposal, and iphc
    SLIDES.forEach((s) => {
      preloadSlide(s);
    });

    stop();
    timerId = window.setInterval(() => {
      if (document.hidden) return;
      showSlide(currentSlideIdx + 1);
    }, INTERVAL_MS);
  }

  function stop() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
    if (settleTimerId !== null) {
      window.clearTimeout(settleTimerId);
      settleTimerId = null;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }

  window.ssdHeroSlideshow = {
    next: (transition) => showSlide(currentSlideIdx + 1, transition),
    goTo: (index, transition) => showSlide(index, transition),
    getCurrentIndex: () => currentSlideIdx,
    slides: SLIDES
  };
})();
