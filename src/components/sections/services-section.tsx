import { Reveal } from "@/components/ui/reveal";
import { Layers, Server, Radio, Database, Boxes } from "lucide-react";
import { SERVICES } from "@/data/portfolio";

const ICONS = [Layers, Server, Radio, Database, Boxes];

export function ServicesSection({ id }: { id?: string }) {
  return (
    <section id={id} className="py-24 md:py-32 border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="text-sm font-medium text-accent-ink mb-4">{SERVICES.badge}</p>
          <h2 className="font-heading text-4xl md:text-5xl text-foreground leading-tight mb-4">
            {SERVICES.heading}
          </h2>
          <p className="text-base text-muted-foreground max-w-xl mb-14">{SERVICES.description}</p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.items.map((service, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
            <Reveal key={service.title} delay={(i % 3) * 0.1} className={i < 3 ? "lg:col-span-2" : "lg:col-span-3"}>
            <div className="lift h-full rounded-2xl border border-border bg-card p-7">
              <span className="icon-tile mb-5 flex h-11 w-11 items-center justify-center rounded-xl text-primary-foreground">
                <Icon size={20} aria-hidden />
              </span>
              <h3 className="font-heading text-lg text-foreground leading-snug">{service.title}</h3>
              <div className="my-4 h-0.5 w-8 rounded-full bg-primary" />
              <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
            </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
