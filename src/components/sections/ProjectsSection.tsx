const projects = [
  {
    name: "AGROPEC ID PERU",
    description:
      "A livestock traceability platform developed solo for a Peruvian company.",
    stack: ["React Native", "Firebase"],
    whyItMatters:
      "It improves transparency and trust in livestock operations with clear, reliable tracking.",
  },
  {
    name: "AI Agents for Podcast",
    description:
      "A content automation system that generates and schedules podcast support workflows, including a daily scripture feature.",
    stack: ["Python", "API Integrations", "Cron Jobs"],
    whyItMatters:
      "It removes repetitive work and helps content creators stay consistent at scale.",
  },
  {
    name: "gavajuices.com",
    description: "A business website created for a family startup.",
    stack: ["Next.js", "Vercel"],
    whyItMatters:
      "It gives a growing family business a strong online presence and clearer customer access.",
  },
  {
    name: "Nutrition App",
    description:
      "A collaborative mobile app project built with friends to support healthier habits.",
    stack: ["Mobile App", "Team Collaboration"],
    whyItMatters:
      "It focuses on making everyday wellness easier and more accessible.",
  },
];

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-20 sm:px-10"
    >
      <h2 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
        Projects
      </h2>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.name}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
          >
            <h3 className="text-xl font-semibold text-zinc-100">{project.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-zinc-700 bg-zinc-800 px-3 py-1 text-xs font-medium text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-5 rounded-lg border border-blue-500/30 bg-blue-500/10 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-300">
                Why It Matters
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {project.whyItMatters}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
