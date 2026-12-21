import Link from "next/link";
import Reveal from "@/components/Reveal";
import Arrow from "@/components/Arrow";
import { STORE_URL, gumroad, WEBSITES, RESUMES } from "@/lib/store";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Elestack — Website & Resume Templates",
  description: "Ready-to-use website templates (HTML + Tailwind CSS) and resume templates for Microsoft Word.",
  path: "/",
});

const ProductCard = ({ p }) => (
  <div className="store-card group">
    <a href={gumroad(p.slug)} target="_blank" rel="noopener noreferrer" className="store-shot">
      <img src={`/work/${p.slug}.webp`} alt={`${p.name} preview`} width="960" height="540" loading="lazy" />
    </a>
    <div className="store-body">
      <div className="store-head">
        <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">{p.kind}</p>
        <span className={`store-price font-mono text-xs font-bold ${p.price === "Free" ? "is-free" : ""}`}>{p.price}</span>
      </div>
      <h4 className="text-2xl font-bold text-white">{p.name}</h4>
      <p className="text-zinc-400 leading-relaxed">{p.blurb}</p>
      <div className="store-links">
        <a href={gumroad(p.slug)} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
          {p.price === "Free" ? "Download free" : "Get it on Gumroad"} <Arrow />
        </a>
        {p.demo && (
          <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            Live demo <Arrow />
          </a>
        )}
      </div>
    </div>
  </div>
);

// Wide callout under each grid for the bundle that holds the whole row
const BundleCallout = ({ slug, title, note, price }) => (
  <a href={gumroad(slug)} target="_blank" rel="noopener noreferrer" className="store-bundle group">
    <div>
      <p className="text-lg font-bold text-white group-hover:text-sky-400 transition-colors">{title}</p>
      <p className="text-sm text-zinc-400">{note}</p>
    </div>
    <span className="btn btn-solid">{price} on Gumroad <Arrow /></span>
  </a>
);

const StoreSection = ({ id, label, title, intro, children }) => (
  <section id={id} className="page-wrap store-section">
    <Reveal>
      <p className="text-sm font-bold text-sky-500 tracking-widest uppercase">{label}</p>
      <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight" style={{ marginTop: 10 }}>{title}</h3>
      <p className="text-zinc-400 text-lg" style={{ marginTop: 10, maxWidth: 620 }}>{intro}</p>
    </Reveal>
    {children}
  </section>
);

export default function Home() {
  return (
    <>
      <section className="page-wrap home-hero">
        <Reveal delay={100}>
          <div className="flex items-center gap-3" style={{ marginBottom: 28 }}>
            <img src="/logo.svg" alt="" className="h-7 w-auto" width="47" height="28" />
            <span className="text-lg font-bold text-white tracking-widest uppercase">Elestack</span>
          </div>
        </Reveal>
        <Reveal delay={250}>
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tighter leading-none">
            Website &amp; resume templates, <span className="text-sky-400">ready to use.</span>
          </h1>
        </Reveal>
        <Reveal delay={400}>
          <p className="text-lg md:text-xl text-zinc-400 leading-relaxed" style={{ marginTop: 24, maxWidth: 640 }}>
            Websites built with HTML and Tailwind CSS, and resumes you edit in Microsoft Word.
            Download, make it yours and ship.
          </p>
          <div className="store-links" style={{ marginTop: 32 }}>
            <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-solid btn-lg">
              Visit the Gumroad store <Arrow />
            </a>
            <a href={gumroad("atlas")} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg">
              Free resume template <Arrow />
            </a>
          </div>
        </Reveal>
      </section>

      <StoreSection
        id="websites"
        label="Website templates"
        title="Launch a site in an afternoon"
        intro="Fully responsive, light & dark mode, no frameworks or build step. Commercial license for unlimited projects."
      >
        <div className="store-grid">
          {WEBSITES.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 120}><ProductCard p={p} /></Reveal>
          ))}
        </div>
        <Reveal>
          <BundleCallout slug="bundle" title="All 4 website templates" note="Launchpad, Atelier, Lyceum and Crema, worth $186." price="$99" />
        </Reveal>
      </StoreSection>

      <StoreSection
        id="resumes"
        label="Resume templates"
        title="Resumes that look the part"
        intro="Edit in Microsoft Word. Each design has a matching cover letter, 4 colour themes, and US Letter & A4 sizes."
      >
        <div className="store-grid">
          {RESUMES.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 120}><ProductCard p={p} /></Reveal>
          ))}
        </div>
        <Reveal>
          <BundleCallout slug="resume-collection" title="The Resume Collection" note="All 4 resume designs with cover letters, worth $15." price="$12" />
        </Reveal>
      </StoreSection>

      <section className="page-wrap" style={{ paddingBottom: 120 }}>
        <Reveal>
          <Link href="/projects/" className="store-bundle group">
            <div>
              <p className="text-lg font-bold text-white group-hover:text-sky-400 transition-colors">Apps and tools</p>
              <p className="text-sm text-zinc-400">JSON CSV Visualizer and KozzyGames.</p>
            </div>
            <span className="btn btn-ghost">See projects →</span>
          </Link>
        </Reveal>
      </section>
    </>
  );
}
