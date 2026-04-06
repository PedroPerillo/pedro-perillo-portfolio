const links = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/pedroperillo/",
    icon: (
      <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
        <path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.06c.53-1 1.82-2.06 3.74-2.06C21.05 8.64 22 10.84 22 14v7h-4v-6.2c0-1.48-.03-3.38-2.06-3.38-2.06 0-2.38 1.6-2.38 3.27V21h-4V9Z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/pedroperillo",
    icon: (
      <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
        <path d="M12 .5A12 12 0 0 0 8.2 23.9c.6.1.82-.26.82-.58v-2.2c-3.33.73-4.03-1.43-4.03-1.43-.54-1.4-1.34-1.77-1.34-1.77-1.1-.75.08-.73.08-.73 1.2.08 1.84 1.25 1.84 1.25 1.08 1.87 2.83 1.33 3.52 1 .11-.79.42-1.33.77-1.64-2.66-.3-5.46-1.35-5.46-6A4.7 4.7 0 0 1 5.6 8.5a4.4 4.4 0 0 1 .12-3.24s1-.33 3.3 1.25a11.2 11.2 0 0 1 6 0c2.3-1.58 3.3-1.25 3.3-1.25.5 1.28.54 2.37.13 3.24a4.7 4.7 0 0 1 1.25 3.3c0 4.66-2.8 5.69-5.48 5.98.43.37.82 1.1.82 2.2v3.26c0 .32.22.7.82.58A12 12 0 0 0 12 .5Z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:pedroperillo@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
        <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3h15A2.5 2.5 0 0 1 22 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 18.5v-13Zm2.2-.5L12 10.8 19.8 5H4.2Zm15.8 2.46-7.4 5.5a1 1 0 0 1-1.2 0L4 7.46V18.5c0 .28.22.5.5.5h15c.28 0 .5-.22.5-.5V7.46Z" />
      </svg>
    ),
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-20 sm:px-10"
    >
      <h2 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
        Contact
      </h2>
      <p className="mt-4 max-w-2xl text-zinc-300">
        If you want to connect, collaborate, or discuss a project, I would love
        to hear from you.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.label === "Email" ? undefined : "_blank"}
            rel={link.label === "Email" ? undefined : "noreferrer"}
            className="inline-flex items-center gap-2 rounded-md border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-100 transition hover:border-blue-400 hover:text-blue-300"
          >
            {link.icon}
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}
