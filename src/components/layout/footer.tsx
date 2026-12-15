import { ArrowUpRight } from "lucide-react";
import { FOOTER } from "@/data/portfolio";

export function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-border bg-background py-24 md:py-32">
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <p className="text-sm font-medium text-accent-ink mb-4">{FOOTER.badge}</p>
        <h2 className="font-heading text-4xl md:text-6xl text-foreground mb-6 leading-tight">{FOOTER.heading}</h2>
        <p className="text-base text-muted-foreground leading-relaxed max-w-xl mx-auto mb-14">{FOOTER.description}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20 text-left">
          {FOOTER.contact.map((item) => {
            const inner = (
              <>
                <p className="text-sm text-muted-foreground">{item.label}</p>
                <p className="mt-1 text-base text-foreground break-words">{item.value}</p>
              </>
            );
            return item.href ? (
              <a key={item.label} href={item.href} className="lift block rounded-2xl border border-border bg-card p-6">
                {inner}
              </a>
            ) : (
              <div key={item.label} className="rounded-2xl border border-border bg-card p-6">{inner}</div>
            );
          })}
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Adhithiyan S. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with
            <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer"
              className="link-draw inline-flex items-center gap-0.5 text-foreground">
              Next.js <ArrowUpRight size={12} />
            </a>
            and
            <a href="https://tailwindcss.com" target="_blank" rel="noopener noreferrer"
              className="link-draw inline-flex items-center gap-0.5 text-foreground">
              Tailwind CSS <ArrowUpRight size={12} />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
