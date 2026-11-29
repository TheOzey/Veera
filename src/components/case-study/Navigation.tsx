import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpToLine, ChevronDown, ChevronUp, House, KeyRound, UserRound, type LucideIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Dock, DockItem, DockSeparator } from '@/components/motion/dock'
import { PreviewRail, type PreviewRailItem } from '@/components/motion/preview-rail'
import { useSmoothScroll } from '@/components/motion/smooth-scroll'
import { Tooltip } from '@/components/motion/tooltip'
import { EASE_OUT } from '@/lib/ease'
import { cn } from '@/lib/utils'
import { useRouter } from '@/router'
import type { Section } from '@/case-studies/types'

const SCROLL_OFFSET = -88

/** Tracks which section sits under the reading line (40% down the viewport). */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const visible = new Map<string, boolean>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting)
        const first = ids.find((id) => visible.get(id))
        if (first) setActive(first)
        else if (window.scrollY < 200) setActive(null)
      },
      { rootMargin: '-40% 0px -59% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])
  return active
}

/** beUI PreviewRail pinned to the left edge: ticks per section, hover for a preview card. */
export function SectionRail({ sections, active }: { sections: Section[]; active: string | null }) {
  const { scrollTo } = useSmoothScroll()
  const reduce = useReducedMotion()
  const items: PreviewRailItem[] = sections.map((s) => ({ id: s.id, label: s.title, description: s.teaser }))
  const visible = active !== null

  return createPortal(
    <motion.div
      initial={false}
      animate={{ opacity: visible ? 1 : 0, x: visible || reduce ? 0 : -12 }}
      transition={{ duration: 0.4, ease: EASE_OUT }}
      className={cn(
        'fixed top-1/2 left-5 z-40 hidden -translate-y-1/2 lg:block',
        !visible && 'pointer-events-none',
      )}
    >
      <PreviewRail
        items={items}
        activeId={active ?? sections[0].id}
        highlightActive
        itemSize={22}
        label="Case study sections"
        onItemSelect={(item) => scrollTo(`#${item.id}`, { offset: SCROLL_OFFSET })}
        className="pointer-events-none w-[300px]"
        railClassName="pointer-events-auto"
        renderPreview={(item) => {
          const index = sections.findIndex((s) => s.id === item.id)
          const section = sections[index]
          return (
            <div className="glass rounded-2xl px-4 py-3">
              <p className="flex items-center gap-2 text-[10.5px] font-medium tracking-[0.1em] text-faint uppercase">
                <span className="tabular-nums">
                  {String(index + 1).padStart(2, '0')} / {String(sections.length).padStart(2, '0')}
                </span>
                {section.eyebrow && (
                  <>
                    <span aria-hidden>·</span>
                    {section.eyebrow}
                  </>
                )}
              </p>
              <p className="mt-1 font-inter text-[14px] font-semibold tracking-[-0.01em] text-ink">{item.label}</p>
              <p className="mt-0.5 text-[12.5px] leading-5 text-soft">{item.description}</p>
            </div>
          )
        }}
      />
    </motion.div>,
    document.body,
  )
}

type DockAction = { label: string; icon: LucideIcon; onClick?: () => void; href?: string; disabled?: boolean }

/** beUI Dock floating at the bottom: home, about, section stepping, top and unlock. */
export function CaseDock({
  sections,
  active,
  unlockHref,
}: {
  sections: Section[]
  active: string | null
  unlockHref?: string
}) {
  const { navigate } = useRouter()
  const { scrollTo } = useSmoothScroll()
  const [hovered, setHovered] = useState<string | null>(null)

  const index = active ? sections.findIndex((s) => s.id === active) : -1
  const go = (i: number) => {
    if (i < 0) scrollTo(0)
    else if (sections[i]) scrollTo(`#${sections[i].id}`, { offset: SCROLL_OFFSET })
  }

  const groups: DockAction[][] = [
    [
      { label: 'Home', icon: House, onClick: () => navigate('/') },
      { label: 'About', icon: UserRound, onClick: () => navigate('/about') },
    ],
    [
      { label: 'Previous section', icon: ChevronUp, onClick: () => go(index - 1), disabled: index < 0 },
      { label: 'Next section', icon: ChevronDown, onClick: () => go(index + 1), disabled: index >= sections.length - 1 },
    ],
    [
      { label: 'Back to top', icon: ArrowUpToLine, onClick: () => scrollTo(0) },
      ...(unlockHref ? [{ label: 'Unlock full case study', icon: KeyRound, href: unlockHref }] : []),
    ],
  ]

  return createPortal(
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.6 }}
      className="fixed inset-x-0 bottom-5 z-40 flex justify-center px-4"
      onMouseLeave={() => setHovered(null)}
    >
      <Dock size={40} className="border-ink/[0.06] bg-surface/75 shadow-[0_18px_50px_-20px_rgb(var(--shadow-rgb)/0.35)]">
        {groups.map((group, g) => (
          <div key={g} className="flex items-end gap-1.5">
            {g > 0 && <DockSeparator />}
            {group.map(({ label, icon: Icon, onClick, href, disabled }) => {
              const common = cn(
                'grid size-full place-items-center rounded-full text-ink/80 outline-none transition-colors',
                'hover:text-ink focus-visible:ring-2 focus-visible:ring-ring',
                disabled && 'pointer-events-none opacity-30',
              )
              const icon = <Icon className="size-[18px]" strokeWidth={1.8} />
              return (
                <DockItem key={label} active={hovered === label}>
                  <Tooltip content={label} side="top" sideOffset={10}>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={label}
                        className={common}
                        onPointerEnter={() => setHovered(label)}
                        onFocus={() => setHovered(label)}
                      >
                        {icon}
                      </a>
                    ) : (
                      <button
                        type="button"
                        aria-label={label}
                        disabled={disabled}
                        onClick={onClick}
                        className={common}
                        onPointerEnter={() => setHovered(label)}
                        onFocus={() => setHovered(label)}
                      >
                        {icon}
                      </button>
                    )}
                  </Tooltip>
                </DockItem>
              )
            })}
          </div>
        ))}
      </Dock>
    </motion.div>,
    document.body,
  )
}
