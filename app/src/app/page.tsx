"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Project = {
  name: string;
  category: string;
  description: string;
  tech: string;
  icon: string;
  color: string;
  demo: string;
  github: string;
};

const projects: Project[] = [
  {
    name: "AI Career & College Assistant",
    category: "GenAI",
    description:
      "Ask questions about college documents, explore career roadmaps and prepare for interviews.",
    tech: "Python · Streamlit · Gemini · RAG",
    icon: "🤖",
    color: "from-violet-500/20 to-indigo-500/5",
    demo: "https://ai-career-college-assistant.streamlit.app",
    github: "https://github.com/NegiGlitch-01",
  },
  {
    name: "AI Fraud Detection System",
    category: "Machine Learning",
    description:
      "Analyze transaction details and predict potentially fraudulent transactions.",
    tech: "Python · Pandas · Scikit-learn · Streamlit",
    icon: "🛡️",
    color: "from-rose-500/20 to-orange-500/5",
    demo: "https://fraud-detection-system-cn6gsca7294sgz98vwo8py.streamlit.app",
    github: "https://github.com/NegiGlitch-01/fraud-detection-system",
  },
  {
    name: "Employee Attrition Prediction",
    category: "Machine Learning",
    description:
      "Explore employee attrition predictions using a machine learning model.",
    tech: "Python · Pandas · Scikit-learn · Streamlit",
    icon: "📊",
    color: "from-cyan-500/20 to-blue-500/5",
    demo: "https://employee-attrition-prediction-ndt8hdxpfwkpg5c5sqma98.streamlit.app",
    github: "https://github.com/NegiGlitch-01",
  },
  {
    name: "HeartGuard AI",
    category: "Machine Learning",
    description:
      "Explore a machine learning application for heart disease risk prediction.",
    tech: "Python · SVM · Streamlit",
    icon: "❤️",
    color: "from-pink-500/20 to-red-500/5",
    demo: "https://heartguard-ai-negi.streamlit.app",
    github: "https://github.com/NegiGlitch-01/HeartGuard-AI",
  },
  {
    name: "E-Commerce Data Analysis",
    category: "Data Analytics",
    description:
      "Analyze e-commerce data to discover sales patterns and business insights.",
    tech: "Python · SQL · Pandas · Jupyter",
    icon: "🛒",
    color: "from-amber-500/20 to-yellow-500/5",
    demo: "",
    github: "https://github.com/NegiGlitch-01",
  },
  {
    name: "Next Word Prediction",
    category: "Deep Learning",
    description:
      "Explore an LSTM-based model that predicts the next word in a sequence.",
    tech: "Python · TensorFlow · LSTM",
    icon: "✍️",
    color: "from-emerald-500/20 to-teal-500/5",
    demo: "",
    github: "https://github.com/NegiGlitch-01",
  },
];

const categories = [
  "All",
  "GenAI",
  "Machine Learning",
  "Data Analytics",
  "Deep Learning",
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
    let particles: { x: number; y: number; z: number; r: number; speed: number }[] = [];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.7);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(125, Math.floor((width * height) / 7800));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: 0.35 + Math.random() * 0.9,
        r: 0.6 + Math.random() * 1.7,
        speed: 0.12 + Math.random() * 0.45,
      }));
    };

    const draw = () => {
      tick += reduceMotion ? 0 : 0.006;
      ctx.clearRect(0, 0, width, height);

      // Deep-space glow
      const glow = ctx.createRadialGradient(width * 0.67, height * 0.42, 5, width * 0.67, height * 0.42, Math.max(width, height) * 0.75);
      glow.addColorStop(0, "rgba(83, 49, 190, 0.24)");
      glow.addColorStop(0.48, "rgba(14, 95, 150, 0.09)");
      glow.addColorStop(1, "rgba(4, 7, 18, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Particle universe and nearby connections
      particles.forEach((p, i) => {
        if (!reduceMotion) {
          p.y -= p.speed * p.z;
          p.x += Math.sin(tick * 2 + i) * 0.19;
        }
        if (p.y < -8) { p.y = height + 8; p.x = Math.random() * width; }
        if (p.x < -8) p.x = width + 8;
        if (p.x > width + 8) p.x = -8;
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(111, 140, 255, ${(1 - dist / 100) * 0.15})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.z, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(184, 198, 255, ${0.35 + p.z * 0.48})`;
        ctx.fill();
      });

      // Living AI brain: orbit rings and a web of glowing neural nodes
      const cx = width * (width < 650 ? 0.72 : 0.76);
      const cy = height * 0.42;
      const rx = Math.min(width * (width < 650 ? 0.25 : 0.17), 205);
      const ry = Math.min(height * 0.22, 165);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.sin(tick * 0.7) * 0.1);
      [0, 1, 2].forEach((ring) => {
        ctx.beginPath();
        ctx.ellipse(0, 0, rx * (0.65 + ring * 0.16), ry * (0.62 + ring * 0.12), tick * (ring % 2 ? -0.17 : 0.13), 0, Math.PI * 2);
        ctx.strokeStyle = ring === 1 ? "rgba(47, 221, 255, 0.23)" : "rgba(159, 104, 255, 0.2)";
        ctx.lineWidth = 1;
        ctx.stroke();
      });
      const nodes = Array.from({ length: 35 }, (_, i) => {
        const angle = i * 2.399 + tick * (i % 2 ? 0.22 : -0.16);
        const spread = 0.22 + ((i * 17) % 100) / 130;
        return { x: Math.cos(angle) * rx * spread, y: Math.sin(angle) * ry * spread };
      });
      nodes.forEach((node, i) => {
        nodes.slice(i + 1).forEach((other) => {
          if (Math.hypot(node.x - other.x, node.y - other.y) < Math.min(rx, ry) * 0.58) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = "rgba(85, 206, 255, 0.22)";
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        });
        ctx.beginPath();
        ctx.arc(node.x, node.y, 1.9 + Math.sin(tick * 5 + i) * 0.55, 0, Math.PI * 2);
        ctx.fillStyle = i % 4 === 0 ? "#d7a8ff" : "#65e7ff";
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#5c8dff";
        ctx.fill();
        ctx.shadowBlur = 0;
      });
      ctx.restore();

      // 3D data city: perspective floor and animated data towers
      const baseY = height * 0.91;
      const cityCenter = width * 0.76;
      ctx.strokeStyle = "rgba(91, 123, 255, 0.13)";
      ctx.lineWidth = 1;
      for (let k = -8; k <= 8; k++) {
        ctx.beginPath();
        ctx.moveTo(cityCenter + k * 20, baseY);
        ctx.lineTo(cityCenter + k * 78, height * 0.61);
        ctx.stroke();
      }
      for (let k = 0; k < 8; k++) {
        const y = baseY - k * k * 3.1;
        ctx.beginPath();
        ctx.moveTo(width * 0.43, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      for (let i = 0; i < 17; i++) {
        const x = cityCenter - 210 + i * 25;
        const towerH = 20 + (Math.sin(i * 4.1 + tick * 2) + 1) * 34 + ((i * 13) % 34);
        const y = baseY - towerH;
        const w = 12 + (i % 3) * 3;
        const grad = ctx.createLinearGradient(x, y, x + w, baseY);
        grad.addColorStop(0, "rgba(91, 220, 255, 0.72)");
        grad.addColorStop(1, "rgba(92, 64, 220, 0.08)");
        ctx.fillStyle = grad;
        ctx.fillRect(x, y, w, towerH);
        ctx.strokeStyle = "rgba(127, 205, 255, 0.62)";
        ctx.strokeRect(x, y, w, towerH);
        for (let winY = y + 8; winY < baseY - 4; winY += 10) {
          ctx.fillStyle = `rgba(164, 239, 255, ${0.18 + (Math.sin(tick * 3 + i + winY) + 1) * 0.12})`;
          ctx.fillRect(x + 3, winY, Math.max(2, w - 6), 2);
        }
      }

      if (!reduceMotion) raf = window.requestAnimationFrame(draw);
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
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080b14] via-[#080b14]/75 to-[#080b14]/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080b14] via-transparent to-[#080b14]/25" />
    </div>
  );
}

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory = category === "All" || project.category === category;
      const text = `${project.name} ${project.description} ${project.tech} ${project.category}`.toLowerCase();
      return matchesCategory && text.includes(search.toLowerCase());
    });
  }, [search, category]);

  return (
    <main className="min-h-screen bg-[#080b14] text-white">
      <nav className="sticky top-0 z-30 border-b border-white/10 bg-[#080b14]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-xl font-black shadow-lg shadow-violet-900/40">P</span>
            <span className="text-xl font-bold tracking-tight">Project<span className="text-violet-400">Verse</span></span>
          </a>
          <div className="flex items-center gap-3">
            <a href="#projects" className="hidden text-sm text-slate-300 transition hover:text-white sm:inline">Projects</a>
            <a href="https://github.com/NegiGlitch-01" target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-4 py-2 text-sm transition hover:border-violet-400 hover:bg-white/5">GitHub ↗</a>
          </div>
        </div>
      </nav>

      <section id="home" className="relative flex min-h-[calc(100svh-73px)] items-center overflow-hidden px-5 py-20 sm:px-8 sm:py-24">
        <ProjectVerseScene />
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-400/10 px-4 py-2 text-sm text-violet-200 backdrop-blur-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              One hub. Multiple projects. Endless possibilities.
            </div>
            <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Discover projects.<br />
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">Experience the AI.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              Explore real-world AI, machine learning and data analytics projects. Try live demos and discover the technology behind them.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 font-semibold shadow-lg shadow-violet-900/30 transition hover:-translate-y-0.5 hover:bg-violet-500">Explore Projects ↓</a>
              <a href="https://github.com/NegiGlitch-01" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 font-semibold backdrop-blur transition hover:border-cyan-300/50 hover:bg-white/[0.08]">Explore GitHub ↗</a>
            </div>
            <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-7">
              <div><p className="text-2xl font-bold">{projects.length}</p><p className="mt-1 text-xs text-slate-400 sm:text-sm">Projects listed</p></div>
              <div><p className="text-2xl font-bold">04</p><p className="mt-1 text-xs text-slate-400 sm:text-sm">Live demos</p></div>
              <div><p className="text-2xl font-bold">24/7</p><p className="mt-1 text-xs text-slate-400 sm:text-sm">Explore anytime</p></div>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-5 right-6 hidden items-center gap-2 text-xs uppercase tracking-[0.25em] text-slate-500 lg:flex"><span className="h-px w-8 bg-cyan-300/60" /> AI · DATA · INNOVATION</div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-5 pb-24 pt-14 sm:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">The collection</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Explore Projects</h2>
            <p className="mt-2 text-slate-400">Choose a project to explore its live demo or source code.</p>
          </div>
          <p className="text-sm text-slate-500">{filteredProjects.length} projects found</p>
        </div>

        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search projects, tools or technologies..."
          aria-label="Search projects"
          className="mb-6 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-500 focus:border-violet-400/70"
        />

        <div className="mb-9 flex gap-2 overflow-x-auto pb-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${category === item ? "border-violet-500 bg-violet-600 text-white" : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/30 hover:text-white"}`}
            >{item}</button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article key={project.name} className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-white/[0.045]">
              <div className={`relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br ${project.color}`}>
                <div className="absolute h-24 w-24 rounded-full bg-violet-400/10 blur-2xl transition group-hover:bg-cyan-300/20" />
                <span className="relative text-6xl transition duration-300 group-hover:scale-110">{project.icon}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="mb-3"><span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs text-violet-300">{project.category}</span></div>
                <h3 className="text-lg font-bold">{project.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">{project.description}</p>
                <p className="mb-5 mt-4 text-xs leading-5 text-slate-500">{project.tech}</p>
                <div className="flex gap-3">
                  {project.demo ? (
                    <a href={project.demo} target="_blank" rel="noreferrer" className="flex-1 rounded-lg bg-violet-600 px-3 py-2.5 text-center text-sm font-semibold transition hover:bg-violet-500">Live Demo ↗</a>
                  ) : (
                    <span className="flex-1 rounded-lg border border-amber-400/20 bg-amber-400/5 px-2 py-2.5 text-center text-xs text-amber-300">Demo link pending</span>
                  )}
                  <a href={project.github} target="_blank" rel="noreferrer" className="rounded-lg border border-white/10 px-3 py-2.5 text-sm transition hover:bg-white/10">GitHub ↗</a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/15 py-16 text-center">
            <p className="text-lg font-semibold">No projects found</p>
            <p className="mt-2 text-sm text-slate-500">Try another keyword or select a different category.</p>
            <button onClick={() => { setSearch(""); setCategory("All"); }} className="mt-4 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold">Clear filters</button>
          </div>
        )}
      </section>

      <footer className="border-t border-white/10 px-5 py-8 text-center">
        <p className="font-semibold">Project<span className="text-violet-400">Verse</span></p>
        <p className="mt-2 text-sm text-slate-500">Built to showcase ideas, code and real-world projects.</p>
        <p className="mt-2 text-xs text-slate-600">AI · Machine Learning · Data Analytics</p>
      </footer>
    </main>
  );
}