import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const SITE_URL = "https://elestack.com";

// Defaults for every page; each page sets its own title, description and
// canonical URL. To get a large image card, add public/og-image.png
// (1200x630), then set openGraph.images and twitter.card to
// "summary_large_image".
export const metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
  openGraph: { type: "website" },
  twitter: { card: "summary" },
};

export default function RootLayout({ children }) {
  return (
    // the attribute lets Next.js turn smooth scrolling off while it changes page
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <div className="site text-zinc-300 font-sans selection:bg-sky-500/30 overflow-x-hidden">
          {/* overflow-x-hidden: absolutely-positioned decoration (the robot, the
            tooltip) can extend past the viewport on narrow screens, and any
            overflow gives the whole page a horizontal scrollbar. */}
          <Nav />

          {/* brand glow, light blue on blue-black */}
          <div className="site-glow fixed inset-0 z-0 pointer-events-none" />

          <main className="relative z-10">{children}</main>
          <div className="relative z-10">
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
