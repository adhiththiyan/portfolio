import { Reveal } from "@/components/ui/reveal";
import { EXPERIENCE } from "@/data/portfolio";

export function ExperienceSection({ id }: { id?: string }) {
  return (
    <section id={id} className="py-24 md:py-32 border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="text-sm font-medium text-accent-ink mb-4">{EXPERIENCE.badge}</p>
          <h2 className="font-heading text-4xl md:text-5xl text-foreground leading-tight mb-4">
            {EXPERIENCE.heading}
          </h2>
          <p className="text-base text-muted-foreground max-w-xl mb-14">{EXPERIENCE.bio}</p>
        </Reveal>

        <ol className="relative space-y-6 border-l border-border pl-5 sm:pl-8">
          {EXPERIENCE.items.map((exp, idx) => (
            <li key={exp.company} className="relative">
              <span
                aria-hidden
                className={`absolute -left-[27px] top-8 sm:-left-[39px] h-3 w-3 rounded-full border-2 bg-background ${
                  exp.current ? "border-primary shadow-[0_0_0_4px_hsl(var(--primary)/0.18)]" : "border-border"
                }`}
              />
              <Reveal delay={idx * 0.1}>
              <div className="lift rounded-2xl border border-border bg-card p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-xl text-foreground">{exp.role}</h3>
                    <p className="text-base text-muted-foreground mt-0.5">{exp.company}</p>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span
                      className={`rounded-full border px-3 py-1 ${
                        exp.current ? "border-primary/40 text-accent-ink" : "border-border"
                      }`}
                    >
                      {exp.type}
                    </span>
                    <span>{exp.period}</span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {exp.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-base text-muted-foreground leading-relaxed">
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
