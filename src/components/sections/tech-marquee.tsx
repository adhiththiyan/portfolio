const ITEMS = [
  "Next.js", "React.js", "TypeScript", "Node.js", "Express.js", "FastAPI",
  "Python", "PostgreSQL", "Tailwind CSS", "Docker", "Google Cloud", "Firebase", "JWT", "RBAC",
];

export function TechMarquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee overflow-hidden border-t border-border py-5" aria-label="Technologies I work with">
      <ul className="marquee-track flex w-max gap-3" aria-hidden={false}>
        {row.map((t, i) => (
          <li key={`${t}-${i}`} className="rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground" aria-hidden={i >= ITEMS.length}>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
