const PROJECTS = [
  {
    title: "Local-AI Video & Publishing Engine",
    category: "ai",
    kind: "AI & Automation",
    desc: "End-to-end local AI pipeline running on Apple Silicon: vision frame analysis, 6-language script & TTS synthesis, FFmpeg + Remotion motion rendering, and automated multi-platform scheduling with $0 cloud LLM cost.",
    tags: ["Python", "Ollama / MLX", "FFmpeg", "Remotion", "TTS"],
    url: "https://github.com/m1narul",
    cta: "View profile",
  },
  {
    title: "FlutterWithUnreal",
    category: "games",
    kind: "Games & 3D",
    stars: "1 ★",
    desc: "Bridging Flutter UI with Unreal Engine rendering to combine responsive mobile interfaces with rich real-time 3D game scenes.",
    tags: ["Flutter", "Unreal Engine", "C++", "Dart"],
    url: "https://github.com/m1narul/FlutterWithUnreal",
    cta: "Open repo →",
  },
  {
    title: "dev-craftfolio",
    category: "flutter",
    kind: "Flutter & Mobile",
    stars: "1 ★",
    desc: "Developer portfolio built with Flutter and Dart showcasing mobile architecture, custom animations, and responsive web/app layouts.",
    tags: ["Flutter", "Dart", "Responsive UI"],
    url: "https://github.com/m1narul/dev-craftfolio",
    cta: "Open repo →",
  },
  {
    title: "craftfolio",
    category: "flutter",
    kind: "Flutter & Mobile",
    stars: "1 ★",
    desc: "Clean Flutter portfolio hub highlighting Android/Flutter projects, engineering skills, and direct contact workflows.",
    tags: ["Flutter", "Dart", "Android"],
    url: "https://github.com/m1narul/craftfolio",
    cta: "Open repo →",
  },
  {
    title: "E-Commerce-UI (E-Review Hub)",
    category: "flutter",
    kind: "Flutter & Mobile",
    desc: "Modern responsive Flutter e-commerce review experience built with GetX, dynamic banner sliders, and top-reviewer carousels.",
    tags: ["Flutter", "GetX", "Animations"],
    url: "https://github.com/m1narul/E-Commerce-UI",
    cta: "Open repo →",
  },
  {
    title: "Map-Animation-App",
    category: "flutter",
    kind: "Flutter & Mobile",
    desc: "Interactive GetX map application featuring categorized animated markers, smooth camera transitions, and light/dark map themes.",
    tags: ["Flutter", "GetX", "Maps", "Dark/Light"],
    url: "https://github.com/m1narul/Map-Animation-App",
    cta: "Open repo →",
  },
  {
    title: "Ludo-Game",
    category: "games",
    kind: "Games & 3D",
    desc: "Classic Ludo board game implemented in Dart & Flutter with turn logic, board state management, and smooth piece movement.",
    tags: ["Dart", "Flutter", "Game Logic"],
    url: "https://github.com/m1narul/Ludo-Game",
    cta: "Open repo →",
  },
  {
    title: "Image-Gallery-App",
    category: "flutter",
    kind: "Flutter & Mobile",
    desc: "Infinite-scrolling Pixabay image gallery built with Flutter, REST API pagination, and responsive grid rendering.",
    tags: ["Flutter", "REST API", "Pagination"],
    url: "https://github.com/m1narul/Image-Gallery-App",
    cta: "Open repo →",
  },
  {
    title: "Expense & Task Managers",
    category: "flutter",
    kind: "Flutter & Mobile",
    desc: "Clean productivity apps (expense_manager & task_manager_flutter) built with Flutter, Dart, and local persistence.",
    tags: ["Flutter", "Dart", "SQLite"],
    url: "https://github.com/m1narul/expense_manager",
    cta: "Open repo →",
  },
];

const grid = document.getElementById("project-grid");
const buttons = document.querySelectorAll(".filter-btn");

function attachCardInteractions() {
  grid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      const rx = ((y - r.height / 2) / r.height) * -5;
      const ry = ((x - r.width / 2) / r.width) * 5;
      card.style.transform = `translateY(-4px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

function render(filter) {
  const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  grid.innerHTML = list
    .map(
      (p, idx) => `
      <article class="project-card reveal in" style="transition-delay:${Math.min(idx * 45, 240)}ms">
        <div>
          <div class="card-top">
            <span class="card-kind">${p.kind}</span>
            ${p.stars ? `<span class="card-star">${p.stars}</span>` : ""}
          </div>
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
        </div>
        <div>
          <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
          <a class="card-link" href="${p.url}" target="_blank" rel="noreferrer">${p.cta}</a>
        </div>
      </article>`
    )
    .join("");
  attachCardInteractions();
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    render(btn.dataset.filter);
  });
});

render("all");

// Role typewriter rotation
const ROLES = [
  "Flutter & Mobile Engineer",
  "Local-AI Systems Builder",
  "Android & Game Developer",
  "Automation Architect",
];
const roleEl = document.getElementById("typed-role");
let roleIdx = 0;
let charIdx = ROLES[0].length;
let deleting = true;

function tickRole() {
  const target = ROLES[roleIdx];
  if (deleting) {
    charIdx = Math.max(0, charIdx - 1);
    roleEl.textContent = target.slice(0, charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % ROLES.length;
      setTimeout(tickRole, 260);
      return;
    }
    setTimeout(tickRole, 34);
  } else {
    charIdx = Math.min(target.length, charIdx + 1);
    roleEl.textContent = target.slice(0, charIdx);
    if (charIdx === target.length) {
      deleting = true;
      setTimeout(tickRole, 1900);
      return;
    }
    setTimeout(tickRole, 55);
  }
}
setTimeout(tickRole, 1600);

// 3D mouse tilt on avatar stage
const stage = document.getElementById("portrait-stage");
if (stage) {
  stage.addEventListener("mousemove", (e) => {
    const r = stage.getBoundingClientRect();
    const rx = ((e.clientY - r.top - r.height / 2) / r.height) * -14;
    const ry = ((e.clientX - r.left - r.width / 2) / r.width) * 14;
    stage.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  stage.addEventListener("mouseleave", () => {
    stage.style.transform = "";
  });
}

// Scroll reveal + stat count-up
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      const val = en.target.querySelector("[data-count]");
      if (val && !val.dataset.done) {
        val.dataset.done = "1";
        const end = Number(val.dataset.count || 0);
        const prefix = val.dataset.prefix || "";
        const suffix = val.dataset.suffix || "";
        const start = performance.now();
        const dur = 850;
        function step(now) {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          val.textContent = `${prefix}${Math.round(end * eased)}${suffix}`;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }
      io.unobserve(en.target);
    });
  },
  { threshold: 0.14 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Lightweight neural constellation background
const canvas = document.getElementById("net-bg");
if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0;
  const mouse = { x: -9999, y: -9999 };
  const nodes = Array.from({ length: 42 }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00035,
    vy: (Math.random() - 0.5) * 0.00035,
  }));

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const n of nodes) {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > 1) n.vx *= -1;
      if (n.y < 0 || n.y > 1) n.vy *= -1;
    }
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      const ax = a.x * w, ay = a.y * h;
      ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
      ctx.beginPath();
      ctx.arc(ax, ay, 1.8, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const bx = b.x * w, by = b.y * h;
        const dist = Math.hypot(ax - bx, ay - by);
        if (dist < 145) {
          ctx.strokeStyle = `rgba(56, 189, 248, ${0.14 * (1 - dist / 145)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.stroke();
        }
      }
      const md = Math.hypot(ax - mouse.x, ay - mouse.y);
      if (md < 170) {
        ctx.strokeStyle = `rgba(245, 158, 11, ${0.24 * (1 - md / 170)})`;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}
