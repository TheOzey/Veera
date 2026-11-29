/**
 * The site can be served from the domain root ("/") or a sub-path such as
 * "/UX-Portfolio/" on GitHub Pages. Vite exposes that as BASE_URL (always ending
 * in "/"). App routes stay root-relative ("/about"); these helpers translate at
 * the edges: browser URLs and files in public/.
 */
const BASE = import.meta.env.BASE_URL

/** URL for a file in public/, e.g. asset('resume/cv.pdf'). */
export const asset = (path: string) => BASE + path.replace(/^\/+/, '')

/** Browser URL for an app route, e.g. toUrl('/about') -> '/UX-Portfolio/about'. */
export const toUrl = (route: string) => BASE + route.replace(/^\/+/, '')

/** App route for a browser pathname, e.g. '/UX-Portfolio/about' -> '/about'. */
export function fromUrl(pathname: string) {
  const base = BASE.replace(/\/$/, '')
  const rest = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname
  return rest.startsWith('/') ? rest : '/' + rest
}
