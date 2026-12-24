import { Reveal } from "@/components/ui/reveal";
import { PROJECTS } from "@/data/portfolio";

export function ProjectSection({ id }: { id?: string }) {
  return (
    <section id={id} className="py-24 md:py-32 border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="text-sm font-medium text-accent-ink mb-4">{PROJECTS.badge}</p>
          <h2 className="font-heading text-4xl md:text-5xl text-foreground leading-tight mb-4">
            {PROJECTS.heading}
          </h2>
          <p className="text-base text-muted-foreground max-w-xl mb-14">{PROJECTS.description}</p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {PROJECTS.items.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 0.1} className="h-full">
            <article className="lift flex h-full flex-col rounded-2xl border border-border bg-card p-7">
              <p className="text-sm font-medium text-accent-ink">{project.category}</p>
              <h3 className="font-heading text-2xl text-foreground mt-2">{project.title}</h3>

              <ul className="mt-4 space-y-2 grow">
                {project.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>

              <ul className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
