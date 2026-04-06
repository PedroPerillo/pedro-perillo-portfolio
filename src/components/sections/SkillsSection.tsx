const skills = [
  "JavaScript",
  "Python",
  "TypeScript",
  "React Native",
  "Next.js",
  "Firebase",
  "Vercel",
  "Node.js",
  "Git",
  "AI/LLM Integration",
];

export function SkillsSection() {
  return (
    <section id="skills" className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10">
      <h2 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
        Skills
      </h2>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {skills.map((skill) => (
          <div
            key={skill}
            className="rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-3 text-center text-sm font-medium text-zinc-200 transition hover:border-blue-500/60 hover:text-blue-300"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
