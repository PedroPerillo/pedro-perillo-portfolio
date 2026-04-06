export function HeroSection() {
  return (
    <section
      id="hero"
      className="mx-auto flex min-h-[80vh] w-full max-w-6xl flex-col justify-center px-6 py-24 sm:px-10"
    >
      <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-blue-400">
        Welcome
      </p>
      <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl md:text-6xl">
        Pedro Perillo
      </h1>
      <p className="mt-4 text-lg font-medium text-zinc-200 sm:text-xl">
        Software Developer. Disciple. Builder.
      </p>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
        I create useful digital products that connect thoughtful design with
        practical engineering.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href="#projects"
          className="rounded-md bg-blue-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-blue-400"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="rounded-md border border-zinc-700 px-6 py-3 text-sm font-semibold text-zinc-100 transition hover:border-blue-400 hover:text-blue-300"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
}
