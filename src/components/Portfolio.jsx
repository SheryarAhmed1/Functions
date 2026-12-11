import React from "react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Tripster Booking UI",
    description:
      "A modern hotel booking landing page featuring a bento destination grid, floating search bar, and responsive property cards.",
    tags: ["React", "Tailwind CSS", "Lucide Icons"],
    link: "#",
  },
  {
    id: 2,
    title: "Creator Profile Cards",
    description:
      "Reusable profile card system with dynamic props mapping, social badges, and layered avatar styling.",
    tags: ["React", "Props Drilling", "Tailwind CSS"],
    link: "#",
  },
  {
    id: 3,
    title: "Personal Portfolio",
    description:
      "Multi-page React application powered by React Router with clean typography and responsive layouts.",
    tags: ["React Router", "Vite", "Tailwind CSS"],
    link: "#",
  },
];

const Portfolio = () => {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      {/* Header */}
      <div className="max-w-xl">
        <p className="text-sm font-medium text-neutral-500">Selected Work</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
          Portfolio
        </h1>
        <p className="mt-4 text-base leading-relaxed text-neutral-600">
          A collection of frontend projects and UI components built with React
          and Tailwind CSS.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col justify-between rounded-3xl border border-neutral-200/80 bg-white p-6 transition hover:border-neutral-300 hover:shadow-md" 
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-lg font-semibold text-neutral-900">
                  {project.title}
                </h2>
                <a
                  href={project.link}
                  aria-label={`Open ${project.title}`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition group-hover:bg-neutral-900 group-hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                {project.description}
              </p>
            </div>

            {/* Tech Stack Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};

export default Portfolio;