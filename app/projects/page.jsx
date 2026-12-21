import Reveal from "@/components/Reveal";
import Arrow from "@/components/Arrow";
import DeviceShowcase from "@/components/DeviceShowcase";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Projects — Elestack",
  description: "Apps and tools by Eleena, built under Elestack.",
  path: "/projects/",
});

/* ------------------------------------------------------------------
   PROJECTS — the apps and tools that used to be on the home page.
------------------------------------------------------------------ */
export default function Projects() {
  return (
    <section id="work" className="page-wrap page-top">
      <Reveal>
        <p className="text-sm font-bold text-sky-500 tracking-widest uppercase">Projects</p>
        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tighter" style={{ marginTop: 10 }}>
          Apps &amp; tools
        </h1>
        <p className="text-zinc-400 text-lg leading-relaxed" style={{ marginTop: 16, maxWidth: 620, marginBottom: 96 }}>
          Elestack is my product label and freelance studio. Everything I build on my own ships
          under it, and it's how I take on client work.
        </p>
      </Reveal>

      <div className="space-y-32">

        {/* One card: both tools ship as part of the same site, live at jsoncsvvisualizer.com */}
        <Reveal>
          <a
            href="https://jsoncsvvisualizer.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group block md:grid grid-cols-12 gap-8 items-center"
          >
            <div className="col-span-7 aspect-video relative mb-6 md:mb-0">
              <DeviceShowcase laptop="jsoncsv-laptop" phone="jsoncsv-promo" label="JSON CSV Visualizer on a laptop and a phone" />
            </div>
            <div className="col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-600 mb-2">An Elestack product</p>
              <h2 className="text-3xl font-bold text-white group-hover:text-sky-400 transition-colors mb-4">JSON CSV Visualizer</h2>
              <p className="text-zinc-400 text-lg leading-relaxed mb-6">
                A toolkit for everyday developer chores: convert structured data between JSON and CSV, and beautify or validate minified payloads. Every tool runs entirely in the browser, so nothing you paste is ever sent to a server.
              </p>
              <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-sky-500">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-500 animate-pulse" />
                Live · jsoncsvvisualizer.com <Arrow />
              </span>
            </div>
          </a>
        </Reveal>

        {/* KozzyGames — no link yet, so this card is a div, not an anchor */}
        <Reveal delay={100}>
          {/* flex on phones so the order-* classes put the devices first, as on the card above */}
          <div className="group flex flex-col md:grid grid-cols-12 gap-8 items-center">
            <div className="col-span-5 order-2 md:order-1 w-full">
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-600 mb-2">An Elestack product</p>
              <h2 className="text-3xl font-bold text-white mb-4">KozzyGames</h2>
              <p className="text-zinc-400 text-lg leading-relaxed mb-5">
                A portal for free browser games - a searchable catalog where every title gets its own page and plays instantly, with nothing to install.
              </p>
              <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                Working today: catalog with live search and suggestions, per-game pages, Snake Arena and Tic Tac Toe playable. Next up: the remaining games and player accounts.
              </p>
              <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-amber-400/90">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                In progress
              </span>
            </div>
            <div className="col-span-7 order-1 md:order-2 aspect-video relative w-full">
              <DeviceShowcase laptop="kozzy-laptop" phone="kozzy-phone" label="Kozzy Games on a laptop and a phone" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
