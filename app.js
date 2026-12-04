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

function render(filter) {
  const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  grid.innerHTML = list
    .map(
      (p) => `
      <article class="project-card">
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
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    render(btn.dataset.filter);
  });
});

render("all");
