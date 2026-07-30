import { Reveal, SectionLabel, useTheme, ThemeToggle } from "./ui";
import GraphicGallery from "./GraphicGallery";
import {
  Globe,
  PenTool,
  ArrowRight,
  ArrowUpRight,
  Check,
  Layers,
  Mail,
  Phone,
  MousePointerClick,
  Rocket,
  Search,
} from "lucide-react";
import siteAtelier from "./assets/site-atelier.jpg";
import siteFolio from "./assets/site-folio.jpg";
import siteKiln from "./assets/site-kiln.jpg";
import siteParallel from "./assets/site-parallel.jpg";

const HERO_IMAGE =
  "https://images.pexels.com/photos/8092468/pexels-photo-8092468.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200";


/* ----------------------------- Data ----------------------------- */

type WebWork = {
  id: string;
  title: string;
  client: string;
  year: string;
  tags: string[];
  description: string;
  image: string;
};

const webWorks: WebWork[] = [
  {
    id: "w01",
    title: "Atelier Nord",
    client: "Architecture firm",
    year: "2025",
    tags: ["Website", "Art direction"],
    description: "A slow, editorial website for a Nordic architecture studio — longform project essays with restrained typography.",
    image: siteAtelier,
  },
  {
    id: "w02",
    title: "Folio Magazine",
    client: "Independent press",
    year: "2025",
    tags: ["Website", "CMS"],
    description: "A digital counterpart to a printed quarterly. Custom CMS, fluid typography, and a reading mode that honors the page.",
    image: siteFolio,
  },
  {
    id: "w03",
    title: "Kiln & Co.",
    client: "Ceramics studio",
    year: "2024",
    tags: ["E-commerce", "Brand"],
    description: "A quiet shop for handmade ceramics. Minimal flows, generous product photography, and a three-step checkout.",
    image: siteKiln,
  },
  {
    id: "w04",
    title: "Parallel Studio",
    client: "Design practice",
    year: "2024",
    tags: ["Portfolio", "Motion"],
    description: "A portfolio that behaves like a printed index. Case studies surface through a typographic grid, not a carousel.",
    image: siteParallel,
  },
];

const tools = ["Figma", "Webflow", "Illustrator", "InDesign", "Framer", "After Effects"];

/* ------------------------------ Nav ------------------------------ */

function Nav() {
  const { theme, toggle } = useTheme();
  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4">
      <div className="mx-auto max-w-6xl flex items-center justify-between rounded-2xl bg-surface/80 backdrop-blur-md border border-line shadow-soft px-5 py-3">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-page">
            <Layers className="h-4.5 w-4.5" strokeWidth={2.2} />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-ink">Elemental</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-ink-soft">
          <a href="#services" className="hover:text-ink transition-colors">Services</a>
          <a href="#work" className="hover:text-ink transition-colors">Work</a>
          <a href="#process" className="hover:text-ink transition-colors">Process</a>
          <a href="#contact" className="hover:text-ink transition-colors">Contact</a>
        </nav>
        <div className="flex items-center gap-2.5">
          <ThemeToggle theme={theme} onToggle={toggle} />
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-ink px-4.5 py-2.5 text-sm font-semibold text-page transition-all hover:opacity-90 hover:shadow-lift hover:-translate-y-0.5"
          >
            Start a project
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------ Hero ----------------------------- */

function Hero() {
  return (
    <section id="top" className="relative pt-32 md:pt-40 pb-28 md:pb-40 px-4">
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
        {/* Left — copy */}
        <div className="lg:col-span-5">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full bg-surface border border-line px-4 py-2 text-sm font-medium text-ink-soft shadow-soft">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse-dot" />
              Available for new projects
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-6 font-display text-[2.75rem] leading-[1.05] md:text-6xl font-bold tracking-tight text-ink">
              Websites &amp; identities, crafted with intent.
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft max-w-md">
              Elemental is an independent design studio. We build considered
              websites and graphic design — minimal, functional, and made to last.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-xl bg-ink px-6 py-3.5 text-sm font-semibold text-page transition-all hover:opacity-90 hover:shadow-lift hover:-translate-y-0.5"
              >
                See our work
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-surface border border-line px-6 py-3.5 text-sm font-semibold text-ink shadow-soft transition-all hover:border-ink/25 hover:-translate-y-0.5"
              >
                Get in touch
              </a>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-soft">
              <span className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-accent" strokeWidth={3} />
                Fixed-scope quotes
              </span>
              <span className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-accent" strokeWidth={3} />
                Direct with the designer
              </span>
              <span className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-accent" strokeWidth={3} />
                Launch support included
              </span>
            </div>
          </Reveal>
        </div>

        {/* Right — layered visual */}
        <div className="lg:col-span-7 relative">
          <Reveal delay={200}>
            <div className="relative rounded-[32px] bg-surface p-2.5 ring-1 ring-accent/50 shadow-lift">
              <div className="overflow-hidden rounded-[24px]">
                <img
                  src={HERO_IMAGE}
                  alt="Elemental studio workspace"
                  className="w-full aspect-[4/3] object-cover mono"
                />
              </div>
              {/* floating stat chip */}
              <div className="absolute -top-4 -right-3 hidden sm:flex items-center gap-2.5 rounded-2xl bg-surface/85 backdrop-blur-md border border-line shadow-lift px-4 py-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft">
                  <Check className="h-4 w-4 text-accent" strokeWidth={3} />
                </span>
                <div className="leading-tight">
                  <div className="text-sm font-semibold text-ink">On time</div>
                  <div className="text-xs text-ink-soft">every launch</div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="absolute -bottom-12 left-5 right-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Reveal delay={400}>
              <div className="rounded-2xl bg-surface/80 backdrop-blur-md border border-line shadow-lift p-5 flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-ink">
                  <Globe className="h-5.5 w-5.5" />
                </span>
                <div>
                  <div className="font-display font-semibold text-ink">Web Design</div>
                  <div className="text-sm text-ink-soft mt-0.5">Responsive, fast, CMS-ready</div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={500}>
              <div className="rounded-2xl bg-surface/80 backdrop-blur-md border border-line shadow-lift p-5 flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-ink">
                  <PenTool className="h-5.5 w-5.5" />
                </span>
                <div>
                  <div className="font-display font-semibold text-ink">Graphic Design</div>
                  <div className="text-sm text-ink-soft mt-0.5">Identity, print, editorial</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- Services --------------------------- */

function Services() {
  const services = [
    {
      icon: Globe,
      title: "Web Design",
      desc: "From first wireframe to final deploy — websites that are fast, responsive, and easy to manage.",
      items: ["Strategy & UX architecture", "Responsive interface design", "Webflow & custom builds", "CMS setup & clean handoff"],
    },
    {
      icon: PenTool,
      title: "Graphic Design",
      desc: "Brand systems and printed matter designed with the same care and rigor as a digital product.",
      items: ["Logo & identity systems", "Editorial & publications", "Posters & packaging", "Social & marketing assets"],
    },
  ];

  return (
    <section id="services" className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center max-w-2xl mx-auto">
          <SectionLabel>What we do</SectionLabel>
          <h2 className="mt-5 font-display text-4xl md:text-5xl font-bold tracking-tight text-ink">
            Two disciplines. One standard of craft.
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Everything we make — on screen or on paper — follows the same principles of clarity and restraint.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 120}>
              <div className="group h-full rounded-[28px] bg-surface p-8 md:p-10 shadow-soft border border-line transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-muted text-ink transition-colors group-hover:bg-accent-soft">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-ink-soft/40 transition-all group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <h3 className="mt-7 font-display text-2xl font-bold text-ink">{s.title}</h3>
                <p className="mt-3 text-ink-soft leading-relaxed">{s.desc}</p>
                <ul className="mt-7 space-y-3">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm font-medium text-ink">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-soft">
                        <Check className="h-3 w-3 text-accent" strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft mr-2">Daily tools</span>
            {tools.map((t) => (
              <span
                key={t}
                className="rounded-full bg-surface border border-line px-4 py-2 text-sm font-medium text-ink-soft shadow-soft transition-all hover:text-ink hover:-translate-y-0.5 cursor-default"
              >
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------- Web projects ------------------------- */




function WebProjects() {
  return (
    <section className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center max-w-2xl mx-auto">
          <SectionLabel>Web design</SectionLabel>
          <h2 className="mt-5 font-display text-4xl md:text-5xl font-bold tracking-tight text-ink">
            Digital work, built to perform.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {webWorks.map((w, i) => (
            <Reveal key={w.id} delay={(i % 2) * 120}>
              <a
                href="#contact"
                className="group block h-full rounded-[28px] bg-surface overflow-hidden shadow-soft border border-line transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
              >
                <div className="aspect-[16/10] bg-surface-2 border-b border-line overflow-hidden">
                  <img
                    src={w.image}
                    alt={`${w.title} website design by Elemental`}
                    loading="lazy"
                    width={1200}
                    height={752}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-7 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-ink">{w.title}</h3>
                      <p className="text-sm text-ink-soft mt-1">{w.client} · {w.year}</p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-ink-soft transition-all group-hover:bg-ink group-hover:text-page">
                      <ArrowUpRight className="h-4.5 w-4.5" />
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink-soft">{w.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {w.tags.map((t) => (
                      <span key={t} className="rounded-full bg-muted px-3.5 py-1.5 text-xs font-semibold text-ink-soft">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Process ---------------------------- */

function Process() {
  const steps = [
    { icon: Search, n: "01", t: "Discover", d: "A first conversation. We learn your goals, audience, and constraints before touching a pixel." },
    { icon: MousePointerClick, n: "02", t: "Design", d: "Concepts, iterations, and polish — shared in the open with regular, honest check-ins." },
    { icon: Rocket, n: "03", t: "Deliver", d: "Clean handoff, launch support, and aftercare. We stay close long after the work ships." },
  ];
  return (
    <section id="process" className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="rounded-[32px] bg-surface shadow-soft border border-line p-8 md:p-14">
            <div className="text-center max-w-xl mx-auto">
              <SectionLabel>How we work</SectionLabel>
              <h2 className="mt-5 font-display text-4xl md:text-5xl font-bold tracking-tight text-ink">
                A calm, three-step process.
              </h2>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
              {steps.map((s, i) => (
                <div key={s.n} className="relative text-center md:text-left md:px-4">
                  {i < steps.length - 1 && (
                    <div className="hidden md:block absolute top-7 left-[calc(50%+44px)] right-[calc(-50%+44px)] h-px bg-line" />
                  )}
                  <div className="relative inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-soft text-ink">
                    <s.icon className="h-6 w-6" />
                    <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-page">
                      {s.n}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-ink">{s.t}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}




/* ----------------------------- Contact ---------------------------- */

function Contact() {
  return (
    <section id="contact" className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="rounded-[32px] bg-gradient-to-br from-surface to-surface-2 border border-line shadow-soft p-10 md:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
            <div className="max-w-xl">
              <SectionLabel>Contact</SectionLabel>
              <h2 className="mt-5 font-display text-4xl md:text-5xl font-bold tracking-tight text-ink">
                Have a project in mind?
              </h2>
              <p className="mt-4 text-lg text-ink-soft">
                Tell us what you're building. We reply to every inquiry within two working days.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch gap-4">
              <a
                href="mailto:studioelemental0@gmail.com"
                className="inline-flex items-center gap-2.5 rounded-xl bg-ink px-7 py-4 text-sm font-semibold text-page transition-all hover:opacity-90 hover:shadow-lift hover:-translate-y-0.5"
              >
                <Mail className="h-4.5 w-4.5" />
                studioelemental0@gmail.com
              </a>
              <a
                href="tel:0551406708"
                className="inline-flex items-center gap-2.5 rounded-xl bg-surface border border-line px-7 py-4 text-sm font-semibold text-ink shadow-soft transition-all hover:border-ink/25 hover:-translate-y-0.5"
              >
                <Phone className="h-4.5 w-4.5" />
                055 140 6708
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------- Footer ----------------------------- */

function Footer() {
  return (
    <footer className="px-4 pb-10">
      <div className="mx-auto max-w-6xl rounded-[24px] bg-surface border border-line shadow-soft px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-page">
            <Layers className="h-4 w-4" strokeWidth={2.2} />
          </span>
          <span className="font-display font-bold tracking-tight text-ink">Elemental</span>
        </div>
        <p className="text-sm text-ink-soft">© 2026 Elemental — Web &amp; Graphic Design. All rights reserved.</p>
        <div className="flex items-center gap-5 text-sm font-medium text-ink-soft">
          <a href="#services" className="hover:text-ink transition-colors">Services</a>
          <a href="#work" className="hover:text-ink transition-colors">Work</a>
          <a href="#contact" className="hover:text-ink transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------ App ------------------------------- */

export default function App() {
  return (
    <main className="min-h-screen overflow-x-clip">
      <Nav />
      <Hero />
      <Services />
      <GraphicGallery />
      <WebProjects />
      <Process />
      <Contact />
      <Footer />
    </main>
  );
}
