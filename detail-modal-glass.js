(function () {
  "use strict";

  const STYLE_ID = "ssd-detail-modal-glass-styles";
  const MODAL_SELECTORS = [
    "#detailModal",
    "#opportunityModal",
    ".detail-modal",
    ".opportunity-modal",
    "[data-detail-modal]"
  ].join(", ");

  const DEFAULT_RGB = { r: 110, g: 231, b: 183 };
  const rgbCache = new Map();

  function injectStyles() {
    let style = document.getElementById(STYLE_ID);
    if (!style) {
      style = document.createElement("style");
      style.id = STYLE_ID;
      document.head.appendChild(style);
    }

    style.textContent = `
      .ssd-glass-modal-active,
      .ssd-glass-modal-active .modal-dialog,
      .ssd-glass-modal-active .modal-content,
      .ssd-glass-modal-active .modal-card,
      .ssd-glass-modal-active .detail-modal-card,
      .ssd-glass-modal-active .ssd-modal-panel {
        background: linear-gradient(
          180deg,
          rgba(var(--ssd-tint-light, 167, 243, 208), 0.56) 0%,
          rgba(var(--ssd-tint-base, 110, 231, 183), 0.34) 100%
        ) !important;
        backdrop-filter: blur(24px) saturate(170%) !important;
        -webkit-backdrop-filter: blur(24px) saturate(170%) !important;
        border: 1.5px solid rgba(var(--ssd-tint-border, 209, 250, 229), 0.85) !important;
        border-radius: 28px !important;
        box-shadow:
          0 28px 70px rgba(6, 28, 20, 0.32),
          inset 0 1px 0 rgba(255, 255, 255, 0.72) !important;
        color: #0f2922 !important;
      }

      .ssd-glass-modal-active .modal-header,
      .ssd-glass-modal-active .modal-footer,
      .ssd-glass-modal-active .detail-section,
      .ssd-glass-modal-active .detail-meta-card,
      .ssd-glass-modal-active .ssd-info-tile {
        background: linear-gradient(
          90deg,
          rgba(var(--ssd-tint-light, 209, 250, 229), 0.76) 0%,
          rgba(var(--ssd-tint-base, 167, 243, 208), 0.62) 100%
        ) !important;
        border-color: rgba(var(--ssd-tint-border, 209, 250, 229), 0.88) !important;
      }

      .ssd-glass-modal-active .ssd-tint-badge,
      .ssd-glass-modal-active .modal-badge {
        background: rgba(var(--ssd-tint-light, 167, 243, 208), 0.82) !important;
        color: rgb(var(--ssd-tint-ink, 4, 120, 87)) !important;
        border: 1px solid rgba(var(--ssd-tint-border, 209, 250, 229), 0.9) !important;
      }

      .ssd-glass-modal-active .ssd-modal-hero-img {
        border-radius: 20px;
        border: 1.5px solid rgba(var(--ssd-tint-border, 255, 255, 255), 0.85);
        box-shadow: 0 12px 28px rgba(6, 28, 20, 0.16);
      }
    `;
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function rgbToHsl(r, g, b) {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0);
          break;
        case g:
          h = (b - r) / d + 2;
          break;
        default:
          h = (r - g) / d + 4;
          break;
      }
      h /= 6;
    }
    return { h: h * 360, s, l };
  }

  function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r1 = 0;
    let g1 = 0;
    let b1 = 0;

    if (h < 60) [r1, g1, b1] = [c, x, 0];
    else if (h < 120) [r1, g1, b1] = [x, c, 0];
    else if (h < 180) [r1, g1, b1] = [0, c, x];
    else if (h < 240) [r1, g1, b1] = [0, x, c];
    else if (h < 300) [r1, g1, b1] = [x, 0, c];
    else [r1, g1, b1] = [c, 0, x];

    return {
      r: Math.round((r1 + m) * 255),
      g: Math.round((g1 + m) * 255),
      b: Math.round((b1 + m) * 255)
    };
  }

  function fallbackRgbFromText(text) {
    const str = String(text || "");
    if (!str) return DEFAULT_RGB;
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash * 31 + str.charCodeAt(i)) % 360;
    }
    return hslToRgb(hash, 0.58, 0.68);
  }

  function buildPalette(rgb) {
    const { h, s } = rgbToHsl(rgb.r, rgb.g, rgb.b);
    const sat = clamp(s < 0.18 ? 0.42 : Math.max(s, 0.52), 0.35, 0.78);
    const base = hslToRgb(h, sat, 0.66);
    const light = hslToRgb(h, clamp(sat * 0.85, 0.3, 0.72), 0.84);
    const border = hslToRgb(h, clamp(sat * 0.75, 0.25, 0.65), 0.9);
    const ink = hslToRgb(h, clamp(sat + 0.12, 0.55, 0.88), 0.24);

    return {
      base: `${base.r}, ${base.g}, ${base.b}`,
      light: `${light.r}, ${light.g}, ${light.b}`,
      border: `${border.r}, ${border.g}, ${border.b}`,
      ink: `${ink.r}, ${ink.g}, ${ink.b}`
    };
  }

  function applyPalette(modal, rgb) {
    const p = buildPalette(rgb);
    modal.classList.add("ssd-glass-modal-active");
    modal.style.setProperty("--ssd-tint-base", p.base);
    modal.style.setProperty("--ssd-tint-light", p.light);
    modal.style.setProperty("--ssd-tint-border", p.border);
    modal.style.setProperty("--ssd-tint-ink", p.ink);
  }

  function sampleImageColor(img, callback) {
    if (!img) {
      callback(DEFAULT_RGB);
      return;
    }

    const src = img.currentSrc || img.src || "";
    if (rgbCache.has(src)) {
      callback(rgbCache.get(src));
      return;
    }

    const extract = () => {
      try {
        const canvas = document.createElement("canvas");
        const size = 16;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) throw new Error("No 2D context");

        ctx.drawImage(img, 0, 0, size, size);
        const data = ctx.getImageData(0, 0, size, size).data;

        let rSum = 0;
        let gSum = 0;
        let bSum = 0;
        let count = 0;

        for (let i = 0; i < data.length; i += 4) {
          const a = data[i + 3];
          if (a < 40) continue;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const luma = (r + g + b) / 3;
          // Skip near-white highlights and near-black shadows so the hue stays vivid
          if (luma > 238 || luma < 22 || max - min < 8) continue;

          rSum += r;
          gSum += g;
          bSum += b;
          count++;
        }

        const result =
          count > 0
            ? {
                r: Math.round(rSum / count),
                g: Math.round(gSum / count),
                b: Math.round(bSum / count)
              }
            : fallbackRgbFromText(src);

        if (src) rgbCache.set(src, result);
        callback(result);
      } catch (_) {
        const fallback = fallbackRgbFromText(src);
        if (src) rgbCache.set(src, fallback);
        callback(fallback);
      }
    };

    if (img.complete && img.naturalWidth > 0) {
      extract();
    } else {
      const onLoad = () => {
        img.removeEventListener("load", onLoad);
        img.removeEventListener("error", onError);
        extract();
      };
      const onError = () => {
        img.removeEventListener("load", onLoad);
        img.removeEventListener("error", onError);
        callback(fallbackRgbFromText(src));
      };
      img.addEventListener("load", onLoad);
      img.addEventListener("error", onError);
    }
  }

  function tintModal(modal) {
    if (!modal) return;
    injectStyles();

    const img = modal.querySelector("img");
    if (img) {
      img.classList.add("ssd-modal-hero-img");
      if (!img.getAttribute("crossorigin") && /^https?:\/\//i.test(img.src)) {
        img.setAttribute("crossorigin", "anonymous");
      }
      applyPalette(modal, rgbCache.get(img.currentSrc || img.src) || fallbackRgbFromText(modal.textContent));
      sampleImageColor(img, (rgb) => applyPalette(modal, rgb));
    } else {
      applyPalette(modal, fallbackRgbFromText(modal.textContent));
    }
  }

  function wrapOpenDetailModal() {
    const prev = window.openDetailModal;
    if (typeof prev !== "function" || prev.__ssdGlassWrapped) return;

    const wrapped = function (...args) {
      const out = prev.apply(this, args);
      requestAnimationFrame(() => {
        document.querySelectorAll(MODAL_SELECTORS).forEach((el) => tintModal(el));
      });
      return out;
    };
    wrapped.__ssdGlassWrapped = true;
    window.openDetailModal = wrapped;
  }

  function observeModals() {
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === "attributes" && m.target instanceof Element && m.target.matches(MODAL_SELECTORS)) {
          tintModal(m.target);
        }
        for (const node of m.addedNodes) {
          if (!(node instanceof Element)) continue;
          if (node.matches(MODAL_SELECTORS)) {
            tintModal(node);
          } else {
            node.querySelectorAll(MODAL_SELECTORS).forEach((el) => tintModal(el));
          }
        }
      }
    });

    observer.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["class", "style", "open", "aria-hidden"]
    });
  }

  function init() {
    injectStyles();
    wrapOpenDetailModal();
    observeModals();
    document.querySelectorAll(MODAL_SELECTORS).forEach((el) => tintModal(el));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
