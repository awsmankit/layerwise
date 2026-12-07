/**
 * Prefix an absolute site path with the configured base (needed on GitHub
 * Pages project sites, which live under /<repo>/). Works in .astro files and
 * in React islands because both see import.meta.env.BASE_URL.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!path.startsWith('/')) return path;
  return `${base}${path}`;
}

/** LinkedIn's post box with the text filled in, on the desktop site only: phones hand /feed links to the LinkedIn app, which drops the text. */
export const linkedInPostUrl = (text: string) => `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(text)}`;

/** A touch phone or tablet with a share menu: post to LinkedIn through that menu instead of the link above. */
export const sharesToApps = () => typeof navigator.share === 'function' && matchMedia('(pointer: coarse)').matches;
