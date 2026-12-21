/* ------------------------------------------------------------------
   STORE — every template on the home page. Change a URL or price here
   and the cards update. Slugs are the Gumroad permalinks
   (elestack.gumroad.com/l/<slug>).
------------------------------------------------------------------ */
export const STORE_URL = "https://elestack.gumroad.com";
export const YOUTUBE_URL = "https://www.youtube.com/@elestack";
export const gumroad = (slug) => `${STORE_URL}/l/${slug}`;

export const WEBSITES = [
  {
    slug: "launchpad", name: "Launchpad", kind: "SaaS website", price: "$39",
    blurb: "A complete 13-page SaaS website. Light & dark mode, no build step.",
    demo: "https://elestack-launchpad-demo.netlify.app",
  },
  {
    slug: "atelier", name: "Atelier", kind: "Agency & portfolio", price: "$49",
    blurb: "A bold, editorial 12-page website for studios, agencies and freelancers.",
    demo: "https://elestack-atelier-demo.netlify.app",
  },
  {
    slug: "lyceum", name: "Lyceum", kind: "School dashboard", price: "$49",
    blurb: "Three dashboards in one app: admin, teacher and student. 17 pages, charts included.",
    demo: "https://elestack-lyceum-demo.netlify.app",
  },
  {
    slug: "crema", name: "Crema", kind: "Café with ordering", price: "$49",
    blurb: "A minimal café website with menu, cart, checkout and order tracking. 13 pages.",
    demo: "https://elestack-crema-demo.netlify.app",
  },
];

export const RESUMES = [
  {
    slug: "atlas", name: "Atlas", kind: "Two-column", price: "Free",
    blurb: "A modern two-column resume with a tinted sidebar, plus a matching cover letter.",
  },
  {
    slug: "meridian", name: "Meridian", kind: "Classic · ATS-friendly", price: "$5",
    blurb: "A timeless single-column resume with accent rules, plus a matching cover letter.",
  },
  {
    slug: "linen", name: "Linen", kind: "Minimal · ATS-friendly", price: "$5",
    blurb: "A calm, minimal resume and matching cover letter.",
  },
  {
    slug: "kestrel", name: "Kestrel", kind: "Colour header", price: "$5",
    blurb: "A confident resume with a colour header band and a two-column layout, plus a matching cover letter.",
  },
];
