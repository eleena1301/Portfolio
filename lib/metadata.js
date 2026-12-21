// Builds one page's metadata: title, description, canonical URL and the
// matching social preview tags. Paths resolve against metadataBase in
// app/layout.jsx.
export const pageMetadata = ({ title, description, path }) => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", url: path, title, description },
});
