import { ExternalLink, FileText, Github, ImageIcon, Mail } from "lucide-react";
import { activities, awards, experience, links, projects, research, skills } from "@/data/content";
import { Button, Section, Socials } from "./ui";

const card = "rounded-lg border border-line bg-surface p-6 transition-colors hover:border-accent/60";
const Bullets = ({ items }: { items: string[] }) => (
  <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-accent">{items.map((t) => <li key={t}>{t}</li>)}</ul>
);
const Pending = ({ children }: { children: string }) => (
  <span className="inline-flex min-h-11 items-center gap-2 rounded-md border border-dashed border-line px-4 text-sm text-muted">{children}</span>
);

export const Awards = () => (
  <Section id="awards" title="Awards and honors">
    <ul className="divide-y divide-line border-y border-line">
      {awards.map((a) => (
        <li key={a.title} className="grid grid-cols-[1fr_auto] gap-4 py-5 transition-colors hover:bg-surface sm:px-3">
          <div><h3 className="text-lg font-medium">{a.title}</h3><p className="mt-1 text-muted">{a.text}</p></div>
          <span className="text-sm text-muted">{a.year}</span>
        </li>
      ))}
    </ul>
  </Section>
);

export const Activities = () => (
  <Section id="activities" title="Extracurricular activities">
    <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
      {activities.map((a) => (
        <div key={a.name} className="border-l border-line pl-4 transition-colors hover:border-accent">
          <dt className="font-medium">{a.name}</dt><dd className="mt-1 text-muted">{a.text}</dd>
        </div>
      ))}
    </dl>
  </Section>
);

export const Experience = () => (
  <Section id="experience" title="Work experience">
    <div className="space-y-5">
      {experience.map((e) => (
        <article key={e.org} className={card}>
          <h3 className="text-xl font-medium">{e.org} <span className="text-muted">{e.role}</span></h3>
          <Bullets items={e.points} />
          <ul aria-label="Technical areas" className="mt-5 flex flex-wrap gap-2 text-sm text-accent">
            {e.tags.map((t) => <li key={t} className="rounded border border-line px-2 py-1">{t}</li>)}
          </ul>
        </article>
      ))}
    </div>
  </Section>
);

export const Research = () => (
  <Section id="research" title="Research and academic interests">
    <article className={card}>
      <p className="text-sm text-accent">{research.program}</p>
      <h3 className="mt-2 text-2xl font-medium leading-snug">{research.title}</h3>
      <Bullets items={research.summary} />
      <div className="my-6 divide-y divide-line border-y border-line">
        {research.details.map((d) => (
          <details key={d.label} className="py-3">
            <summary className="cursor-pointer font-medium hover:text-accent">{d.label}</summary>
            {Array.isArray(d.text) ? <Bullets items={d.text} /> : <p className="mt-2 text-muted">{d.text}</p>}
          </details>
        ))}
      </div>
      {research.pdf ? <Button href={research.pdf}><FileText size={16} aria-hidden />Read the paper (PDF)</Button> : <Pending>Paper PDF coming soon</Pending>}
    </article>
  </Section>
);

export const Projects = () => (
  <Section id="projects" title="Projects and technical work">
    <div className="grid gap-5 lg:grid-cols-2">
      {projects.map((p) => (
        <article key={p.name} className={`${card} flex flex-col`}>
          {p.screenshot === null ? null : p.screenshot ? <img src={p.screenshot} alt={`Screenshot of ${p.name}`} loading="lazy" className="h-auto w-full rounded" />
            : <div className="flex aspect-video items-center justify-center gap-2 rounded border border-dashed border-line text-sm text-muted"><ImageIcon size={18} aria-hidden />Screenshot coming soon</div>}
          <h3 className="mt-5 text-xl font-medium">{p.name}</h3>
          <p className="mt-1 text-sm text-accent">{p.context}</p>
          <Bullets items={p.points} />
          <details className="my-5"><summary className="cursor-pointer hover:text-accent">Technical details</summary><p className="mt-2 text-muted">{p.details}</p></details>
          <div className="mt-auto flex flex-wrap gap-3">
            {p.repo ? <Button href={p.repo}><Github size={16} aria-hidden />Code</Button> : <Pending>Code coming soon</Pending>}
            {p.writeup && <Button href={p.writeup}><FileText size={16} aria-hidden />Write-up</Button>}
            {p.demo ? <Button href={p.demo}><ExternalLink size={16} aria-hidden />Demo</Button> : <Pending>Demo coming soon</Pending>}
          </div>
        </article>
      ))}
    </div>
  </Section>
);

export const Skills = () => (
  <Section id="skills" title="Skills and certifications">
    <div className="grid gap-8 lg:grid-cols-3">
      {skills.map((s) => (
        <div key={s.group}>
          <h3 className="border-b border-line pb-3 font-medium">{s.group}</h3>
          <ul className="mt-3 space-y-2 text-muted">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
      ))}
    </div>
  </Section>
);

export const Contact = () => (
  <Section id="contact" title="Contact">
    <a href={`mailto:${links.email}`} className="inline-flex max-w-full items-center gap-3 break-all text-xl hover:text-accent md:text-3xl"><Mail aria-hidden className="shrink-0" />{links.email}</a>
    <div className="mt-8 flex flex-wrap gap-3"><Socials /></div>
  </Section>
);
