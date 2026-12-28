import type { ReactNode } from "react";
import { Github, Linkedin } from "lucide-react";
import { links } from "@/data/content";

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-16 md:grid md:grid-cols-[14rem_1fr] md:gap-10 md:py-24">
      <h2 id={`${id}-title`} className="mb-8 text-2xl font-medium tracking-tight">{title}</h2>
      <div className="reveal min-w-0">{children}</div>
    </section>
  );
}

export function Button({ href, children, primary }: { href: string; children: ReactNode; primary?: boolean }) {
  const external = href.startsWith("http") || (href.endsWith(".pdf"));
  return (
    <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}
      className={`inline-flex min-h-11 items-center gap-2 rounded-md border px-4 text-sm font-medium transition-colors ${primary ? "border-accent bg-accent text-bg hover:bg-fg hover:border-fg" : "border-line hover:border-accent hover:text-accent"}`}>
      {children}
    </a>
  );
}

export function Socials() {
  return (
    <>
      {links.github && <Button href={links.github}><Github size={16} aria-hidden />GitHub</Button>}
      {links.linkedin && <Button href={links.linkedin}><Linkedin size={16} aria-hidden />LinkedIn</Button>}
    </>
  );
}
