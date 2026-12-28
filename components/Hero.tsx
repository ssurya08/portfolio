import { intro, links } from "@/data/content";
import { Button, Socials } from "./ui";

// Decorative seeded random walk: a nod to probability, code and markets.
let seed = 11, y = 150;
const path = Array.from({ length: 121 }, (_, i) => {
  seed = (seed * 16807) % 2147483647;
  y = Math.min(185, Math.max(15, y + (seed / 2147483647 - 0.54) * 26));
  return `${i ? "L" : "M"}${i * 10} ${y.toFixed(1)}`;
}).join("");

export default function Hero() {
  return (
    <div className="flex min-h-[80svh] flex-col justify-center py-16">
      <h1 className="text-[clamp(3rem,11vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">Surya Selvam</h1>
      <p className="mt-6 text-lg text-accent md:text-xl">Computer Science | Mathematics | Finance</p>
      <svg viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden className="my-6 h-24 w-full md:h-36">
        <path d="M0 50H1200M0 100H1200M0 150H1200" stroke="var(--color-line)" fill="none" vectorEffect="non-scaling-stroke" />
        <path className="walk" d={path} pathLength={1} stroke="var(--color-accent)" strokeWidth="1.5" fill="none" />
      </svg>
      <p className="max-w-2xl leading-relaxed text-muted">{intro}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="#experience" primary>View My Experience</Button>
        <Button href={`mailto:${links.email}`}>Email Me</Button>
        <Socials />
      </div>
    </div>
  );
}
