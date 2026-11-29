import { motion, useScroll, useSpring } from 'motion/react'
import { createPortal } from 'react-dom'
import { ThemeToggle } from '@/components/motion/theme-toggle'
import { ButtonLink } from '@/components/motion/button/base'
import { ScrollReveal } from '@/components/motion/scroll-reveal'
import { TextShimmer } from '@/components/motion/text-shimmer'
import { Tooltip } from '@/components/motion/tooltip'
import { EASE_OUT } from '@/lib/ease'
import { cn } from '@/lib/utils'
import { profile } from '@/data'
import { useLinkProps } from '@/router'

/** Staggered fade-up used for hero copy. */
export const rise = (delay: number) => ({
  initial: { opacity: 0, y: 10, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.9, ease: EASE_OUT, delay },
})

/** External sites, mail links and files (e.g. the resume PDF) open outside the app router. */
const isExternal = (href: string) => /^(https?:|mailto:)/.test(href) || /\.[a-z0-9]{2,4}$/i.test(href)

/** beUI ghost ButtonLink, pulled flush with the column edge so the layout stays put. */
export function InlineLink({
  href,
  edge,
  children,
}: {
  href: string
  edge?: 'start' | 'end'
  children: React.ReactNode
}) {
  const internal = useLinkProps(href)
  const props = isExternal(href) ? { href, target: '_blank', rel: 'noreferrer' } : internal
  return (
    <ButtonLink
      {...props}
      variant="ghost"
      size="sm"
      className={cn(
        'text-[14px] font-normal tracking-[0.005em] text-link hover:bg-[#4285f4]/[0.07] hover:text-link',
        edge === 'start' && '-ml-3',
        edge === 'end' && '-mr-3',
      )}
    >
      {children}
    </ButtonLink>
  )
}

export function SectionTitle({ muted, strong, count }: { muted?: string; strong: string; count?: number }) {
  return (
    <ScrollReveal y={12} blur={4} amount={0.6}>
      <div className="flex items-center gap-4">
        <h2 className="min-w-0 font-inter text-[26px] leading-[31.2px] font-medium tracking-[-0.022em] sm:shrink-0">
          {muted && <span className="text-faint">{muted} </span>}
          <span className="text-ink">{strong}</span>
        </h2>
        <span aria-hidden className="hidden h-px min-w-6 flex-1 translate-y-[3px] bg-gradient-to-r from-line to-transparent sm:block" />
        {count != null && (
          <span className="ml-auto shrink-0 translate-y-[3px] font-inter text-[11px] font-medium tracking-[0.08em] text-faint tabular-nums sm:ml-0">
            {String(count).padStart(2, '0')}
          </span>
        )}
      </div>
    </ScrollReveal>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.3 })
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-px origin-left bg-gradient-to-r from-[#4285f4]/0 via-[#4285f4]/70 to-[#4285f4]"
    />
  )
}

/** Two soft, slowly drifting pools of light behind the hero. */
export function HeroGlow() {
  const mask = 'linear-gradient(to bottom, #000 45%, transparent 100%)'
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      <div className="glow-a absolute top-[40px] left-1/2 h-[260px] w-[360px] -translate-x-[110%] rounded-full bg-[#4285f4]/[0.07] blur-[70px]" />
      <div className="glow-b absolute top-[90px] left-1/2 h-[220px] w-[320px] translate-x-[5%] rounded-full bg-[#f5b83d]/[0.07] blur-[80px]" />
    </div>
  )
}

export function Footer() {
  return (
    <footer className="page mt-[96px] pb-[90px]">
      <div aria-hidden className="h-px bg-gradient-to-r from-transparent via-line to-transparent" />
      <ScrollReveal y={10} blur={4} amount={0.5} className="mt-[86px] flex flex-col items-center gap-[22px]">
        <p className="text-center text-[12px] leading-[20.4px] text-soft">
          Thanks for stopping by - I promise,{' '}
          <TextShimmer duration={3} className="font-medium">
            the pixels are friendly.
          </TextShimmer>{' '}
          <motion.span
            className="inline-block"
            whileHover={{ rotate: [0, -18, 14, -8, 0], scale: 1.2 }}
            transition={{ duration: 0.6 }}
          >
            🎉
          </motion.span>
        </p>
        <div className="flex items-center gap-[18px]">
          {[
            { href: profile.linkedin, icon: profile.icons.linkedin, label: 'LinkedIn' },
            { href: profile.medium, icon: profile.icons.medium, label: 'Medium' },
          ].map((s) => (
            <Tooltip key={s.label} content={s.label} side="bottom">
              <ButtonLink
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                variant="ghost"
                size="icon"
                className="group size-10"
              >
                <img
                  src={s.icon}
                  alt=""
                  className="size-6 object-contain opacity-70 grayscale transition-[opacity,filter] duration-300 group-hover:opacity-100 group-hover:grayscale-0 dark:invert"
                />
              </ButtonLink>
            </Tooltip>
          ))}
        </div>
      </ScrollReveal>
    </footer>
  )
}

/**
 * beUI ThemeToggle (Blinds variant), pinned to the top-right of the page column
 * on every page. Portalled so page transforms never re-anchor it.
 */
export function ThemeSwitch() {
  return createPortal(
    <div className="pointer-events-none fixed inset-x-0 top-6 z-50">
      <div className="page flex justify-end">
        <motion.div {...rise(0.1)} className="pointer-events-auto">
          <Tooltip content="Toggle theme" side="bottom">
            <ThemeToggle
              variant="blinds"
              className="glass size-9 rounded-full text-ink shadow-[0_6px_20px_-10px_rgb(var(--shadow-rgb)/0.35)] transition-colors hover:text-link"
              iconClassName="size-4"
            />
          </Tooltip>
        </motion.div>
      </div>
    </div>,
    document.body,
  )
}
