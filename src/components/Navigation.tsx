const sections = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Navigation() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <a href="#hero" className="text-sm font-semibold tracking-wide text-zinc-100">
          PEDRO PERILLO
        </a>
        <ul className="flex items-center gap-4 text-sm text-zinc-300 sm:gap-6">
          {sections.map((section) => (
            <li key={section.href}>
              <a className="transition hover:text-blue-300" href={section.href}>
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
