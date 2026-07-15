/* =========================================================
   CONTENIDO EDITABLE
   Para actualizar tu portafolio con el tiempo, solo edita
   los arreglos "projects" e "ideas" de aquí abajo.
   ========================================================= */

const projects = [
  {
    name: "RACER Automotriz",
    desc: "Simulación de e-commerce para agencia automotriz — catálogo, financiamiento, valuación y checkout. Proyecto escolar CBTIS 212.",
    tags: ["React", "Next.js", "UI/UX"],
    url: "https://racer-cbtis212-tlaxcala-tetlayorkcom.netlify.app/"
  },
  {
    name: "El Bosque Mágico",
    desc: "Plataforma educativa interactiva para niños: cuentos, quizzes, laboratorio de ciencia y audio narrado.",
    tags: ["Next.js", "Interactivo", "Educación"],
    url: "https://el-bosque-magico-chuy.netlify.app/"
  },
  {
    name: "TechVision",
    desc: "Landing page de una plataforma de tecnología de próxima generación — diseño futurista y storytelling de producto.",
    tags: ["Landing Page", "UI"],
    url: "https://techvision-iarqs4q3.manus.space/"
  },
  {
    name: "Zenith Workspace",
    desc: "Espacio de trabajo asistido por IA construido sobre Google AI Studio, enfocado en productividad.",
    tags: ["IA", "Web App"],
    url: "https://zenith-workspace-374538392313.us-east1.run.app/"
  },
  {
    name: "BizCore",
    desc: "Landing page de negocios — presentación de marca y servicios lista para producción.",
    tags: ["Landing Page", "Branding"],
    url: "https://bizcore-chuyn.netlify.app/"
  }
];

const ideas = [
  { status: "Idea", title: "Ajedrez en 60s", desc: "Serie corta explicando una idea táctica por video, pensada para TikTok." },
  { status: "Idea", title: "App de rutinas", desc: "Tracker simple de progreso para armwrestling y culturismo con métricas semanales." },
  { status: "En proceso", title: "Carrusel semanal", desc: "Formato fijo de carruseles motivacionales en español, publicados cada semana." },
  { status: "Idea", title: "Freestyle + IA", desc: "Battles de freestyle usando beats generados con IA en vivo." },
  { status: "Idea", title: "Del gym al escenario", desc: "Mini documental sobre la conexión entre disciplina física y freestyle." },
  { status: "En proceso", title: "Landing cinematográfica", desc: "Explorar animaciones estilo Framer Motion para futuros proyectos web." }
];

/* ========================================================= */

function renderProjects(){
  const list = document.getElementById("projList");
  list.innerHTML = projects.map((p, i) => `
    <a class="proj-item reveal" href="${p.url}" target="_blank" rel="noopener">
      <span class="proj-num">${String(i+1).padStart(2,"0")}</span>
      <span class="proj-name">${p.name}</span>
      <span>
        <span class="proj-desc">${p.desc}</span>
        <span class="proj-tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</span>
      </span>
      <span class="proj-link">Ver sitio ↗</span>
    </a>
  `).join("");
}

function renderIdeas(){
  const list = document.getElementById("ideasList");
  list.innerHTML = ideas.map(i => `
    <div class="idea-card reveal">
      <span class="idea-status ${i.status === "En proceso" ? "" : "done"}">${i.status}</span>
      <div>
        <h3 class="idea-title">${i.title}</h3>
        <p class="idea-desc">${i.desc}</p>
      </div>
    </div>
  `).join("");
}

renderProjects();
renderIdeas();

/* ============ SCROLL REVEAL ============ */
const revealEls = document.querySelectorAll(".reveal, .reveal-line, .statcard");
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

/* ============ CURSOR DOT ============ */
const dot = document.getElementById("cursorDot");
if (window.matchMedia("(hover:hover)").matches){
  window.addEventListener("mousemove", e => {
    dot.style.left = e.clientX + "px";
    dot.style.top = e.clientY + "px";
  });
  document.querySelectorAll("a, button").forEach(el => {
    el.addEventListener("mouseenter", () => { dot.style.width = "22px"; dot.style.height = "22px"; });
    el.addEventListener("mouseleave", () => { dot.style.width = "8px"; dot.style.height = "8px"; });
  });
}

/* ============ MOBILE NAV ============ */
const toggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");
if (toggle){
  toggle.addEventListener("click", () => {
    nav.classList.toggle("nav-open");
    const links = document.querySelector(".nav-links");
    links.style.display = links.style.display === "flex" ? "none" : "flex";
  });
}
