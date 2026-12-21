import Reveal from "@/components/Reveal";
import ProfileCard from "@/components/ProfileCard";
import { STACK } from "@/lib/stackIcons";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About — Eleena, Elestack",
  description: "Eleena, full stack developer and founder of Elestack.",
  path: "/about/",
});

/* ------------------------------------------------------------------
   ABOUT — profile card, a short written story (experience and
   education, no college names) and the stack.
------------------------------------------------------------------ */
// One written story in place of separate experience and education lists.
// College names are left out on purpose. Keep in sync with the resume.
const STORY = [
  "I'm a full stack developer who builds websites, web apps and the automation that keeps them running. I studied computer applications at both levels, with a Bachelor of Computer Applications (2018–2021) followed by a Master of Computer Applications (2022–2024).",
  "In the summer of 2023 I interned as a web developer at Academor, where I built a weather forecast website that shows a 7-day outlook for cities using the OpenWeatherMap API. I also completed a machine learning internship at Cognifyz Technologies, collecting, cleaning and analysing datasets in Python, which gave me a lasting interest in the data side of an app, not just its interface.",
  "From July 2025 to February 2026 I worked as an assistant software developer at Dr. Herald Innovations. I built the company's website and an Android prototype for instrumental and meditative music streaming, and worked across the whole stack: the interface, the APIs, user authentication, testing and deployment planning.",
  "Since March 2026 I've been freelancing under Elestack, building websites, web apps and automation for clients. Elestack is also home to my own products: ready-to-use website templates built with HTML and Tailwind CSS, resume templates for Microsoft Word, JSON CSV Visualizer, a set of data tools that run entirely in the browser, and Kozzy Games, a portal of free browser games.",
  "Day to day I work with HTML, CSS, JavaScript, React, Next.js and Tailwind CSS on the front end, Python with Flask and Node.js on the back end, MongoDB and MySQL for data, and Google Apps Script when a business process needs automating.",
];

const AboutLabel = ({ children }) => (
  <p className="font-mono text-xs uppercase tracking-widest text-zinc-500" style={{ marginBottom: 18 }}>{children}</p>
);

export default function About() {
  return (
    <section id="about" className="page-wrap page-top about-page">
      <Reveal>
        <div className="about-head">
          <ProfileCard />
          <div>
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tighter">Eleena</h1>
            <p className="text-sky-400 font-medium" style={{ marginTop: 6 }}>Full Stack Developer · Founder of Elestack</p>
          </div>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="about-story text-lg leading-relaxed text-zinc-300">
          {STORY.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="about-block">
          <AboutLabel>Stack</AboutLabel>
          <div className="stack-groups">
            {STACK.map((g) => (
              <div key={g.group}>
                <p className="text-sm text-sky-400 font-medium" style={{ marginBottom: 10 }}>{g.group}</p>
                <div className="stack-grid">
                  {g.items.map((t) => (
                    <div key={t.name} className="stack-tile">
                      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill={t.color}><path d={t.path} /></svg>
                      <span>{t.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
