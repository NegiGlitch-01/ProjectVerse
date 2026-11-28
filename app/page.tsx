
"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Project = {
  name: string;
  category: string;
  description: string;
  tech: string;
  image: string;
  rightImage: string;
  demo: string;
  github: string;
  steps: string[];
  detail: string;
};

const projects: Project[] = [
  {
    name: "AI Career & College Assistant",
    category: "GenAI",
    description:
      "An AI-powered assistant that answers your questions like ChatGPT. Ask anything about careers, college documents, skills, interview preparation and career roadmaps.",
    tech: "Python · Streamlit · Gemini · RAG",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=90",
    rightImage:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1400&q=90",
    demo: "https://ai-career-college-assistant.streamlit.app",
    github: "https://github.com/NegiGlitch-01",
    steps: [
      "Ask any question",
      "AI understands your query",
      "Get an intelligent answer"
    ],
    detail:
      "Explore career opportunities, get guidance for your future, understand college PDFs and prepare for interviews with an AI assistant."
  },
  {
    name: "AI Fraud Detection System",
    category: "Machine Learning",
    description:
      "A machine learning system that analyzes transaction details and predicts potentially fraudulent transactions.",
    tech: "Python · Pandas · Scikit-learn · Streamlit",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1000&q=90",
    rightImage:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=90",
    demo: "https://fraud-detection-system-cn6gsca7294sgz98vwo8py.streamlit.app",
    github: "https://github.com/NegiGlitch-01/fraud-detection-system",
    steps: [
      "Enter transaction details",
      "AI model analyzes patterns",
      "View fraud prediction"
    ],
    detail:
      "The model studies transaction patterns and helps identify suspicious activity through machine learning predictions."
  },
  {
    name: "Employee Attrition Prediction",
    category: "Machine Learning",
    description:
      "Predict whether employees may leave an organization using machine learning and employee-related information.",
    tech: "Python · Pandas · Scikit-learn · Streamlit",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=90",
    rightImage:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=90",
    demo: "https://employee-attrition-prediction-ndt8hdxpfwkpg5c5sqma98.streamlit.app",
    github: "https://github.com/NegiGlitch-01",
    steps: [
      "Enter employee details",
      "Model evaluates risk factors",
      "View attrition prediction"
    ],
    detail:
      "An analytics-focused project that explores employee data and predicts attrition patterns to support better business decisions."
  },
  {
    name: "HeartGuard AI",
    category: "Machine Learning",
    description:
      "A machine learning application that estimates heart disease risk using health-related input values.",
    tech: "Python · SVM · Scikit-learn · Streamlit",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=90",
    rightImage:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=90",
    demo: "https://heartguard-ai-negi.streamlit.app",
    github: "https://github.com/NegiGlitch-01/HeartGuard-AI",
    steps: [
      "Enter health parameters",
      "SVM model processes values",
      "View risk prediction"
    ],
    detail:
      "A healthcare machine learning project designed to demonstrate predictive analysis. It is not a substitute for medical advice."
  },
  {
    name: "E-Commerce Data Analysis",
    category: "Data Analytics",
    description:
      "Analyze e-commerce data to discover sales patterns, customer trends and useful business insights.",
    tech: "Python · SQL · Pandas · Jupyter",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=90",
    rightImage:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=90",
    demo: "",
    github: "https://github.com/NegiGlitch-01",
    steps: [
      "Load and clean data",
      "Analyze sales with SQL",
      "Discover business insights"
    ],
    detail:
      "A data analysis project focused on cleaning, exploring and understanding e-commerce data to identify meaningful trends."
  },
  {
    name: "Next Word Prediction",
    category: "Deep Learning",
    description:
      "An LSTM-based deep learning model that predicts the next word based on the text entered by the user.",
    tech: "Python · TensorFlow · LSTM",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cDEd277a?auto=format&fit=crop&w=1000&q=90",
    rightImage:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=90",
    demo: "",
    github: "https://github.com/NegiGlitch-01",
    steps: [
      "Enter a text sequence",
      "LSTM learns text patterns",
      "Get the next word prediction"
    ],
    detail:
      "A natural language processing project that uses a trained neural network to understand text sequences and predict the next word."
  }
];

const categories = [
  "All",
  "GenAI",
  "Machine Learning",
  "Data Analytics",
  "Deep Learning"
];

function ProjectVerseScene() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    let tick = 0;

    let particles: {
      x: number;
      y: number;
      z: number;
      r: number;
      speed: number;
    }[] = [];

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.7);

      width = rect.width;
      height = rect.height;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(
        125,
        Math.floor((width * height) / 7800)
      );

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: 0.35 + Math.random() * 0.9,
        r: 0.6 + Math.random() * 1.7,
        speed: 0.12 + Math.random() * 0.45
      }));
    };

    const draw = () => {
      tick += reduceMotion ? 0 : 0.006;
      ctx.clearRect(0, 0, width, height);

      const glow = ctx.createRadialGradient(
        width * 0.68,
        height * 0.42,
        5,
        width * 0.68,
        height * 0.42,
        Math.max(width, height) * 0.75
      );

      glow.addColorStop(0, "rgba(83,49,190,0.24)");
      glow.addColorStop(0.48, "rgba(14,95,150,0.09)");
      glow.addColorStop(1, "rgba(4,7,18,0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Particle Universe
      particles.forEach((p, i) => {
        if (!reduceMotion) {
          p.y -= p.speed * p.z;
          p.x += Math.sin(tick * 2 + i) * 0.19;
        }

        if (p.y < -8) {
          p.y = height + 8;
          p.x = Math.random() * width;
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(111,140,255,${
              (1 - dist / 100) * 0.15
            })`;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.z, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(184,198,255,0.8)";
        ctx.fill();
      });

      // 3D Data City
      const baseY = height * 0.91;
      const cityCenter = width * 0.76;

      ctx.strokeStyle = "rgba(91,123,255,0.13)";

      for (let k = -8; k <= 8; k++) {
        ctx.beginPath();
        ctx.moveTo(cityCenter + k * 20, baseY);
        ctx.lineTo(cityCenter + k * 78, height * 0.61);
        ctx.stroke();
      }

      for (let i = 0; i < 17; i++) {
        const x = cityCenter - 210 + i * 25;
        const towerH =
          20 + (Math.sin(i * 4.1 + tick * 2) + 1) * 34 +
          ((i * 13) % 34);

        const y = baseY - towerH;
        const w = 12 + (i % 3) * 3;

        const grad = ctx.createLinearGradient(x, y, x + w, baseY);
        grad.addColorStop(0, "rgba(91,220,255,0.72)");
        grad.addColorStop(1, "rgba(92,64,220,0.08)");

        ctx.fillStyle = grad;
        ctx.fillRect(x, y, w, towerH);
        ctx.strokeStyle = "rgba(127,205,255,0.62)";
        ctx.strokeRect(x, y, w, towerH);

        for (let winY = y + 8; winY < baseY - 4; winY += 10) {
          ctx.fillStyle = "rgba(164,239,255,0.35)";
          ctx.fillRect(x + 3, winY, Math.max(2, w - 6), 2);
        }
      }

      if (!reduceMotion) {
        raf = window.requestAnimationFrame(draw);
      }
    };

    resize();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080b14] via-[#080b14]/75 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080b14] via-transparent to-[#080b14]/20" />
    </div>
  );
}

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        category === "All" || project.category === category;

      const text = (
        project.name +
        project.description +
        project.tech +
        project.category
      ).toLowerCase();

      return matchesCategory && text.includes(search.toLowerCase());
    });
  }, [search, category]);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#080b14] text-white">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-30 border-b border-white/10 bg-[#080b14]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-xl font-black">
              P
            </span>
            <span className="text-xl font-bold">
              Project<span className="text-violet-400">Verse</span>
            </span>
          </a>

          <div className="flex items-center gap-5">
            <a href="#projects" className="text-sm text-slate-300 hover:text-white">
              Projects
            </a>
            <a
              href="https://github.com/NegiGlitch-01"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 px-4 py-2 text-sm hover:border-violet-400"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </nav>

      {/* HERO DASHBOARD */}
      <section
        id="home"
        className="relative flex min-h-[calc(100svh-73px)] items-center overflow-hidden px-5 py-20 sm:px-8"
      >
        <ProjectVerseScene />

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-400/10 px-4 py-2 text-sm text-violet-200">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              One hub. Multiple projects. Endless possibilities.
            </div>

            <h1 className="text-4xl font-black leading-tight sm:text-6xl lg:text-7xl">
              Discover projects.
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                Experience the AI.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              Explore real-world AI, machine learning and data analytics projects.
              Try live demos and discover the technology behind them.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-xl bg-violet-600 px-6 py-3.5 font-semibold transition hover:bg-violet-500"
              >
                Explore Projects ↓
              </a>
              <a
                href="https://github.com/NegiGlitch-01"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-white/15 px-6 py-3.5 font-semibold hover:bg-white/10"
              >
                Explore GitHub ↗
              </a>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-7">
              <div>
                <p className="text-2xl font-bold">06</p>
                <p className="mt-1 text-sm text-slate-400">Projects listed</p>
              </div>
              <div>
                <p className="text-2xl font-bold">04</p>
                <p className="mt-1 text-sm text-slate-400">Live demos</p>
              </div>
              <div>
                <p className="text-2xl font-bold">24/7</p>
                <p className="mt-1 text-sm text-slate-400">Explore anytime</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-5 right-6 hidden text-xs uppercase tracking-[0.25em] text-slate-500 lg:block">
          AI · DATA · INNOVATION
        </div>
      </section>

      {/* PROJECT COLLECTION */}
      <section
        id="projects"
        className="mx-auto max-w-7xl px-5 pb-24 pt-14 sm:px-8"
      >
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
            The Collection
          </p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Explore Projects
          </h2>
          <p className="mt-2 text-slate-400">
            Explore each project, understand how it works and try its demo.
          </p>
        </div>

        {/* SEARCH */}
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search projects, tools or technologies..."
          aria-label="Search projects"
          className="mb-6 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-white outline-none placeholder:text-slate-500 focus:border-violet-400"
        />

        {/* FILTERS */}
        <div className="mb-9 flex gap-2 overflow-x-auto pb-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${
                category === item
                  ? "border-violet-500 bg-violet-600 text-white"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="mb-5 text-sm text-slate-500">
          {filteredProjects.length} projects found
        </p>

        {/* HORIZONTAL PROJECT ROWS */}
        <div className="space-y-7">
          {filteredProjects.map((project, index) => (
            <article
              key={project.name}
              className="grid overflow-hidden rounded-2xl border border-violet-400/25 bg-[#10131e] shadow-[0_15px_45px_rgba(40,30,120,0.12)] lg:grid-cols-[0.85fr_1.15fr]"
            >
              {/* LEFT SIDE */}
              <div className="flex min-w-0 flex-col border-b border-white/10 p-5 sm:p-7 lg:border-b-0 lg:border-r">
                <div className="relative mb-5 flex h-48 items-center justify-center overflow-hidden rounded-xl bg-[#080d1c] sm:h-56">
                  <img
                    src={project.image}
                    alt={project.name}
                    loading="lazy"
                    className="h-full w-full object-contain p-2 transition duration-700 hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 border border-cyan-300/20 rounded-xl" />
                </div>

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-400">
                  Featured Project {String(index + 1).padStart(2, "0")}
                </p>

                <h3 className="mt-3 text-xl font-bold sm:text-2xl">
                  {project.name}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.split(" · ").map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-xs text-violet-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* RIGHT SIDE */}
              <div className="flex min-w-0 flex-col p-5 sm:p-7">
                <div className="relative mb-5 h-40 overflow-hidden rounded-xl border border-white/10 bg-[#080d1c] sm:h-48">
                  <img
                    src={project.rightImage}
                    alt={`${project.name} project theme`}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080b14]/50 to-transparent" />
                  <span className="absolute bottom-3 right-4 rounded-md border border-white/20 bg-black/60 px-3 py-1 text-xs tracking-wider text-white">
                    PROJECTVERSE · {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h4 className="text-base font-bold text-white">
                  How It Works
                </h4>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-3">
                  {project.steps.map((step, stepIndex) => (
                    <div key={step} className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-600 text-sm font-bold shadow-lg shadow-violet-900/40">
                        {stepIndex + 1}
                      </span>
                      <p className="text-sm leading-5 text-slate-300">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.025] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    About this project
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {project.detail}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg bg-violet-600 px-6 py-3 text-sm font-bold transition hover:bg-violet-500"
                    >
                      Live Demo ↗
                    </a>
                  ) : (
                    <span className="rounded-lg border border-amber-400/20 bg-amber-400/5 px-5 py-3 text-sm text-amber-300">
                      Demo link pending
                    </span>
                  )}

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold transition hover:bg-white/10"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/15 py-16 text-center">
            <p className="text-lg font-semibold">No projects found</p>
            <p className="mt-2 text-sm text-slate-500">
              Try another keyword or select a different category.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
              className="mt-4 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-5 py-8 text-center">
        <p className="font-semibold">
          Project<span className="text-violet-400">Verse</span>
        </p>
        <p className="mt-2 text-sm text-slate-500">
          Built by Karan Negi 👽🤷‍♂️ to showcase ideas, code and real-world projects.
        </p>
        <p className="mt-2 text-xs text-slate-600">
          AI · Machine Learning · Data Analytics
        </p>
      </footer>
    </main>
  );
}
