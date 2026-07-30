import { useState, type ReactNode } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { Reveal, SectionLabel } from "./ui";

/* --------------------------------------------------------------
   Composed poster pieces — typography laid over stock photography
   -------------------------------------------------------------- */

const COVER_PHOTO =
  "https://images.pexels.com/photos/15568482/pexels-photo-15568482.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800";
const SNEAKER_PHOTO =
  "https://images.pexels.com/photos/4029473/pexels-photo-4029473.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";

/** Fashion magazine cover composition */
function MagazineCover() {
  return (
    <div className="relative w-full aspect-[2/3] bg-[#101215] overflow-hidden text-white select-none">
      <img
        src={COVER_PHOTO}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-top opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/75" />

      {/* top meta row */}
      <div className="absolute top-[3.5%] inset-x-[6%] flex items-center justify-between text-[clamp(4px,1.05cqw,9px)] tracking-[0.22em] font-medium">
        <span>NOV 2024</span>
        <span>ISSUE 312</span>
      </div>

      {/* masthead */}
      <div className="absolute top-[6.5%] inset-x-[5%] text-center">
        <h3 className="font-editorial font-black leading-[0.8] tracking-[0.02em] text-[clamp(34px,20cqw,150px)]">
          VANTAGE
        </h3>
        <span className="block mt-[0.4em] font-editorial tracking-[0.5em] text-[clamp(4px,1.1cqw,10px)]">
          WORLD
        </span>
      </div>

      {/* left cover lines */}
      <div className="absolute left-[6%] top-[32%] w-[38%]">
        <p className="font-editorial italic text-[clamp(6px,2.1cqw,17px)] leading-tight">The Next<br />Generation</p>
        <p className="mt-[0.5em] font-editorial font-bold leading-[0.95] text-[clamp(11px,4.6cqw,38px)]">
          STYLE<br />WITHOUT<br />LIMITS
        </p>
        <p className="mt-[0.8em] text-[clamp(4px,1.15cqw,10px)] tracking-[0.16em] leading-[1.7] text-white/75">
          A NEW ERA OF FASHION,<br />CULTURE AND<br />INDIVIDUALITY
        </p>
      </div>

      {/* right cover lines */}
      <div className="absolute right-[6%] top-[30%] w-[33%] text-right">
        <p className="font-editorial font-bold leading-[0.95] text-[clamp(10px,3.8cqw,31px)]">
          MODERN<br />LUXURY
        </p>
        <p className="mt-[0.7em] text-[clamp(4px,1.1cqw,9px)] tracking-[0.16em] leading-[1.8] text-white/75">
          TIMELESS PIECES<br />BOLD VISIONS<br />A MORE CONSCIOUS<br />TOMORROW
        </p>
      </div>

      <div className="absolute right-[6%] top-[62%] w-[33%] text-right">
        <p className="font-editorial font-bold leading-[0.95] text-[clamp(10px,3.8cqw,31px)]">
          THE<br />MEN&rsquo;S<br />ISSUE
        </p>
        <p className="mt-[0.6em] text-[clamp(4px,1.1cqw,9px)] tracking-[0.2em] leading-[1.8] text-white/75">
          CONFIDENCE<br />CHARACTER<br />STYLE
        </p>
      </div>

      {/* bottom left block */}
      <div className="absolute left-[6%] bottom-[16%] w-[40%]">
        <p className="font-editorial font-bold leading-[0.95] text-[clamp(10px,3.6cqw,30px)]">
          FASHION<br />MEETS<br />PURPOSE
        </p>
        <p className="mt-[0.6em] text-[clamp(4px,1.1cqw,9px)] tracking-[0.16em] leading-[1.8] text-white/75">
          PEOPLE. IDEAS.<br />A BETTER TOMORROW.
        </p>
      </div>

      {/* bottom right block */}
      <div className="absolute right-[6%] bottom-[6%] w-[36%] text-right">
        <p className="font-editorial font-bold leading-[0.95] text-[clamp(10px,3.6cqw,30px)]">
          ICONIC<br />BY NATURE
        </p>
        <p className="mt-[0.5em] text-[clamp(4px,1.1cqw,9px)] tracking-[0.16em] leading-[1.7] text-white/75">
          STYLE LIVES<br />BEYOND TRENDS
        </p>
      </div>

      {/* barcode */}
      <div className="absolute left-[6%] bottom-[4%]">
        <div className="text-[clamp(3px,0.95cqw,8px)] tracking-[0.1em] mb-[0.4em] text-white/80">
          US $6.99 &nbsp; UK £5.99
        </div>
        <div className="flex items-end gap-[1px] h-[clamp(10px,3.2cqw,26px)] bg-white/95 px-[3px] py-[2px]">
          {Array.from({ length: 26 }).map((_, i) => (
            <span
              key={i}
              className="bg-black"
              style={{ width: i % 4 === 0 ? 2 : 1, height: `${72 + ((i * 37) % 28)}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/** Wide product campaign banner */
function SneakerBanner() {
  return (
    <div className="relative w-full aspect-[21/9] bg-[#0b0d10] overflow-hidden text-white select-none">
      <img
        src={SNEAKER_PHOTO}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/70" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.16),transparent_62%)]" />

      {/* speed streaks */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 800 343" preserveAspectRatio="none">
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M ${430 + i * 22} ${86 + i * 15} Q ${620 + i * 18} ${58 + i * 13} 800 ${28 + i * 12}`}
            stroke="rgba(255,255,255,0.32)"
            strokeWidth={0.7}
            fill="none"
          />
        ))}
      </svg>

      <div className="absolute inset-x-0 bottom-[9%] text-center px-[4%]">
        <h3 className="font-editorial font-medium leading-none text-[clamp(11px,4.3cqw,54px)] tracking-[0.24em]">
          STEP INTO THE FUTURE
        </h3>
        <p className="mt-[0.75em] text-[clamp(4px,1.4cqw,15px)] tracking-[0.28em] text-white/70">
          Designed for Those Who Move Different.
        </p>
      </div>
    </div>
  );
}

/* --------------------------------- Data --------------------------------- */

type Item = {
  id: string;
  title: string;
  category: string;
  year: string;
  src?: string;
  render?: ReactNode;
  ratio: string;
  featured?: boolean;
};

const items: Item[] = [
  {
    id: "01",
    title: "Nexora — Brand System",
    category: "Brand Identity",
    year: "2025",
    src: "/images/gd-07.jpg",
    ratio: "aspect-[10/9]",
    featured: true,
  },
  {
    id: "02",
    title: "Sonate — Hear Every Detail",
    category: "Product Campaign",
    year: "2025",
    src: "/images/gd-08.jpg",
    ratio: "aspect-[2/3]",
    featured: true,
  },
  {
    id: "03",
    title: "Vantage — The Men's Issue",
    category: "Editorial Cover",
    year: "2024",
    render: <MagazineCover />,
    ratio: "aspect-[2/3]",
    featured: true,
  },
  {
    id: "04",
    title: "Nightshift",
    category: "Art Direction",
    year: "2025",
    src: "/images/gd-09.jpg",
    ratio: "aspect-square",
    featured: true,
  },
  {
    id: "05",
    title: "Step Into the Future",
    category: "Campaign Banner",
    year: "2025",
    render: <SneakerBanner />,
    ratio: "aspect-[21/9]",
    featured: true,
  },
  { id: "06", title: "Monolith — Specimen", category: "Typography", year: "2025", src: "/images/gd-01.jpg", ratio: "aspect-[4/5]" },
  { id: "07", title: "The Quiet Review", category: "Editorial", year: "2025", src: "/images/gd-02.jpg", ratio: "aspect-[4/5]" },
  { id: "08", title: "Serif Study No.6", category: "Typography", year: "2023", src: "/images/gd-06.jpg", ratio: "aspect-[4/5]" },
];

/* --------------------------------- Card --------------------------------- */

function Card({ item }: { item: Item }) {
  return (
    <figure className="group mb-6 break-inside-avoid rounded-[24px] bg-surface p-2.5 shadow-soft border border-line transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      <div
        className={`relative overflow-hidden rounded-[18px] bg-[#101215] ${item.ratio}`}
        style={{ containerType: "inline-size" }}
      >
        <div className="absolute inset-0 mono transition-transform duration-700 ease-out group-hover:scale-[1.04]">
          {item.render ?? (
            <img src={item.src} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
          )}
        </div>
      </div>
      <figcaption className="flex items-center justify-between gap-3 px-3 py-4">
        <div className="min-w-0">
          <div className="font-display font-semibold text-ink truncate">{item.title}</div>
          <div className="text-sm text-ink-soft mt-0.5">
            {item.category} · {item.year}
          </div>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-ink-soft transition-all group-hover:bg-ink group-hover:text-page">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </figcaption>
    </figure>
  );
}

/* -------------------------------- Section -------------------------------- */

export default function GraphicGallery() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? items : items.filter((i) => i.featured);

  return (
    <section id="work" className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <SectionLabel>Graphic design</SectionLabel>
            <h2 className="mt-5 font-display text-4xl md:text-5xl font-bold tracking-tight text-ink max-w-xl">
              Brand systems, posters &amp; print.
            </h2>
          </div>
          <p className="text-ink-soft max-w-sm md:text-right">
            Identities, campaigns, and editorial work — designed for screen and press with the same care.
          </p>
        </Reveal>

        <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:balance]">
          {visible.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 90}>
              <Card item={item} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-6 flex justify-center">
            <button
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl bg-surface border border-line px-6 py-3.5 text-sm font-semibold text-ink shadow-soft transition-all hover:border-ink/25 hover:-translate-y-0.5"
            >
              {showAll ? "Show less" : `Show all ${items.length} projects`}
              <Plus
                className={`h-4 w-4 transition-transform duration-300 ${showAll ? "rotate-45" : ""}`}
              />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
