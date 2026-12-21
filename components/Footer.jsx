import Reveal from "./Reveal";
import Robot3D from "./Robot3D";
import { STORE_URL, YOUTUBE_URL } from "@/lib/store";

/* ------------------------------------------------------------------
   FOOTER — contact, links and the robot, on every page.
------------------------------------------------------------------ */
export default function Footer() {
  return (
    <section id="contact" className="py-32 px-6 border-t border-zinc-900 relative">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <Reveal>
          <div className="text-center md:text-left">
            <h4 className="text-2xl font-bold text-white mb-2">Let's build something.</h4>
            <a href="mailto:info@elestack.com" className="text-zinc-400 hover:text-sky-400 transition-colors">info@elestack.com</a>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="flex gap-6">
            <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white hover:-translate-y-1 transition-all">Gumroad</a>
            <a href="https://github.com/eleena1301" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white hover:-translate-y-1 transition-all">GitHub</a>
            <a href="https://linkedin.com/in/eleena1301" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white hover:-translate-y-1 transition-all">LinkedIn</a>
            <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white hover:-translate-y-1 transition-all">YouTube</a>
          </div>
        </Reveal>
      </div>

      {/* --- THE 3D ROBOT EASTER EGG --- */}
      {/* Stands on the footer line. Hover him to make him turn and wave faster. */}
      <div className="rb-wrap absolute cursor-pointer group">
        <div className="rb-tip absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white text-zinc-900 text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap shadow-lg pointer-events-none">
          wow, you scrolled all the way down here!
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-white"></div>
        </div>

        <Robot3D />
      </div>
    </section>
  );
}
