/**
 * Theme-aware brand colours for case studies. Each study defines a light tint
 * and a strong ink; these return CSS colours that pick the right value for the
 * current theme via light-dark() (driven by `color-scheme` on <html>).
 */
type Brand = { tint: string; ink: string }

/** Soft background wash: the light tint, or a low-glare ink mix in dark mode. */
export const tint = (b: Brand) => `light-dark(${b.tint}, color-mix(in oklab, ${b.ink} 24%, #121417))`

/** Accent for text and icons: the brand ink, lifted for contrast in dark mode. */
export const accent = (b: Brand) => `light-dark(${b.ink}, color-mix(in oklab, ${b.ink} 45%, #e6e9ee))`
