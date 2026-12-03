// PS3 XMB-inspired flowing silk waves & ambient particles
(() => {
  const canvas = document.getElementById("xmb-bg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let w = window.innerWidth;
  let h = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Subtle floating XMB dust sparkles initialized across the current viewport
  const particleCount = 46;
  const particles = Array.from({ length: particleCount }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 0.8 + Math.random() * 1.8,
    vx: 0.08 + Math.random() * 0.22,
    vy: -0.05 + Math.random() * 0.1,
    alpha: 0.18 + Math.random() * 0.4,
    twinkleOffset: Math.random() * Math.PI * 2
  }));

  function resize() {
    const prevW = w || window.innerWidth;
    const prevH = h || window.innerHeight;
    w = window.innerWidth;
    h = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Re-distribute particles proportionally when viewport changes
    for (const p of particles) {
      p.x = (p.x / prevW) * w;
      p.y = (p.y / prevH) * h;
    }
  }
  resize();
  window.addEventListener("resize", resize);

  // Translucent silk ribbons tuned for dark obsidian backgrounds
  const ribbons = [
    { amp: 52, freq: 0.0021, speed: 0.00055, phase: 0.0, yRatio: 0.46, thickness: 98, alpha: 0.095 },
    { amp: 68, freq: 0.0016, speed: -0.00042, phase: 1.7, yRatio: 0.52, thickness: 135, alpha: 0.072 },
    { amp: 38, freq: 0.0029, speed: 0.00072, phase: 3.1, yRatio: 0.49, thickness: 58, alpha: 0.12 },
    { amp: 45, freq: 0.0024, speed: 0.00048, phase: 4.5, yRatio: 0.55, thickness: 2.2, alpha: 0.30, strokeOnly: true },
    { amp: 58, freq: 0.0018, speed: -0.00036, phase: 2.2, yRatio: 0.44, thickness: 1.6, alpha: 0.22, strokeOnly: true }
  ];

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let prefersReducedMotion = reducedMotionQuery.matches;
  reducedMotionQuery.addEventListener("change", (e) => {
    prefersReducedMotion = e.matches;
  });

  let lastTime = performance.now();
  let t = 0;

  function waveY(r, x, time) {
    const primary = Math.sin(x * r.freq + time * r.speed * 1000 + r.phase) * r.amp;
    const secondary = Math.cos(x * (r.freq * 0.55) - time * r.speed * 650 + r.phase * 1.3) * (r.amp * 0.42);
    return h * r.yRatio + primary + secondary;
  }

  function render(now) {
    const dt = Math.min(now - lastTime, 50);
    lastTime = now;
    if (!prefersReducedMotion) {
      t += dt * 0.001;
    }

    ctx.clearRect(0, 0, w, h);

    // Draw silk waves using lighter blending on transparent canvas
    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    for (const r of ribbons) {
      const step = Math.max(12, Math.floor(w / 90));

      if (r.strokeOnly) {
        ctx.beginPath();
        for (let x = -step; x <= w + step; x += step) {
          const y = waveY(r, x, t);
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, "rgba(215, 228, 245, 0)");
        grad.addColorStop(0.25, `rgba(225, 236, 250, ${r.alpha})`);
        grad.addColorStop(0.5, `rgba(255, 255, 255, ${r.alpha * 1.25})`);
        grad.addColorStop(0.75, `rgba(215, 228, 245, ${r.alpha})`);
        grad.addColorStop(1, "rgba(215, 228, 245, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = r.thickness;
        ctx.stroke();
      } else {
        ctx.beginPath();
        for (let x = -step; x <= w + step; x += step) {
          const y = waveY(r, x, t);
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        for (let x = w + step; x >= -step; x -= step) {
          const pinch = 0.65 + 0.35 * Math.sin(x * 0.003 + t * 0.4 + r.phase);
          const y = waveY(r, x, t) + r.thickness * pinch;
          ctx.lineTo(x, y);
        }
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, h * r.yRatio - r.amp, 0, h * r.yRatio + r.amp + r.thickness);
        grad.addColorStop(0, `rgba(255, 255, 255, ${r.alpha * 1.3})`);
        grad.addColorStop(0.45, `rgba(200, 215, 235, ${r.alpha})`);
        grad.addColorStop(1, "rgba(180, 200, 225, 0)");

        ctx.fillStyle = grad;
        ctx.fill();
      }
    }

    // Draw drifting sparkles
    for (const p of particles) {
      if (!prefersReducedMotion) {
        p.x += p.vx;
        p.y += p.vy + Math.sin(t * 0.8 + p.twinkleOffset) * 0.08;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;
      }
      const pulse = 0.6 + 0.4 * Math.sin(t * 1.8 + p.twinkleOffset);
      const a = p.alpha * pulse;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(235, 243, 255, ${a})`;
      ctx.fill();
    }

    ctx.restore();
    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
})();

// Contact form: validate with Bootstrap, open mail client, and offer copy fallback
const TO = "rfdsantana@proton.me";
const isBrazilianPortuguese = document.documentElement.lang === "pt-BR";
const form = document.getElementById("contact-form");
const sentNote = document.getElementById("sent-note");
const copyEmailBtn = document.getElementById("copy-email-btn");

function showStatus(text) {
  if (!sentNote) return;
  sentNote.textContent = text;
  sentNote.classList.remove("d-none");
}

if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(TO);
      showStatus(isBrazilianPortuguese ? "E-mail copiado para a área de transferência." : "Email copied to clipboard.");
    } catch {
      showStatus(isBrazilianPortuguese ? "Não foi possível copiar." : "Copy unavailable.");
    }
  });
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      const firstInvalid = form.querySelector(":invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    form.classList.remove("was-validated");
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const msg = form.elements.message.value.trim().replace(/\r?\n/g, "\r\n");
    const subjectPrefix = isBrazilianPortuguese ? "Mensagem pelo portfólio de " : "Portfolio message from ";
    const subject = encodeURIComponent(subjectPrefix + name);
    const body = encodeURIComponent(msg + "\r\n\r\n" + name + " <" + email + ">");

    showStatus(isBrazilianPortuguese ? "Abrindo o aplicativo de e-mail..." : "Opening mail app...");
    window.location.href = "mailto:" + TO + "?subject=" + subject + "&body=" + body;
  });
}

// Auto-resize message textarea
const messageField = document.getElementById("message");
const messageCount = document.getElementById("message-count");

function updateMessageCount() {
  if (!messageField || !messageCount) return;
  const length = messageField.value.length;
  if (length < 250) {
    messageCount.classList.add("d-none");
    return;
  }
  const remaining = 500 - length;
  messageCount.textContent = isBrazilianPortuguese
    ? `${remaining} ${remaining === 1 ? "caractere restante" : "caracteres restantes"}`
    : `${remaining} ${remaining === 1 ? "character remaining" : "characters remaining"}`;
  messageCount.classList.remove("d-none");
}

function resizeMessageField() {
  if (!messageField) return;
  messageField.style.height = "auto";
  messageField.style.height = messageField.scrollHeight + "px";
  updateMessageCount();
}

if (messageField) {
  messageField.addEventListener("input", resizeMessageField);
  resizeMessageField();
}
