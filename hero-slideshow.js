(function () {
  "use strict";

  const INTERVAL_MS = 6500;
  const DURATION_MS = 1250;

  const SLIDES = [
    {
      id: "ssd-grad-celebrate",
      src: "./images/ssd-grad-celebrate.jpg",
      alt: "SSD graduation celebration",
      transition: "orbit"
    },
    {
      id: "ssd-scholar-guide",
      src: "./images/ssd-scholar-guide.jpg",
      alt: "SSD scholar guidance",
      transition: "bind"
    },
    {
      id: "ssd-grad-garden",
      src: "./images/ssd-grad-garden.jpg",
      alt: "SSD graduates in the campus garden",
      transition: "wind"
    },
    {
      id: "conferences-workshops",
      src: "./images/conferences-workshops.jpg",
      alt: "Conferences and workshops",
      transition: "gallery"
    },
    {
      id: "campus-uesd",
      src: "./images/campus-uesd.jpeg",
      alt: "UESD campus",
      transition: "curtain"
    },
    {
      id: "proposal",
      src: "./images/proposal.jpg",
      alt: "Research and project proposal",
      transition: "prism"
    },
    {
      id: "iphc",
      src: "./images/iphc.jpg",
      alt: "IPHC forum",
      transition: "drift"
    }
  ];

  const TRANSITIONS = SLIDES.map((s) => s.transition);

  let layers = [];
  let activeLayerIdx = 0;
  let currentSlideIdx = 0;
  let timerId = null;
  let settleTimerId = null;
  let isTransitioning = false;
  let queuedTargetIdx = null;
  const readySet = new Set();

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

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

      /* 1. Wind (ssd-grad-garden) */
      @keyframes heroWindIn {
        0% {
          opacity: 0.15;
          transform: translateX(7.5%) scale(1.09) skewX(-3.5deg);
          filter: blur(7px) brightness(1.06);
        }
        100% {
          opacity: 1;
          transform: translateX(0) scale(1) skewX(0deg);
          filter: blur(0) brightness(1);
        }
      }

      /* 2. Gallery (conferences-workshops) */
      @keyframes heroGalleryIn {
        0% {
          opacity: 0;
          transform: scale(0.91) translateY(20px);
          filter: saturate(0.72) contrast(0.96);
        }
        100% {
          opacity: 1;
          transform: scale(1) translateY(0);
          filter: saturate(1.04) contrast(1);
        }
      }

      /* 3. Bind (ssd-scholar-guide) */
      @keyframes heroBindIn {
        0% {
          opacity: 0.3;
          clip-path: inset(0 50% 0 50% round 28px);
          transform: scale(1.05);
        }
        100% {
          opacity: 1;
          clip-path: inset(0 0 0 0 round 0px);
          transform: scale(1);
        }
      }

      /* 4. Curtain (campus-uesd) */
      @keyframes heroCurtainIn {
        0% {
          opacity: 0.45;
          clip-path: inset(0 0 100% 0);
          transform: scale(1.04);
        }
        100% {
          opacity: 1;
          clip-path: inset(0 0 0 0);
          transform: scale(1);
        }
      }

      /* 5. Orbit (ssd-grad-celebrate) */
      @keyframes heroOrbitIn {
        0% {
          opacity: 0;
          transform: scale(1.14) rotate(-2.2deg);
          filter: blur(5px) brightness(1.1);
        }
        65% {
          opacity: 1;
        }
        100% {
          opacity: 1;
          transform: scale(1) rotate(0deg);
          filter: blur(0) brightness(1);
        }
      }

      /* 6. Prism (proposal) */
      @keyframes heroPrismIn {
        0% {
          opacity: 0.2;
          clip-path: polygon(0 0, 0 0, 0 100%, 0 100%);
          transform: scale(1.06);
          filter: hue-rotate(-14deg) brightness(1.12);
        }
        60% {
          clip-path: polygon(0 0, 100% 0, 82% 100%, 0 100%);
        }
        100% {
          opacity: 1;
          clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
          transform: scale(1);
          filter: hue-rotate(0deg) brightness(1);
        }
      }

      /* 7. Drift (iphc) */
      @keyframes heroDriftIn {
        0% {
          opacity: 0.1;
          transform: translateX(-6%) translateY(-1.5%) scale(1.08);
          filter: blur(4px);
        }
        100% {
          opacity: 1;
          transform: translateX(0) translateY(0) scale(1);
          filter: blur(0);
        }
      }

      /* Reduced-motion fallback */
      @keyframes heroFadeIn {
        0% { opacity: 0; }
        100% { opacity: 1; }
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
      #heroBg .hero-slide-layer.anim-orbit {
        animation: heroOrbitIn ${DURATION_MS}ms cubic-bezier(0.19, 1, 0.22, 1) forwards;
      }
      #heroBg .hero-slide-layer.anim-prism {
        animation: heroPrismIn ${DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      #heroBg .hero-slide-layer.anim-drift {
        animation: heroDriftIn ${DURATION_MS}ms cubic-bezier(0.2, 0.9, 0.3, 1) forwards;
      }

      @media (prefers-reduced-motion: reduce) {
        #heroBg .hero-slide-layer[class*="anim-"] {
          animation: heroFadeIn 450ms ease forwards;
        }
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

  function clearAnimationClasses(el) {
    el.classList.remove(
      "is-base",
      "is-incoming",
      "anim-wind",
      "anim-gallery",
      "anim-bind",
      "anim-curtain",
      "anim-orbit",
      "anim-prism",
      "anim-drift"
    );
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

    const effectiveDuration = prefersReducedMotion() ? 450 : DURATION_MS;
    const transitionName =
      forcedTransition && TRANSITIONS.includes(forcedTransition)
        ? forcedTransition
        : target.transition;

    baseLayer.style.opacity = "1";
    baseLayer.style.zIndex = "1";

    clearAnimationClasses(incomingLayer);
    incomingLayer.style.backgroundImage = `url("${resolvedSrc}")`;
    incomingLayer.style.opacity = "1";
    incomingLayer.style.zIndex = "2";
    incomingLayer.classList.add("is-incoming");

    void incomingLayer.offsetWidth;
    incomingLayer.classList.add(`anim-${transitionName}`);

    if (settleTimerId !== null) {
      window.clearTimeout(settleTimerId);
    }

    settleTimerId = window.setTimeout(() => {
      clearAnimationClasses(baseLayer);
      baseLayer.style.opacity = "0";
      baseLayer.style.zIndex = "1";

      clearAnimationClasses(incomingLayer);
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
    }, effectiveDuration + 40);
  }

  function start() {
    const container = document.getElementById("heroBg");
    if (!container) return;
    injectStyles();
    buildLayers(container);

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
    stop,
    restart: start,
    getCurrentIndex: () => currentSlideIdx,
    getCurrentSlide: () => ({ ...SLIDES[currentSlideIdx] }),
    getSlides: () => SLIDES.map((s) => ({ ...s }))
  };
})();
