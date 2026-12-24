"use client";

import { Reveal } from "@/components/ui/reveal";
import { motion } from "framer-motion";
import { ABOUT } from "@/data/portfolio";

function SkillBar({ name, level, index }: { name: string; level: number; index: number }) {
  return (
    <div className="space-y-2">
      <span className="text-sm text-foreground">{name}</span>
      <div className="h-1.5 w-full rounded-full bg-border">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundImage: "linear-gradient(90deg, hsl(var(--grad-a)), hsl(var(--grad-b)))" }}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1, delay: index * 0.06, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

export function AboutSection({ id }: { id?: string }) {
  return (
    <section id={id} className="py-24 md:py-32 border-t border-border bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="text-sm font-medium text-accent-ink mb-4">{ABOUT.badge}</p>
          <h2 className="font-heading text-4xl md:text-5xl text-foreground leading-tight mb-16">
            {ABOUT.heading}
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Profile */}
          <Reveal className="space-y-8">
            <div className="space-y-3">
              <p className="text-base text-foreground/90 leading-relaxed">{ABOUT.bio}</p>
              <p className="text-base text-muted-foreground leading-relaxed">{ABOUT.bioSecondary}</p>
            </div>

            <dl className="border-t border-border">
              {ABOUT.profile.map((item) => (
                <div key={item.label} className="flex items-start gap-6 py-3 border-b border-border">
                  <dt className="text-sm text-muted-foreground w-24 shrink-0">{item.label}</dt>
                  <dd className="text-sm text-foreground">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="grid grid-cols-3 gap-4">
              {ABOUT.stats.map((s, i) => (
                <Reveal key={s.label} delay={0.15 + i * 0.1} y={16}>
                  <div className="lift rounded-2xl border border-border bg-card p-5">
                    <p className="font-heading text-4xl text-accent-ink">{s.value}</p>
                    <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          {/* Skills */}
          <Reveal delay={0.1}>
            <h3 className="font-heading text-xl text-foreground mb-6">Skills</h3>
            <div className="space-y-5">
              {ABOUT.skills.map((skill, i) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} index={i} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
