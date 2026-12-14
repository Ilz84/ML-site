(() => {
  const DURATION = 2500; // 2.5 сек
  const SKIP_KEY = "zenml.skipTransition";
  const chars = "ё@#$%^&*<>1234567890アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン";
  let overlay, canvas, ctx, cols, drops, animationId, timerId;

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function skipEnabled() {
    try {
      return localStorage.getItem(SKIP_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  function ensureOverlay() {
    if (document.getElementById("matrix-transition")) return;
    overlay = document.createElement("div");
    overlay.id = "matrix-transition";
    overlay.innerHTML = `
      <canvas></canvas>
      <div class="loading-label">matrix jump in progress...</div>
    `;
    document.body.appendChild(overlay);
    canvas = overlay.querySelector("canvas");
    ctx = canvas.getContext("2d");
    resize();
    window.addEventListener("resize", resize);
  }

  function resize() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const fontSize = 18;
    cols = Math.floor(canvas.width / fontSize);
    drops = Array(cols).fill(1);
    ctx.font = `${fontSize}px monospace`;
  }

  function draw() {
    ctx.fillStyle = "rgba(2, 8, 4, 0.15)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < drops.length; i++) {
      const text = chars[Math.floor(Math.random() * chars.length)];
      const x = i * 18;
      const y = drops[i] * 18;

      // яркая "голова"
      ctx.fillStyle = "#c8ffdb";
      ctx.fillText(text, x, y);

      // хвост
      ctx.fillStyle = "#1dff7f";
      ctx.fillText(chars[Math.floor(Math.random() * chars.length)], x, y - 18);

      if (y > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }

    animationId = requestAnimationFrame(draw);
  }

  // Сбрасывает оверлей и блокировку скролла. Нужен при возврате из bfcache,
  // при отмене перехода и перед стартом нового.
  function resetOverlay() {
    cancelAnimationFrame(animationId);
    if (timerId) {
      clearTimeout(timerId);
      timerId = null;
    }
    const el = document.getElementById("matrix-transition");
    if (el) el.classList.remove("active");
    document.body.style.overflow = "";
  }

  function startTransition(url) {
    // Доступность и пользовательский выбор: без длинной анимации.
    if (prefersReducedMotion() || skipEnabled()) {
      window.location.href = url;
      return;
    }

    resetOverlay();
    ensureOverlay();
    overlay = document.getElementById("matrix-transition");
    canvas = overlay.querySelector("canvas");
    ctx = canvas.getContext("2d");
    resize();

    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
    draw();

    timerId = setTimeout(() => {
      timerId = null;
      cancelAnimationFrame(animationId);
      window.location.href = url;
    }, DURATION);
  }

  // Делегирование: работает и для ссылок, созданных динамически (визард)
  document.addEventListener("click", (e) => {
    if (!(e.target instanceof Element)) return;
    // Не перехватываем модифицированные клики и не-левую кнопку,
    // чтобы открытие в новой вкладке/окне работало штатно.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest("a[data-transition='matrix']");
    if (!link) return;
    if (link.target === "_blank" || link.hasAttribute("download")) return;
    const href = link.getAttribute("href");
    if (!href || href.startsWith("http") || href.startsWith("#")) return;
    e.preventDefault();
    startTransition(href);
  });

  // Возврат «Назад» из bfcache не должен оставлять активный оверлей
  // и заблокированный скролл.
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) resetOverlay();
  });
  window.addEventListener("pagehide", resetOverlay);

  // Переключатель «анимация перехода / без анимации» с сохранением
  // выбора в localStorage. По умолчанию — анимация включена.
  function initToggle() {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "transition-toggle";

    function paint() {
      const on = skipEnabled();
      btn.setAttribute("aria-pressed", String(on));
      btn.textContent = on ? "Анимация: выкл" : "Анимация: вкл";
      btn.title = "Включить или выключить матричную анимацию перехода";
    }

    btn.addEventListener("click", () => {
      try {
        if (skipEnabled()) localStorage.removeItem(SKIP_KEY);
        else localStorage.setItem(SKIP_KEY, "1");
      } catch (e) {
        /* localStorage недоступен — переключатель работает только на сессию */
      }
      paint();
    });

    paint();
    document.body.appendChild(btn);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initToggle);
  } else {
    initToggle();
  }
})();
