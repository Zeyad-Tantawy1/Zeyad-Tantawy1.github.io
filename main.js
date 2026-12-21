/* Portfolio — Zeyad Tantawy. Plain JS, no build step. */
const GH = "https://github.com/Zeyad-Tantawy1/";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------- data ---------------- */
const FEATURED = [
  { repo: "ROS2-Autonomous-Navigation-Nav2", c: "var(--cyan)", tag: "ROBOTICS · ROS 2", img: "assets/media/dashboard.jpg",
    title: "Autonomous Navigation with Nav2",
    points: ["Mapped a 20 × 12 m building with SLAM Toolbox", "Nav2 + AMCL reached 3/3 goals across the building",
             "Live Tkinter + Matplotlib dashboard: map, path, velocities, send & cancel goals"],
    chips: ["ROS 2 Jazzy", "Nav2", "SLAM Toolbox", "Gazebo", "Python"] },
  { repo: "ROS2-LiDAR-Obstacle-Avoidance-Robot", c: "var(--pink)", tag: "ROBOTICS · SIMULATION", img: "assets/media/lidar.gif",
    title: "LiDAR Obstacle Avoidance Robot",
    points: ["Differential-drive robot with a 360° LiDAR in URDF/Xacro", "Reactive avoidance from front/left/right LiDAR sectors",
             "Wheel-slip fix: odometry within 0.28 m / 3° over 18 m"],
    chips: ["ROS 2", "Gazebo Harmonic", "URDF/Xacro", "ros_gz_bridge"] },
  { repo: "IoT-Temperature-Monitoring-Yocto-Qt", c: "var(--indigo)", tag: "EMBEDDED LINUX", img: "assets/media/iot.gif",
    title: "IoT Monitoring · Yocto + Qt6",
    points: ["C++ client cross-compiled into a custom Yocto image on QEMU", "Qt6 server: live value, LED status, history chart, threshold",
             "TCP and UDP through abstract Socket / Channel classes"],
    chips: ["C++17", "Yocto", "QEMU", "Qt6", "Sockets"] },
  { repo: "Vehicle-Fault-Detection-Logging-System", c: "var(--amber)", tag: "EMBEDDED · AVR", img: "assets/media/vfd.svg",
    title: "Vehicle Fault Detection & Logging",
    points: ["Two ATmega32 ECUs over a checksummed UART protocol", "Fault codes P001 / P002 logged in an I2C EEPROM",
             "Tested headless on simavr — found and fixed a timer bug"],
    chips: ["Embedded C", "AVR", "UART", "I2C", "PWM"] },
  { repo: "Smart-Door-Recognition-System", c: "var(--green)", tag: "AI · COMPUTER VISION", img: "assets/media/door.svg",
    title: "Smart Door Recognition",
    points: ["YOLOv5-face detection and dlib face alignment", "Face-embedding matching (cosine similarity) + access log",
             "Telegram photo alert for unknown visitors"],
    chips: ["Python", "YOLOv5", "dlib", "OpenCV", "Telegram"] },
  { repo: "English-Arabic-Email-Spam-Detection", c: "var(--cyan)", tag: "AI · NLP", img: "assets/media/spam.svg",
    title: "English & Arabic Spam Detection",
    points: ["193,852 English + 1,250 Arabic emails", "TF-IDF models (RF, SVM, NB, KNN, LR) vs LSTM & GRU",
             "Best: 98.7% (English) and 98.8% (Arabic)"],
    chips: ["Python", "scikit-learn", "TensorFlow", "NLTK"] },
];

const MINIS = [
  ["ai", "AI · ML", "Heart Disease Pipeline", "Tuned Random Forest + Streamlit app", "AUC 0.85", "Heart-Disease-ML-Pipeline-Prediction-Clustering-Visualization"],
  ["ai", "AI · VISION", "Digital Rock Classification", "53 rock types from texture features", "95.1%", "Digital_Rock_segmentation"],
  ["ai", "AI · DEEP LEARNING", "Hand Gesture CNN", "LeapGestRecog, 20,000 images", "99.1%", "Hand-Gesture-Recognition"],
  ["ai", "AI · ML", "Healthcare Test Classifier", "PSO-tuned SVM on 50K records", "PSO", "Healthcare-test-results-classification-using-Machine-Learning"],
  ["ai", "AI · ML", "Credit Approval + GA", "Genetic-algorithm feature selection", "777K rows", "Credit-Card-Approval-Genetic-Algorithm"],
  ["ai", "AI · RECSYS", "Movie Recommender", "Item-based collaborative filtering", "MAE 0.81", "Movie-Recommendation-System"],
  ["ai", "AI · ML", "Forest Cover Prediction", "Random Forest vs XGBoost, tuned", "92.9%", "Forest-Cover-Type-Prediction"],
  ["ai", "AI · ML", "Student Score Prediction", "Linear vs polynomial regression", "R² 0.98", "Student-Score-Prediction"],
  ["emb", "EMBEDDED", "Smart Home Automation", "ATmega32 · MCAL / HAL / APP layers", "PWM·ADC", "Smart-Home-Automation"],
  ["emb", "EMBEDDED", "AVR Stopwatch", "Interrupt-driven, 6-digit multiplexing", "ISR", "AVR-Stopwatch-with-7-Segment-Display"],
  ["rob", "ROBOTICS", "Smart Turtle Controller", "ROS 2 messages, parameters, services", "ROS 2", "ROS2-Smart-Turtle-Controller"],
  ["web", "WEB", "EgyptExploreHub", "Node.js · MongoDB · JWT auth", "Express", "Tour-Guide-Web-App"],
  ["web", "WEB · AI", "Clinical Note Analysis", "PHP MVC forum + Gemini analysis", "Gemini", "Clinical_Note_Analysis"],
];
const AREA_COLOR = { ai: "var(--indigo)", emb: "var(--amber)", rob: "var(--pink)", web: "var(--green)" };

const STACK = [
  ["LANGUAGES", "var(--cyan)", "lang", []],
  ["AI / ML", "var(--indigo)", "ai", ["YOLOv5", "Keras", "Pandas", "NumPy", "Streamlit"]],
  ["EMBEDDED & LINUX", "var(--amber)", "emb", ["Yocto", "QEMU", "BitBake", "AVR", "ESP32", "UART · SPI · I2C · ADC · PWM"]],
  ["ROBOTICS", "var(--pink)", "rob", ["ROS 2 Jazzy", "Nav2", "SLAM Toolbox", "AMCL", "Gazebo Harmonic", "URDF/Xacro"]],
  ["ALSO", "var(--green)", "also", []],
];

const JOURNEY = [
  ["JUL 2025", "Embedded Systems Diploma (Automotive)", "Edges Academy — Embedded C on AVR, UART · SPI · I2C · timers · PWM", "var(--amber)"],
  ["AUG 2025", "AI & ML Summer Camp — Sprints × Microsoft", "Python, TensorFlow, Azure ML · heart disease ML pipeline", "var(--indigo)"],
  ["AUG – SEP 2025", "ML Intern · Elevvo  |  IT Intern · EGPC", "5 ML projects · on-site network & CCTV infrastructure", "var(--indigo)"],
  ["SEP – OCT 2025", "ML Intern · Prodigy InfoTech & Codveda", "CNNs, transfer learning, clustering, regression", "var(--indigo)"],
  ["2025 – 2026", "Embedded Linux Diploma", "Edges Academy — Yocto, QEMU, Qt6 · IoT capstone", "var(--cyan)"],
  ["2026", "Cisco Network Security", "Certification", "var(--cyan)"],
  ["JUL 2026", "B.Sc. Computer Science (AI)", "Misr International University", "var(--cyan)"],
  ["2026", "STEM Expo Judge", "IVY STEM International Schools — IoT & automation projects", "var(--green)"],
  ["DEC 2026", "ROS 2 & Robotics", "Edges Academy — SLAM, Nav2, autonomous navigation", "var(--pink)"],
  ["NEXT", "Edge AI", "Running trained models on embedded Linux, ESP32 and robots", "var(--green)"],
];

/* ---------------- render ---------------- */
const esc = s => s.replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));

document.getElementById("featured").innerHTML = FEATURED.map(p => `
  <article class="card reveal" style="--c:${p.c}">
    <a class="media" href="${GH}${p.repo}" target="_blank" rel="noopener" aria-label="${esc(p.title)} on GitHub">
      <img src="${p.img}" alt="${esc(p.title)}" loading="lazy"><span class="tag">${p.tag}</span>
    </a>
    <div class="card-body">
      <h3><a href="${GH}${p.repo}" target="_blank" rel="noopener">${esc(p.title)}</a></h3>
      <ul>${p.points.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      <div class="chips">${p.chips.map(t => `<span>${esc(t)}</span>`).join("")}</div>
      <a class="repo" href="${GH}${p.repo}" target="_blank" rel="noopener">view repo →</a>
    </div>
  </article>`).join("");

document.getElementById("minis").innerHTML = MINIS.map(([area, label, title, line, metric, repo]) => `
  <a class="mini reveal" data-area="${area}" style="--c:${AREA_COLOR[area]}" href="${GH}${repo}" target="_blank" rel="noopener">
    <span class="area">${label}</span><span class="metric grad">${esc(metric)}</span>
    <h4>${esc(title)}</h4><p>${esc(line)}</p>
  </a>`).join("");

document.getElementById("stackRows").innerHTML = STACK.map(([label, c, icons, extra]) => `
  <div class="srow reveal" style="--c:${c}">
    <h4>${label}</h4>
    <div class="items"><img src="assets/icons/${icons}.svg" alt="${label} icons">
      ${extra.length ? `<div class="chips">${extra.map(t => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
    </div>
  </div>`).join("");

document.getElementById("timeline").innerHTML = JOURNEY.map(([when, title, sub, c]) => `
  <li class="reveal" style="--c:${c}"><span class="when">${when}</span><h4>${esc(title)}</h4><p>${esc(sub)}</p></li>`).join("");

document.getElementById("year").textContent = new Date().getFullYear();

/* ---------------- filters ---------------- */
document.querySelectorAll(".filters .chip").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".filters .chip").forEach(b => b.classList.toggle("active", b === btn));
  const f = btn.dataset.filter;
  document.querySelectorAll(".mini").forEach(m => m.classList.toggle("hide", f !== "all" && m.dataset.area !== f));
}));

/* ---------------- reveal + count-up ---------------- */
const countUp = el => {
  const target = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), suffix = el.dataset.suffix || "";
  if (reduceMotion) { el.textContent = target.toFixed(dec) + suffix; return; }
  const t0 = performance.now(), dur = 1400;
  const step = now => {
    const k = Math.min(1, (now - t0) / dur), v = target * (1 - Math.pow(1 - k, 3));
    el.textContent = v.toFixed(dec) + suffix;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  if (e.target.dataset.count) countUp(e.target);
  io.unobserve(e.target);
}), { threshold: 0.15 });
document.querySelectorAll(".reveal, [data-count]").forEach(el => io.observe(el));

/* timeline line fills as you scroll */
const tl = document.getElementById("timeline");
const fillTimeline = () => {
  const r = tl.getBoundingClientRect(), vh = window.innerHeight;
  const p = Math.max(0, Math.min(1, (vh * 0.75 - r.top) / r.height));
  tl.style.setProperty("--progress", (p * 100).toFixed(1) + "%");
};
window.addEventListener("scroll", fillTimeline, { passive: true });
fillTimeline();

/* ---------------- hero: rotating role + typing terminal ---------------- */
const ROLES = ["machine learning models", "embedded Linux images", "bare-metal AVR firmware", "autonomous ROS 2 robots", "AI that runs on hardware"];
const roleEl = document.getElementById("role");
let ri = 0;
if (!reduceMotion) setInterval(() => { ri = (ri + 1) % ROLES.length; roleEl.textContent = ROLES[ri]; }, 2600);

const LINES = [
  ["ros2 launch nav_robot_bringup navigation.launch.py", "[bt_navigator] Goal succeeded ✓"],
  ["bitbake core-image-minimal", "Tasks Summary: all succeeded ✓"],
  ["python detect.py --model yolov5-face", "known (0.97) → access logged ✓"],
  ["make -C Control_ECU && simavr firmware.hex", "frame period 256 ms · DTC P001 logged ✓"],
];
const term = document.getElementById("term");
const typeTerminal = async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  if (reduceMotion) {
    term.innerHTML = LINES.map(([c, o]) => `<span class="p">$</span> ${esc(c)}\n<span class="ok">${esc(o)}</span>`).join("\n");
    return;
  }
  while (true) {
    let done = "";
    for (const [cmd, out] of LINES) {
      for (let i = 0; i <= cmd.length; i++) {
        term.innerHTML = done + `<span class="p">$</span> ${esc(cmd.slice(0, i))}<span class="cur"></span>`;
        await sleep(32 + Math.random() * 40);
      }
      await sleep(350);
      done += `<span class="p">$</span> ${esc(cmd)}\n<span class="ok">${esc(out)}</span>\n`;
      term.innerHTML = done + `<span class="cur"></span>`;
      await sleep(700);
    }
    await sleep(2500);
  }
};
typeTerminal();

/* ---------------- background: drifting circuit network ---------------- */
const cv = document.getElementById("circuit"), ctx = cv.getContext("2d");
let W, H, nodes = [];
const resize = () => {
  W = cv.width = innerWidth * devicePixelRatio; H = cv.height = innerHeight * devicePixelRatio;
  const n = Math.round(Math.min(70, (innerWidth * innerHeight) / 22000));
  nodes = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.25 * devicePixelRatio, vy: (Math.random() - 0.5) * 0.25 * devicePixelRatio,
    hue: [188, 234, 292][Math.floor(Math.random() * 3)] }));
};
const draw = () => {
  ctx.clearRect(0, 0, W, H);
  const maxD = 150 * devicePixelRatio;
  for (const a of nodes) {
    a.x += a.vx; a.y += a.vy;
    if (a.x < 0 || a.x > W) a.vx *= -1;
    if (a.y < 0 || a.y > H) a.vy *= -1;
  }
  for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
    const a = nodes[i], b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d < maxD) {
      ctx.strokeStyle = `hsla(${a.hue},90%,65%,${0.16 * (1 - d / maxD)})`;
      ctx.lineWidth = devicePixelRatio;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();   // circuit-style right angles
    }
  }
  for (const a of nodes) {
    ctx.fillStyle = `hsla(${a.hue},90%,65%,0.55)`;
    ctx.beginPath(); ctx.arc(a.x, a.y, 1.8 * devicePixelRatio, 0, Math.PI * 2); ctx.fill();
  }
  if (!reduceMotion) requestAnimationFrame(draw);
};
addEventListener("resize", resize);
resize(); draw();
