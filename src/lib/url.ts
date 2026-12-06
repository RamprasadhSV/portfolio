// Internal links and public files must respect the site's base path:
// on GitHub Pages a project site lives under /<repo-name>/, not at the domain root.
// Use url('/work') instead of '/work' everywhere.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path: string): string {
  if (/^[a-z]+:/i.test(path) || path.startsWith('#')) return path; // external, mailto:, anchors
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
