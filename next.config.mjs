/** @type {import('next').NextConfig} */
const nextConfig = {
  // Plain static files, like the old Vite build: any static host serves them.
  output: "export",
  // The export lands in dist/, where the host already looks for the site.
  distDir: "dist",
  // /about/ and /projects/ keep their trailing slash, as in the sitemap and
  // canonical URLs, and build to about/index.html and projects/index.html.
  trailingSlash: true,
  // A copy of the site one folder up has its own lockfile; pin the root here.
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
