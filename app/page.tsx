import Hero from "@/components/Hero";
import { Activities, Awards, Contact, Experience, Projects, Research, Skills } from "@/components/Sections";
import { nav } from "@/data/content";

export default function Page() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-20 focus:bg-fg focus:p-3 focus:text-bg">Skip to content</a>
      <header className="sticky top-0 z-10 border-b border-line bg-bg/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col px-5 md:flex-row md:items-center md:justify-between">
          <a href="#main" className="pt-3 font-semibold md:pt-0">Surya Selvam</a>
          <nav aria-label="Sections" className="flex gap-5 overflow-x-auto py-3 text-sm text-muted">
            {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="whitespace-nowrap py-1 hover:text-fg">{n}</a>)}
          </nav>
        </div>
      </header>
      <main id="main" className="mx-auto max-w-6xl px-5">
        <Hero /><Awards /><Activities /><Experience /><Research /><Projects /><Skills /><Contact />
      </main>
      <footer className="border-t border-line py-8 text-center text-sm text-muted">© {new Date().getFullYear()} Surya Selvam</footer>
    </>
  );
}
