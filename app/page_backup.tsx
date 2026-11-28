
"use client";

import { useMemo, useState } from "react";

const projects = [
  {
    name: "AI Career & College Assistant",
    category: "GenAI",
    description:
      "Ask questions about college documents, explore career roadmaps and prepare for interviews.",
    tech: "Python · Streamlit · Gemini · RAG",
    icon: "🤖",
    color: "from-violet-500/20 to-indigo-500/5",
    demo: "",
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
    demo: "",
    github: "https://github.com/NegiGlitch-01/fraud-detection-system",
  },
  {
    name: "Employee Attrition Prediction",
    category: "Machine Learning",
    description:
      "Explore employee attrition predictions using a machine learning model.",
    tech: "Python · Pandas · Scikit-learn",
    icon: "📊",
    color: "from-cyan-500/20 to-blue-500/5",
    demo: "",
    github: "https://github.com/NegiGlitch-01",
  },
  {
    name: "Heart Disease Prediction",
    category: "Machine Learning",
    description:
      "Explore a machine learning application for heart disease risk prediction.",
    tech: "Python · SVM · Streamlit",
    icon: "❤️",
    color: "from-pink-500/20 to-red-500/5",
    demo: "",
    github: "https://github.com/NegiGlitch-01",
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

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        category === "All" || project.category === category;

      const text = (
        project.name +
        " " +
        project.description +
        " " +
        project.tech +
        " " +
        project.category
      ).toLowerCase();

      return matchesCategory && text.includes(search.toLowerCase());
    });
  }, [search, category]);

  return (
    <main className="min-h-screen bg-[#080b14] text-white">
      <nav className="sticky top-0 z-20 border-b border-white/10 bg-[#080b14]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-xl font-black">
              P
            </span>
            <span className="text-xl font-bold tracking-tight">
              Project<span className="text-violet-400">Verse</span>
            </span>
          </a>

          <a
            href="https://github.com/NegiGlitch-01"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/15 px-4 py-2 text-sm transition hover:border-violet-400 hover:bg-white/5"
          >
            GitHub ↗
          </a>
        </div>
      </nav>

      <section className="relative overflow-hidden px-5 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-28">
        <div className="pointer-events-none absolute left-1/2 top-0 -z-0 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[110px]" />

        <div className="relative mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-400/10 px-4 py-2 text-sm text-violet-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            One hub. Multiple projects. Endless possibilities.
          </div>

          <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Discover projects.
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
              Experience the AI.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            Explore real-world AI, machine learning and data analytics
            projects. Discover how they work, try live demos and explore
            the technology behind them.
          </p>

          <a
            href="#projects"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 font-semibold transition hover:bg-violet-500"
          >
            Explore Projects ↓
          </a>

          <div className="mx-auto mt-14 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-7">
            <div>
              <p className="text-2xl font-bold">{projects.length}</p>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Projects listed
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold">04+</p>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Tech categories
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold">24/7</p>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Explore anytime
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="projects"
        className="mx-auto max-w-7xl px-5 pb-24 sm:px-8"
      >
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
              The collection
            </p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              Explore Projects
            </h2>
            <p className="mt-2 text-slate-400">
              Find a project and discover what it can do.
            </p>
          </div>
          <p className="text-sm text-slate-500">
            {filteredProjects.length} projects found
          </p>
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
              className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${
                category === item
                  ? "border-violet-500 bg-violet-600 text-white"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/30 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:bg-white/[0.045]"
            >
              <div
                className={`flex h-36 items-center justify-center bg-gradient-to-br ${project.color}`}
              >
                <span className="text-6xl transition duration-300 group-hover:scale-110">
                  {project.icon}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="mb-3">
                  <span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs text-violet-300">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold">{project.name}</h3>

                <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">
                  {project.description}
                </p>

                <p className="mb-5 mt-4 text-xs leading-5 text-slate-500">
                  {project.tech}
                </p>

                <div className="flex gap-3">
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 rounded-lg bg-violet-600 px-3 py-2.5 text-center text-sm font-semibold transition hover:bg-violet-500"
                    >
                      Live Demo ↗
                    </a>
                  ) : (
                    <span className="flex-1 rounded-lg border border-amber-400/20 bg-amber-400/5 px-2 py-2.5 text-center text-xs text-amber-300">
                      Demo link pending
                    </span>
                  )}

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-white/10 px-3 py-2.5 text-sm transition hover:bg-white/10"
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

      <footer className="border-t border-white/10 px-5 py-8 text-center">
        <p className="font-semibold">
          Project<span className="text-violet-400">Verse</span>
        </p>
        <p className="mt-2 text-sm text-slate-500">
          Built to showcase ideas, code and real-world projects.
        </p>
      </footer>
    </main>
  );
}
