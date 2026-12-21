/* Portfolio — Zeyad Tantawy. Content lives in data.js. */
const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const AREA = { ai: ["AI / ML", "var(--indigo)"], emb: ["EMBEDDED", "var(--amber)"], rob: ["ROBOTICS", "var(--pink)"], web: ["WEB", "var(--green)"] };

/* ========================= background + cursor glow ========================= */
(() => {
  const cv = $("#bg"), ctx = cv.getContext("2d"); let W, H, t = 0;
  const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    const g = 48, off = (t * 0.25) % g;
    ctx.strokeStyle = "rgba(129,140,248,0.05)"; ctx.lineWidth = 1;
    for (let x = -off; x < W; x += g) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = -off; y < H; y += g) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    // a few signals running along grid lines
    for (let i = 0; i < 6; i++) {
      const horiz = i % 2 === 0, k = (t * (0.9 + i * 0.15) + i * 400) % ((horiz ? W : H) + 200) - 100;
      const line = Math.floor(((i * 7919) % 97) / 97 * ((horiz ? H : W) / g)) * g - off;
      const [x, y] = horiz ? [k, line] : [line, k];
      const grd = ctx.createRadialGradient(x, y, 0, x, y, 40);
      grd.addColorStop(0, ["rgba(34,211,238,.5)", "rgba(232,121,249,.45)", "rgba(129,140,248,.5)"][i % 3]); grd.addColorStop(1, "transparent");
      ctx.fillStyle = grd; ctx.fillRect(x - 40, y - 40, 80, 80);
    }
    t++; if (!RM) requestAnimationFrame(draw);
  };
  addEventListener("resize", size); size(); draw();
  const glow = $(".cursor-glow");
  addEventListener("pointermove", e => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; }, { passive: true });
})();

/* ========================= interactive terminal ========================= */
const out = $("#termOut"), input = $("#termInput");
const print = html => { out.insertAdjacentHTML("beforeend", html + "\n"); out.scrollTop = out.scrollHeight; };
const hist = []; let hi = 0;
const COMMANDS = {
  help: () => `<span class="hl">Available commands</span>
  <span class="gr">about</span>        who I am
  <span class="gr">projects</span>     list case studies        <span class="gr">open &lt;id&gt;</span>  open one (e.g. open nav2)
  <span class="gr">skills</span>       tech stack               <span class="gr">neofetch</span>     system info
  <span class="gr">contact</span>      how to reach me          <span class="gr">cv</span>           how to get my CV
  <span class="gr">github</span> · <span class="gr">linkedin</span> · <span class="gr">clear</span> · and maybe a few secrets…`,
  about: () => `Zeyad Tantawy — Computer Science (AI) graduate, Misr International University (2026).
I work where software meets hardware: <span class="hl">ML models</span>, <span class="am">embedded Linux</span>, <span class="am">bare-metal firmware</span> and <span class="pk">ROS 2 robots</span>.
Goal: run intelligent models on real, resource-constrained devices.`,
  whoami: () => "zeyad — ai · embedded linux · robotics",
  projects: () => CASES.map(c => `<span class="gr">${c.id.padEnd(6)}</span> ${esc(c.title)} <span class="mu">— ${c.metric.join(" ")}</span>`).join("\n") + `\n<span class="mu">type</span> open &lt;id&gt; <span class="mu">to read the case study</span>`,
  ls: () => COMMANDS.projects(),
  skills: () => `<span class="hl">ai/ml</span>      Python · TensorFlow · PyTorch · scikit-learn · OpenCV · YOLOv5
<span class="am">embedded</span>   C · C++ · AVR · UART · I2C · SPI · ADC · PWM · ESP32
<span class="am">linux</span>      Yocto · BitBake · QEMU · Qt6 · CMake · Bash
<span class="pk">robotics</span>   ROS 2 · Nav2 · SLAM Toolbox · AMCL · Gazebo · URDF/Xacro`,
  neofetch: () => `<span class="hl">   ▄▄▄▄▄▄▄   </span>  <span class="hl">zeyad</span>@<span class="hl">lab</span>
<span class="hl">  █ ▄▄▄ █ ▄ </span>  ---------------
<span class="pk">  █ ███ █ ▀▄</span>  <span class="hl">OS</span>: Ubuntu 24.04 · Yocto (qemux86-64)
<span class="pk">  █▄▄▄▄▄█ ▄▀</span>  <span class="hl">Degree</span>: B.Sc. CS (AI), MIU 2026
<span class="am">   ▀▀▀▀▀▀▀   </span>  <span class="hl">Diplomas</span>: Embedded Systems · Embedded Linux · ROS 2
               <span class="hl">Internships</span>: Elevvo · Prodigy · Codveda · EGPC
               <span class="hl">Uptime</span>: building since 2021
               <span class="hl">Best accuracy</span>: 98.8% (Arabic spam)`,
  contact: () => `email     <a href="mailto:zeyadtantawy1@gmail.com">zeyadtantawy1@gmail.com</a>
linkedin  <a href="https://www.linkedin.com/in/zeyad-tantawy/" target="_blank" rel="noopener">linkedin.com/in/zeyad-tantawy</a>
github    <a href="https://github.com/Zeyad-Tantawy1" target="_blank" rel="noopener">github.com/Zeyad-Tantawy1</a>`,
  cv: () => `I have three versions: <span class="hl">AI / ML</span>, <span class="am">Embedded Linux & Edge AI</span>, <span class="pk">Robotics</span>.
Email me which role it's for and I'll send the right one → <a href="mailto:zeyadtantawy1@gmail.com?subject=CV%20request">request CV</a>`,
  github: () => { open("https://github.com/Zeyad-Tantawy1", "_blank"); return "opening github…"; },
  linkedin: () => { open("https://www.linkedin.com/in/zeyad-tantawy/", "_blank"); return "opening linkedin…"; },
  clear: () => { out.innerHTML = ""; return null; },
  date: () => new Date().toString(),
  "sudo hire-me": () => `<span class="gr">[sudo] password for recruiter: ********</span>
Permission granted ✔  Sending offer to <a href="mailto:zeyadtantawy1@gmail.com?subject=Let's%20talk">zeyadtantawy1@gmail.com</a>…`,
  "ros2 run zeyad hire": () => `<span class="mu">[INFO] [hire_node]:</span> Goal received → <span class="gr">SUCCEEDED</span> (0 recoveries). Email me ↗ <a href="mailto:zeyadtantawy1@gmail.com">zeyadtantawy1@gmail.com</a>`,
  "rm -rf /": () => `<span class="pk">nice try 😄</span> — this lab runs on a read-only image.`,
  bitbake: () => `<span class="mu">NOTE: Tasks Summary:</span> Attempted 638 tasks of which 623 didn't need to be rerun and <span class="gr">all succeeded</span>.`,
};
const run = raw => {
  const cmd = raw.trim(); if (!cmd) return;
  print(`<span class="cmd"><b>zeyad@lab:~$</b> ${esc(cmd)}</span>`);
  hist.push(cmd); hi = hist.length;
  const lower = cmd.toLowerCase();
  if (lower.startsWith("open ") || lower.startsWith("cat ")) {
    const id = lower.split(/\s+/)[1], c = CASES.find(x => x.id === id);
    if (c) { print(`opening <span class="hl">${esc(c.title)}</span>…`); setTimeout(() => location.hash = "case/" + id, 250); }
    else print(`<span class="pk">no case study "${esc(id || "")}"</span> — try: ${CASES.map(c => c.id).join(", ")}`);
    return;
  }
  const fn = COMMANDS[lower];
  if (fn) { const r = fn(); if (r !== null) print(r); }
  else print(`<span class="pk">command not found:</span> ${esc(cmd)} — type <span class="gr">help</span>`);
};
$("#termForm").addEventListener("submit", e => { e.preventDefault(); run(input.value); input.value = ""; });
input.addEventListener("keydown", e => {
  if (e.key === "ArrowUp" && hi > 0) { input.value = hist[--hi]; e.preventDefault(); }
  if (e.key === "ArrowDown") { hi = Math.min(hist.length, hi + 1); input.value = hist[hi] || ""; e.preventDefault(); }
  if (e.key === "Tab") { e.preventDefault(); const all = [...Object.keys(COMMANDS), ...CASES.map(c => "open " + c.id)];
    const m = all.find(c => c.startsWith(input.value.toLowerCase()) && input.value); if (m) input.value = m; }
});
$("#termChips").innerHTML = ["help", "about", "projects", "open nav2", "neofetch", "skills", "contact", "sudo hire-me"]
  .map(c => `<button type="button">${c}</button>`).join("");
$("#termChips").addEventListener("click", e => { if (e.target.tagName === "BUTTON") run(e.target.textContent); });
$("#terminal").addEventListener("click", e => { if (!e.target.closest("button,a") && !matchMedia("(pointer: coarse)").matches) input.focus({ preventScroll: true }); });
// boot sequence
(async () => {
  const lines = [`<span class="mu">booting zeyad-lab (yocto qemux86-64)…</span>`, `<span class="gr">[  OK  ]</span> Started ROS 2 daemon`,
    `<span class="gr">[  OK  ]</span> Loaded model yolov5-face`, `<span class="gr">[  OK  ]</span> Reached target <span class="hl">portfolio.target</span>`,
    ``, `Welcome! I'm Zeyad. Type <span class="gr">help</span> or click a command below.`];
  for (const l of lines) { print(l); if (!RM) await new Promise(r => setTimeout(r, 320)); }
})();

/* ========================= bento mini-visualisations ========================= */
const VIZ = {
  nn(ctx, w, h, t) {   // neural network with travelling activations
    const layers = [4, 6, 6, 3], xs = layers.map((_, i) => w * (0.48 + i * 0.15)), pts = [];
    layers.forEach((n, i) => { pts.push([...Array(n)].map((_, j) => [xs[i], h * 0.12 + (h * 0.5) * (j + 0.5) / n])); });
    for (let i = 0; i < pts.length - 1; i++) for (const a of pts[i]) for (const b of pts[i + 1]) {
      ctx.strokeStyle = "rgba(129,140,248,0.13)"; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke();
    }
    for (let k = 0; k < 10; k++) {   // pulses
      const ph = ((t / 90 + k * 0.37) % 1) * (pts.length - 1), li = Math.floor(ph), f = ph - li;
      const a = pts[li][(k * 3) % pts[li].length], b = pts[li + 1][(k * 5) % pts[li + 1].length];
      ctx.fillStyle = k % 2 ? "#22d3ee" : "#e879f9"; ctx.beginPath(); ctx.arc(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 3, 0, 7); ctx.fill();
    }
    pts.flat().forEach(([x, y], i) => { const on = (Math.sin(t / 25 + i) + 1) / 2;
      ctx.fillStyle = `rgba(129,140,248,${0.25 + on * 0.6})`; ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill();
      ctx.strokeStyle = "#818cf8"; ctx.stroke(); });
  },
  layers(ctx, w, h, t) {   // yocto layers stacking into an image
    const names = ["poky", "meta-oe", "meta-qt6", "meta-iot", "image"], cw = w * 0.7, x = (w - cw) / 2, lh = 26;
    const k = Math.floor(t / 45) % (names.length + 3);
    names.forEach((n, i) => {
      if (i > k) return;
      const y = h * 0.62 - i * (lh + 8), last = i === names.length - 1;
      ctx.fillStyle = last ? "rgba(34,211,238,0.25)" : "rgba(34,211,238,0.08)"; ctx.strokeStyle = "#22d3ee";
      ctx.beginPath(); ctx.roundRect(x, y, cw, lh, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = last ? "#e8edf6" : "#7dd3fc"; ctx.font = "12px JetBrains Mono, monospace"; ctx.fillText(last ? "core-image ✓" : n, x + 12, y + 17);
    });
  },
  scope(ctx, w, h, t) {   // PWM on an oscilloscope, duty cycle changing
    ctx.strokeStyle = "rgba(251,191,36,0.12)";
    for (let x = 0; x < w; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    const duty = 0.2 + 0.6 * (Math.sin(t / 70) + 1) / 2, period = 70, hi = h * 0.18, lo = h * 0.5;
    ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2; ctx.shadowColor = "#fbbf24"; ctx.shadowBlur = 8; ctx.beginPath();
    for (let x = 0; x <= w; x++) { const p = ((x + t * 1.5) % period) / period, y = p < duty ? hi : lo; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke(); ctx.shadowBlur = 0; ctx.lineWidth = 1;
    ctx.fillStyle = "#fbbf24"; ctx.font = "12px JetBrains Mono, monospace"; ctx.fillText(`PWM ${Math.round(duty * 100)}%`, w - 90, 20);
  },
  lidar(ctx, w, h, t) {   // rotating LiDAR sweep revealing points
    const cx = w * 0.5, cy = h * 0.36, R = Math.min(w, h) * 0.34, a = t / 30;
    ctx.strokeStyle = "rgba(232,121,249,0.15)"; [0.33, 0.66, 1].forEach(f => { ctx.beginPath(); ctx.arc(cx, cy, R * f, 0, 7); ctx.stroke(); });
    const g = ctx.createConicGradient ? ctx.createConicGradient(a - 0.5, cx, cy) : null;
    if (g) { g.addColorStop(0, "rgba(232,121,249,0)"); g.addColorStop(0.08, "rgba(232,121,249,0.35)"); g.addColorStop(0.081, "rgba(232,121,249,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill(); }
    for (let i = 0; i < 70; i++) {   // fixed "walls"
      const ang = i / 70 * Math.PI * 2, r = R * (0.55 + 0.4 * Math.abs(Math.sin(i * 1.7))), age = ((a - ang) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      ctx.fillStyle = `rgba(244,114,182,${Math.max(0, 1 - age / 4)})`; ctx.fillRect(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, 2.5, 2.5);
    }
    ctx.fillStyle = "#e879f9"; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, 7); ctx.fill();
  },
};
(() => {
  const items = [...document.querySelectorAll("canvas[data-viz]")].map(cv => ({ cv, ctx: cv.getContext("2d"), fn: VIZ[cv.dataset.viz], vis: false }));
  const size = () => items.forEach(o => { const r = o.cv.getBoundingClientRect(); o.cv.width = r.width; o.cv.height = r.height; });
  const ob = new IntersectionObserver(es => es.forEach(e => { const o = items.find(i => i.cv === e.target); if (o) o.vis = e.isIntersecting; }));
  items.forEach(o => ob.observe(o.cv));
  let t = 0;
  const loop = () => { items.forEach(o => { if (!o.vis && t > 1) return; o.ctx.clearRect(0, 0, o.cv.width, o.cv.height); o.fn(o.ctx, o.cv.width, o.cv.height, t); });
    t++; if (!RM) requestAnimationFrame(loop); };
  addEventListener("resize", size); size(); loop();
})();

/* ========================= work grid + case studies ========================= */
$("#workGrid").innerHTML = CASES.map((c, i) => `
  <button class="wcard reveal ${i < 2 ? "big" : "small"}" style="--c:${c.c}" data-id="${c.id}" aria-label="Open case study: ${esc(c.title)}">
    <div class="cover ${c.cover.endsWith(".svg") ? "fit" : ""}"><img src="${c.cover}" alt="" loading="lazy"></div>
    <div class="wmetric"><b>${esc(c.metric[0])}</b><span>${esc(c.metric[1])}</span></div>
    <div class="wmeta"><span class="warea">${esc(c.area)} · ${c.year}</span><h3>${esc(c.title)}</h3><p>${esc(c.hook)}</p><span class="open">read case study →</span></div>
  </button>`).join("");
$("#workGrid").addEventListener("click", e => { const b = e.target.closest(".wcard"); if (b) location.hash = "case/" + b.dataset.id; });

const caseEl = $("#case"), caseInner = $("#caseInner");
let lastFocus = null;
const renderCase = c => {
  const i = CASES.indexOf(c), prev = CASES[(i + CASES.length - 1) % CASES.length], next = CASES[(i + 1) % CASES.length];
  caseInner.style.setProperty("--c", c.c);
  caseInner.innerHTML = `
    <div class="case-top"><span class="warea">${esc(c.area)} · ${c.year}</span><button class="close" data-close>esc ✕</button></div>
    <h2 id="caseTitle">${esc(c.title)}</h2><p class="hook">${esc(c.hook)}</p>
    <div class="case-hero"><img src="${c.gallery[0][0]}" alt="${esc(c.gallery[0][1])}"></div>
    <div class="results">${c.results.map(([n, l]) => `<div class="res"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("")}</div>
    <div class="case-grid">
      <div><h3>The problem</h3><p>${esc(c.problem)}</p><h3 style="margin-top:26px">What was built</h3><ul>${c.built.map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>
      <div><h3>Stack</h3><div class="stackline">${c.stack.map(s => `<span>${esc(s)}</span>`).join("")}</div></div>
    </div>
    <h3 style="margin-top:36px">The hardest bug</h3>
    <div class="bug"><h4>${esc(c.challenge[0])}</h4><p>${esc(c.challenge[1])}</p></div>
    ${c.gallery.length > 1 ? `<h3>Gallery</h3><div class="gallery">${c.gallery.map(([src, cap]) => `<figure data-src="${src}" data-cap="${esc(cap)}"><img src="${src}" alt="${esc(cap)}" loading="lazy"><figcaption>${esc(cap)}</figcaption></figure>`).join("")}</div>` : ""}
    <div class="case-links"><a class="btn primary" href="${GH}${c.repo}" target="_blank" rel="noopener">Code, README &amp; test results on GitHub ↗</a></div>
    <div class="case-nav"><button data-go="${prev.id}"><small>← previous</small>${esc(prev.title)}</button><button data-go="${next.id}"><small>next →</small>${esc(next.title)}</button></div>`;
};
const route = () => {
  const m = location.hash.match(/^#case\/(\w+)/), c = m && CASES.find(x => x.id === m[1]);
  if (c) {
    if (caseEl.hidden) lastFocus = document.activeElement;
    renderCase(c); caseEl.hidden = false; caseEl.scrollTop = 0; document.body.classList.add("lock");
    document.title = c.title + " — Zeyad Tantawy"; caseInner.querySelector(".close").focus({ preventScroll: true });
  } else if (!caseEl.hidden) {
    caseEl.hidden = true; document.body.classList.remove("lock"); document.title = "Zeyad Tantawy — AI · Embedded Linux · Robotics";
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
};
const closeCase = () => { history.pushState("", document.title, location.pathname + "#work"); route(); };
caseEl.addEventListener("click", e => {
  if (e.target === caseEl || e.target.closest("[data-close]")) closeCase();
  const go = e.target.closest("[data-go]"); if (go) location.hash = "case/" + go.dataset.go;
  const fig = e.target.closest("figure[data-src]");
  if (fig) { const lb = $("#lightbox"); lb.querySelector("img").src = fig.dataset.src; lb.querySelector("p").textContent = fig.dataset.cap; lb.hidden = false; }
});
$("#lightbox").addEventListener("click", () => $("#lightbox").hidden = true);
addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (!$("#lightbox").hidden) $("#lightbox").hidden = true; else if (!caseEl.hidden) closeCase();
});
addEventListener("hashchange", route); route();

/* ========================= more projects ========================= */
$("#rows").innerHTML = MORE.map(([a, title, line, metric, repo]) => `
  <li data-a="${a}" class="reveal"><a href="${GH}${repo}" target="_blank" rel="noopener" style="--c:${AREA[a][1]}">
    <span class="tag">${AREA[a][0]}</span><div><h4>${esc(title)}</h4><p>${esc(line)}</p></div><span class="m">${esc(metric)}</span><span class="arrow">↗</span></a></li>`).join("");
$("#filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  document.querySelectorAll("#filters button").forEach(x => x.classList.toggle("active", x === b));
  document.querySelectorAll("#rows li").forEach(li => li.classList.toggle("hide", b.dataset.f !== "all" && li.dataset.a !== b.dataset.f));
});

/* ========================= path (drag to scroll) ========================= */
const track = $("#pathTrack");
track.innerHTML = PATH.map(([when, title, sub, c]) => `<div class="step reveal" style="--c:${c}"><span class="when">${esc(when)}</span><h4>${esc(title)}</h4><p>${esc(sub)}</p></div>`).join("");
(() => { let down = false, sx = 0, sl = 0;
  track.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; down = true; sx = e.clientX; sl = track.scrollLeft; track.classList.add("drag"); });
  addEventListener("pointerup", () => { down = false; track.classList.remove("drag"); });
  addEventListener("pointermove", e => { if (down) track.scrollLeft = sl - (e.clientX - sx); });
  track.addEventListener("wheel", e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && track.scrollWidth > track.clientWidth) {
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2, atStart = track.scrollLeft <= 0;
    if ((e.deltaY > 0 && !atEnd) || (e.deltaY < 0 && !atStart)) { track.scrollLeft += e.deltaY; e.preventDefault(); } } }, { passive: false });
})();

/* ========================= reveal, counters, misc ========================= */
const countUp = el => { const to = +el.dataset.count, d = +(el.dataset.dec || 0), s = el.dataset.suffix || "";
  if (RM) { el.textContent = to.toFixed(d) + s; return; }
  const t0 = performance.now(); const f = n => { const k = Math.min(1, (n - t0) / 1300); el.textContent = (to * (1 - (1 - k) ** 3)).toFixed(d) + s; if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; e.target.classList.add("in");
  e.target.querySelectorAll("[data-count]").forEach(countUp); io.unobserve(e.target); }), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

$("#copyMail").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText("zeyadtantawy1@gmail.com"); $("#copyLabel").textContent = "copied ✓"; }
  catch { location.href = "mailto:zeyadtantawy1@gmail.com"; }
  setTimeout(() => $("#copyLabel").textContent = "copy", 1800);
});
$("#year").textContent = new Date().getFullYear();

/* nav: highlight the section currently on screen */
(() => {
  const links = [...document.querySelectorAll('.nav nav a[href^="#"]:not(.nav-cta)')];
  const map = new Map(links.map(a => [a.getAttribute("href").slice(1), a]));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.remove("active"));
    map.get(e.target.id)?.classList.add("active");
  }), { rootMargin: "-45% 0px -50% 0px" });
  map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
})();
