"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Arrow from "./Arrow";
import { STORE_URL } from "@/lib/store";

/* ------------------------------------------------------------------
   NAV — one bar on every page. It lives in the shared layout, so it
   stays mounted while Next.js swaps pages, and the current page comes
   from the URL.
------------------------------------------------------------------ */
const PAGES = [
  { key: "home", href: "/", label: "Templates" },
  { key: "projects", href: "/projects/", label: "Projects" },
  { key: "about", href: "/about/", label: "About" },
];

const pageFrom = (path) => {
  if (path.startsWith("/projects")) return "projects";
  if (path.startsWith("/about")) return "about";
  return "home";
};

export default function Nav() {
  const page = pageFrom(usePathname() ?? "/");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav-bar fixed inset-x-0 top-0 z-50 flex items-center justify-between ${scrolled ? "is-scrolled" : ""}`}>
      <Link href="/" aria-label="Elestack home" className="flex items-center">
        <img src="/logo.svg" alt="Elestack" className="h-5 w-auto" width="33" height="20" />
      </Link>
      <ul className="nav-links flex items-center">
        {PAGES.map((l) => (
          <li key={l.key}>
            <Link
              href={l.href}
              aria-current={page === l.key ? "page" : undefined}
              className={`font-mono text-xs uppercase tracking-widest transition-colors ${
                page === l.key ? "text-sky-400" : "text-zinc-400 hover:text-sky-400"
              }`}
            >
              {l.label}
            </Link>
          </li>
        ))}
        <li className="nav-store">
          <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-solid btn-sm">
            Store <Arrow />
          </a>
        </li>
      </ul>
    </nav>
  );
}
