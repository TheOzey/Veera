export type CaseImage = { src: string; alt: string; width: number; height: number }

export type NoteIcon = 'summary' | 'decision' | 'improvements' | 'challenge' | 'target' | 'next' | 'learning' | 'outcome' | 'role' | 'why'

export type Block =
  | { type: 'p'; text: string }
  | { type: 'image'; image: string; bare?: boolean; narrow?: boolean }
  | { type: 'callout'; label: string; text?: string; items?: string[] }
  | { type: 'quotes'; items: string[] }
  | { type: 'checklist'; title: string; intro: string; items: string[]; outro: string }
  | { type: 'personas'; items: { icon: string; name: string; text: string }[] }
  | { type: 'proscons'; pros: string[]; cons: string[] }
  | { type: 'subhead'; text: string; index?: string; badge?: string; tone?: 'neutral' | 'success' }
  | { type: 'bullets'; items: string[] }
  | { type: 'features'; items: { icon: string; text: string }[] }
  /** Numbered phases, e.g. Discover → Define → Develop → Deliver. */
  | { type: 'steps'; items: { title: string; text: string }[] }
  /** Audit dashboard: issue counts by category, major findings and a conclusion. */
  | {
      type: 'stats'
      intro: string
      total: { label: string; value: number }
      breakdown: { label: string; value: number }[]
      findings: { title: string; text: string }[]
      conclusion: string
    }
  /** Highlighted note with an icon, optional body and list. */
  | { type: 'note'; icon: NoteIcon; title: string; text?: string; items?: string[]; ordered?: boolean }
  /** Lettered options with numbered sub-options; `chosen` marks the pick (e.g. "A2"). */
  | {
      type: 'options'
      groups: { key: string; title: string; items: { key?: string; title: string; text: string }[] }[]
      chosen: string
    }
  /** Horizontally scrolling set of screenshots that open in the image viewer. */
  | { type: 'gallery'; images: string[] }
  /** Two-column comparison, e.g. Before → Direction. */
  | { type: 'compare'; columns: [string, string]; rows: [string, string][] }
  /** Row of headline numbers that roll up on view (e.g. 1.5k). */
  | { type: 'metrics'; items: { label: string; emphasis?: string; value: number; decimals?: number; suffix?: string }[] }
  /** Single large quote with optional attribution. */
  | { type: 'pullquote'; text: string; cite?: string }
  /** Step chains compared row by row, e.g. Before vs After. */
  | { type: 'flow'; rows: { label: string; steps: string[]; tone?: 'muted' | 'brand' }[] }
  /** Call-to-action row linking out to supporting material. */
  | { type: 'link'; label: string; text: string; href: string }

export type Section = {
  id: string
  eyebrow?: string
  title: string
  /** One line shown in the preview rail card. */
  teaser: string
  layout?: 'split'
  blocks: Block[]
}

export type CaseStudy = {
  slug: string
  title: string
  titleLines: string[]
  kicker: string
  summary: string
  logo?: CaseImage
  hero: CaseImage
  /** Show the hero as a framed screenshot card instead of a blended illustration. */
  heroFrame?: boolean
  brand: { tint: string; ink: string }
  /** Label/value pairs shown in the hero's meta band. */
  meta: { label: string; value: string }[]
  impact?: { value: string; label: string }[]
  readTime: string
  /** Shows an NDA badge in the hero. */
  nda?: boolean
  /** SHA-256 hex of the password that unlocks the page (cosmetic gate, not real security). */
  passwordHash?: string
  images: Record<string, CaseImage>
  sections: Section[]
  unlock?: { title: string; text: string; label: string; href: string }
}
