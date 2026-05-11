/**
 * Portfolio interactions (no frameworks).
 * - Renders dynamic sections (Projects / Testimonials / Services / Skills) from data arrays.
 * - Provides UI behaviors: theme toggle, mobile menu, typing effect, scroll reveal, active nav, loader.
 */

const qs = (sel, root = document) => root.querySelector(sel);
const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const STORAGE_THEME_KEY = "portfolio_theme";

// --- Content data (edit these arrays to customize) ---
const projectsData = [
  {
    title: "Cats & Dogs Classificatin",
    description:
      "CNN Image Classifier: Built a 3-layer Convolutional Neural Network from scratch using TensorFlow/Keras to classify cats vs. dogs. Features full preprocessing pipeline, GPU-accelerated training, and interactive image prediction. Demonstrates core deep learning and computer vision competencies.",
    image:"https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=500%22",
    githubUrl: "https://github.com/Nada-Gamall/cnn_cats_vs_dogs.git",
    tags: ["Python", "DL", "Deployment","computer-vision","image-classification"],
  },
  {
    title: "Fashion MNIST Image Classifier",
    description:
      "A deep learning model that classifies grayscale images of clothing items into 10 categories (T-shirts, trousers, shoes, bags, etc.). Built using a fully connected neural network with TensorFlow/Keras, demonstrating core concepts of image preprocessing, normalization, and multi-class classification.",
    image:
      "https://images.unsplash.com/photo-1526378722484-bd91ca387e72?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/Nada-Gamall/Fashion-MNIST-Image-Classifier.git",
    tags: ["deep-learning", "neural-network", "computer-vision"," machine-learning"],
  },
  {
    title: "Real Estate Price Estimator",
    description:
      "An advanced machine learning system that predicts property prices using gradient boosting. Features more sophisticated data preprocessing (group-based imputation, outlier removal via Z-score) and a more powerful ensemble model compared to the baseline linear regression approach.",
    image:
      "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/Nada-Gamall/Real-Estate-Price-Prediction.git",
    tags: ["Data Cleaning", "Model Choice", "Evaluation","Deployment"],
  },
];

const testimonialsData = [
  {
    name: "Omar Hassan",
    role: "Product Manager",
    text: "Professional, reliable, and extremely clear in communication. Delivered insights that directly improved our decision-making and saved weeks of iteration.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80",
  },
  {
    name: "Mona Ali",
    role: "Engineering Lead",
    text: "Strong technical depth and excellent collaboration. Turned ambiguous requirements into a practical ML solution with measurable business value.",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=256&q=80",
  },
  {
    name: "Karim Youssef",
    role: "Data Analyst",
    text: "A thoughtful problem-solver with outstanding attention to detail. The work was structured, reproducible, and presented in a way stakeholders could act on.",
    image:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=256&q=80",
  },
];

const servicesData = [
  { icon: "⌘", title: "Programming Languages", items: ["C++", "Python", "Java"] },
  { icon: "</>", title: "Web Technologies", items: ["HTML, CSS, JavaScript"] },
  { icon: "🗄", title: "Database", items: ["Oracle SQL, MySQL"] },
  { icon: "💻", title: "Operating Systems", items: ["Windows, Linux Ubuntu"] },
  { icon: "🌐", title: "Networking", items: ["TCP/IP, Network Configuration"] },
  { icon: "🛡", title: "Cybersecurity", items: ["Basics"] },
  {
    icon: "🧰",
    title: "Tools",
    items: ["Microsoft Office, PowerPoint, Git, MATLAB"],
  },
  {
    icon: "🧠",
    title: "ML/DL Frameworks",
    items: ["TensorFlow, PyTorch, Keras, Scikit-learn"],
  },
  {
    icon: "📊",
    title: "Data Visualization",
    items: ["NumPy, Pandas, Matplotlib, Seaborn, Plotly, pygwalker"],
  },
];

const skillsData = [
  { name: "Python", pct: 90 },
  { name: "SQL", pct: 85 },
  { name: "Machine Learning", pct: 88 },
  { name: "Deep Learning", pct: 78 },
  { name: "NLP", pct: 80 },
  { name: "Data Visualization", pct: 86 },
  { name: "Git / Collaboration", pct: 82 },
  { name: "Communication", pct: 84 },
];

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderStars(count = 5) {
  const stars = Array.from({ length: count })
    .map(() => `<span class="star" aria-hidden="true"></span>`)
    .join("");
  return `<div class="stars" aria-label="${count} out of 5 stars">${stars}</div>`;
}

function renderProjects() {
  const grid = qs("#projectsGrid");
  if (!grid) return;

  // Render cards so adding projects is just adding objects to `projectsData`.
  grid.innerHTML = projectsData
    .map((p) => {
      const tags =
        p.tags?.length > 0
          ? `<div class="taglist">${p.tags
              .slice(0, 4)
              .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
              .join("")}</div>`
          : "";

      return `
        <article class="card" data-reveal>
          <div class="card__media">
            <img src="${escapeHtml(p.image)}" alt="Project image placeholder" loading="lazy" />
          </div>
          <div class="card__body">
            <h3 class="card__title">${escapeHtml(p.title)}</h3>
            <p class="card__text">${escapeHtml(p.description)}</p>
            ${tags}
            <div class="card__footer">
              <a class="link" href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderTestimonials() {
  const grid = qs("#testimonialsGrid");
  if (!grid) return;

  grid.innerHTML = testimonialsData
    .map((t) => {
      return `
        <article class="card" data-reveal>
          <div class="t-meta">
            <div class="avatar" aria-hidden="true">
              <img src="${escapeHtml(t.image)}" alt="" loading="lazy" />
            </div>
            <div>
              <p class="t-name">${escapeHtml(t.name)}</p>
              <p class="t-role">${escapeHtml(t.role)}</p>
            </div>
          </div>
          ${renderStars(5)}
          <p class="card__text" style="margin-top: 10px">${escapeHtml(t.text)}</p>
        </article>
      `;
    })
    .join("");
}

function renderServices() {
  const grid = qs("#servicesGrid");
  if (!grid) return;

  grid.innerHTML = servicesData
    .map((s) => {
      const tags = s.items
        .map((it) => `<span class="tag">${escapeHtml(it)}</span>`)
        .join("");
      return `
        <article class="card" data-reveal>
          <div class="svc-head">
            <h3 class="card__title" style="margin:0">${escapeHtml(s.title)}</h3>
            <div class="svc-icon" aria-hidden="true">${escapeHtml(s.icon)}</div>
          </div>
          <div class="taglist">${tags}</div>
        </article>
      `;
    })
    .join("");
}

function renderSkills() {
  const root = qs("#skillsList");
  if (!root) return;

  root.innerHTML = skillsData
    .map((s) => {
      return `
        <article class="card skill" data-skill data-reveal>
          <div class="skill__row">
            <p class="skill__name">${escapeHtml(s.name)}</p>
            <p class="skill__pct">${escapeHtml(s.pct)}%</p>
          </div>
          <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${escapeHtml(
            s.pct
          )}" aria-label="${escapeHtml(s.name)} proficiency">
            <div class="bar__fill" data-fill="${escapeHtml(s.pct)}"></div>
          </div>
        </article>
      `;
    })
    .join("");
}

function setupThemeToggle() {
  const toggle = qs("#themeToggle");
  const icon = qs("#themeIcon");
  if (!toggle || !icon) return;

  // Persist theme preference to localStorage, fall back to system preference.
  const systemPrefersLight = window.matchMedia?.("(prefers-color-scheme: light)")?.matches;
  const stored = localStorage.getItem(STORAGE_THEME_KEY);
  const initial = stored || (systemPrefersLight ? "light" : "dark");
  document.documentElement.dataset.theme = initial;
  icon.textContent = initial === "light" ? "☀" : "☾";

  toggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    localStorage.setItem(STORAGE_THEME_KEY, next);
    icon.textContent = next === "light" ? "☀" : "☾";
  });
}

function setupMobileMenu() {
  const btn = qs("#navToggle");
  const menu = qs("#navMenu");
  const links = qs("#navLinks");
  if (!btn || !menu || !links) return;

  const setOpen = (open) => {
    menu.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  btn.addEventListener("click", () => setOpen(!menu.classList.contains("is-open")));

  links.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    setOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });

  document.addEventListener("click", (e) => {
    if (!menu.classList.contains("is-open")) return;
    const target = e.target;
    if (target instanceof Element) {
      if (!menu.contains(target) && !btn.contains(target)) setOpen(false);
    }
  });
}

function setupReveal() {
  const items = qsa("[data-reveal]");
  if (items.length === 0) return;

  // Simple reveal-on-scroll (fade/slide). Items unobserve after first reveal.
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => io.observe(el));
}

function setupActiveNav() {
  const links = qsa(".nav__link[data-section]");
  const sections = links
    .map((a) => qs(`#${a.dataset.section}`))
    .filter(Boolean);
  if (links.length === 0 || sections.length === 0) return;

  // Highlight the nav link for the section currently in view.
  const setActive = (id) => {
    for (const a of links) a.classList.toggle("is-active", a.dataset.section === id);
  };

  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];
      if (!visible) return;
      setActive(visible.target.id);
    },
    {
      root: null,
      threshold: [0.2, 0.35, 0.5],
      rootMargin: `-${Math.round(0.25 * 74)}px 0px -55% 0px`,
    }
  );

  sections.forEach((s) => io.observe(s));
}

function setupSkillBars() {
  const fills = qsa("[data-fill]");
  if (fills.length === 0) return;

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const root = e.target;
        const fill = qs(".bar__fill", root);
        if (fill) fill.style.width = `${fill.dataset.fill}%`;
        io.unobserve(root);
      }
    },
    { threshold: 0.25 }
  );

  qsa("[data-skill]").forEach((el) => io.observe(el));
}

function setupTyping() {
  const el = qs("#typingText");
  if (!el) return;

  // Minimal typing animation (no dependencies).
  const phrases = ["Data Scientist", "ML Engineer", "AI Problem Solver"];
  const typeSpeed = 55;
  const deleteSpeed = 38;
  const holdMs = 900;

  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  const tick = () => {
    const current = phrases[phraseIdx];
    if (!isDeleting) {
      charIdx += 1;
      el.textContent = current.slice(0, charIdx);
      if (charIdx >= current.length) {
        isDeleting = true;
        window.setTimeout(tick, holdMs);
        return;
      }
      window.setTimeout(tick, typeSpeed);
      return;
    }

    charIdx -= 1;
    el.textContent = current.slice(0, Math.max(charIdx, 0));
    if (charIdx <= 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      window.setTimeout(tick, 220);
      return;
    }
    window.setTimeout(tick, deleteSpeed);
  };

  tick();
}

function setupToTop() {
  const btn = qs("#toTop");
  if (!btn) return;

  const onScroll = () => {
    btn.classList.toggle("is-visible", window.scrollY > 700);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function setupTilt() {
  const cards = qsa("[data-tilt]");
  if (cards.length === 0) return;

  const isReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  if (isReduced) return;

  for (const c of cards) {
    c.addEventListener("mousemove", (e) => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      const rx = (0.5 - y) * 8;
      const ry = (x - 0.5) * 10;
      c.style.transform = `translateY(-3px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    c.addEventListener("mouseleave", () => {
      c.style.transform = "";
    });
  }
}

function setupLoader() {
  const loader = qs("#loader");
  if (!loader) return;

  // Lightweight loading overlay for first paint.
  const hide = () => {
    loader.classList.add("is-hidden");
    window.setTimeout(() => loader.remove(), 520);
  };

  // Give the browser a brief moment to paint layout + fonts
  window.setTimeout(hide, 550);
}

function init() {
  // Dynamic content
  renderProjects();
  renderTestimonials();
  renderServices();
  renderSkills();

  // UI behaviors
  setupThemeToggle();
  setupMobileMenu();
  setupTyping();
  setupReveal();
  setupActiveNav();
  setupSkillBars();
  setupToTop();
  setupTilt();
  setupLoader();

  // Footer year
  const year = qs("#year");
  if (year) year.textContent = String(new Date().getFullYear());
}

document.addEventListener("DOMContentLoaded", init);

