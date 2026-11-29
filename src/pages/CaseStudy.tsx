import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { ArrowLeft, Clock, KeyRound, Lock } from 'lucide-react'
import { useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { BlockView } from '@/components/case-study/Blocks'
import { CaseDock, SectionRail, useActiveSection } from '@/components/case-study/Navigation'
import { Footer, rise } from '@/components/Shared'
import { AnimatedBadge } from '@/components/motion/animated-badge'
import { ButtonLink } from '@/components/motion/button/base'
import { Card } from '@/components/motion/card'
import { ImageViewer, ImageViewerContent } from '@/components/motion/morphing-lightbox'
import { ScrollReveal } from '@/components/motion/scroll-reveal'
import { useSmoothScroll } from '@/components/motion/smooth-scroll'
import { TextReveal } from '@/components/motion/text-reveal'
import { EASE_OUT } from '@/lib/ease'
import { cn } from '@/lib/utils'
import { accent, tint } from '@/lib/brand'
import { useLinkProps } from '@/router'
import type { CaseStudy as Study, Section } from '@/case-studies/types'


/**
 * "Back to Home" pinned to the top while reading. Fixed + portalled (the hero
 * clips overflow, so CSS sticky can't escape it); it starts exactly where the
 * hero slot is and turns into a frosted pill once the page scrolls.
 */
function StickyBack() {
  const back = useLinkProps('/')
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24))

  return createPortal(
    <div className="pointer-events-none fixed inset-x-0 top-6 z-40">
      <div className="page">
        <motion.div {...rise(0.05)} className="pointer-events-auto inline-block">
          <ButtonLink
            {...back}
            variant="secondary"
            size="sm"
            className={cn(
              'font-normal text-ink backdrop-blur-xl transition-[background-color,box-shadow,border-color] duration-300 hover:bg-surface',
              scrolled
                ? 'border-ink/[0.08] bg-surface/80 shadow-[0_10px_30px_-12px_rgb(var(--shadow-rgb)/0.3)]'
                : 'border-ink/[0.06] bg-surface/70 shadow-[0_1px_2px_rgb(var(--shadow-rgb)/0.05)]',
            )}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </ButtonLink>
        </motion.div>
      </div>
    </div>,
    document.body,
  )
}

/** Meta values up to this length stay on one line; longer ones wrap. */
const SHORT = 24

/** Grid track per meta column: short values hug their content, long ones get the most room. */
function metaColumns(study: Study) {
  const track = (len: number) => (len <= SHORT ? 'auto' : len > 40 ? 'minmax(0,1.7fr)' : 'minmax(0,1fr)')
  const tracks = study.meta.map((m) => track(m.value.length))
  if (study.impact) tracks.push('minmax(0,1.7fr)')
  return tracks.join(' ')
}

function Hero({ study }: { study: Study }) {
  const reduce = useReducedMotion()
  const wash = tint(study.brand)
  const ink = accent(study.brand)
  // The meta strip keeps the strong brand colour behind white text in both themes.
  const band = study.brand.ink

  return (
    <header className="relative overflow-hidden" style={{ background: `linear-gradient(180deg, ${wash} 0%, color-mix(in oklab, ${wash} 55%, var(--background)) 100%)` }}>
      {/* Soft light + faint grid, echoing the home hero. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)',
          backgroundSize: '33px 33px',
          maskImage: 'radial-gradient(ellipse 60% 70% at 70% 30%, #000 20%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 60% 70% at 70% 30%, #000 20%, transparent 75%)',
        }}
      />
      <div className="page relative pt-6 pb-14">
        {/* Reserves the slot the fixed StickyBack button sits over at the top of the page. */}
        <div aria-hidden className="h-8" />

        {/* Single column at reading width: kicker, title and summary, then the hero image full-width. */}
        <div className="mt-12">
          <div>
            <motion.div {...rise(0.15)} className="flex flex-wrap items-center gap-2.5">
              <p className="text-[12px] font-medium tracking-[0.14em] uppercase" style={{ color: ink }}>
                {study.kicker}
              </p>
              {study.nda && (
                <AnimatedBadge status="warning" size="sm" icon={<Lock className="h-3 w-3" />}>
                  NDA
                </AnimatedBadge>
              )}
              <span className="inline-flex items-center gap-1.5 text-[12px] text-soft">
                <Clock className="size-3.5" />
                {study.readTime}
              </span>
            </motion.div>
            {study.logo && (
              <motion.img {...rise(0.2)} src={study.logo.src} alt={study.logo.alt} width={study.logo.width} height={study.logo.height} className="mt-3 h-7 w-auto dark:box-content dark:rounded-md dark:bg-white dark:px-2 dark:py-1" />
            )}
            <h1 className="mt-6 font-inter text-[32px] leading-[1.15] font-semibold tracking-[-0.03em] text-ink sm:text-[40px]">
              {study.titleLines.map((line, i) => (
                <TextReveal key={line} as="span" text={line} split="word" stagger={0.06} delay={0.25 + i * 0.18} blur={8} className="block" />
              ))}
            </h1>
            <motion.p {...rise(0.6)} className="mt-4 text-[16px] leading-7 text-body">
              {study.summary}
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 16, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, ease: EASE_OUT, delay: 0.35 }}
            className="mt-10 flex justify-center"
          >
            <motion.img
              src={study.hero.src}
              alt={study.hero.alt}
              width={study.hero.width}
              height={study.hero.height}
              className={cn(
                'w-full',
                study.heroFrame
                  ? 'preview-surface rounded-2xl bg-surface p-1.5'
                  : 'max-w-[520px] mix-blend-multiply [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,#000_55%,transparent_100%)] dark:rounded-2xl dark:mix-blend-normal dark:[mask-image:none]',
              )}
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </div>
      </div>

      {/* Meta band: the original's brand-blue strip, with the outcomes alongside. */}
      <div style={{ background: band }} className="relative text-white">
        {/* One row on md+, columns sized to their content; two columns on phones. */}
        <div
          className="page grid grid-cols-2 gap-x-6 gap-y-5 py-6 md:[grid-template-columns:var(--meta-cols)] md:gap-x-8"
          style={{ ['--meta-cols' as string]: metaColumns(study) }}
        >
          {study.meta.map((m, i) => (
            <motion.div key={m.label} {...rise(0.7 + i * 0.06)} className={cn('min-w-0', m.value.length <= SHORT && 'md:whitespace-nowrap')}>
              <p className="text-[12px] text-white/65">{m.label}</p>
              <p className="mt-1 font-inter text-[15px] leading-snug font-medium">{m.value}</p>
            </motion.div>
          ))}
          {study.impact && (
            <motion.div {...rise(0.82)} className="col-span-2 min-w-0 md:col-span-1">
              <p className="text-[12px] text-white/65">Impact</p>
              <p className="mt-1 font-inter text-[15px] leading-snug font-medium">
                {study.impact.map((x, i) => (
                  <span key={x.label}>
                    {i > 0 && <span className="px-1.5 text-white/40">·</span>}
                    {x.value} <span className="font-normal text-white/70">{x.label.toLowerCase()}</span>
                  </span>
                ))}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </header>
  )
}

function SectionView({ section, index, total, study }: { section: Section; index: number; total: number; study: Study }) {
  const split = section.layout === 'split'
  const [first, ...rest] = section.blocks
  return (
    <section id={section.id} className="scroll-mt-24 pt-[88px] first:pt-[72px]">
      <ScrollReveal y={14} blur={4} amount={0.5}>
        <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.12em] uppercase">
          <span className="tabular-nums text-faint">{String(index + 1).padStart(2, '0')}</span>
          <span aria-hidden className="h-px w-6 bg-line" />
          <span style={{ color: accent(study.brand) }}>{section.eyebrow ?? 'Overview'}</span>
          <span className="sr-only">
            Section {index + 1} of {total}
          </span>
        </div>
        <h2 className="mt-3 font-inter text-[28px] leading-[1.2] font-semibold tracking-[-0.025em] text-ink sm:text-[30px]">
          {section.title}
        </h2>
      </ScrollReveal>

      <div className={cn('mt-1', split && 'grid items-center gap-8 md:grid-cols-[1fr_1.1fr]')}>
        {split ? (
          <>
            <BlockView block={first} study={study} />
            <div>
              {rest.map((b, i) => (
                <BlockView key={i} block={b} study={study} />
              ))}
            </div>
          </>
        ) : (
          section.blocks.map((b, i) => <BlockView key={i} block={b} study={study} />)
        )}
      </div>
    </section>
  )
}

function EndCard({ study }: { study: Study }) {
  const home = useLinkProps('/')
  const about = useLinkProps('/about')
  if (!study.unlock)
    return (
      <ScrollReveal y={16} blur={6} amount={0.4}>
        <Card
          variant="outlined"
          className="preview-surface mt-[96px] items-center gap-0 overflow-hidden rounded-3xl border-0 py-10 text-center"
          style={{ background: `radial-gradient(120% 90% at 50% 0%, ${tint(study.brand)}, var(--surface) 70%)` }}
        >
          <p className="font-caveat text-[40px] leading-none text-ink">Thank you</p>
          <p className="mt-3 px-6 text-[15px] leading-7 text-body">Thanks for reading the case study.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2 px-6">
            <ButtonLink {...home} size="sm" className="px-4 font-normal">
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </ButtonLink>
            <ButtonLink {...about} variant="secondary" size="sm" className="border-ink/[0.08] bg-surface px-4 font-normal text-ink">
              About me
            </ButtonLink>
          </div>
        </Card>
      </ScrollReveal>
    )
  const unlock = study.unlock
  return (
    <ScrollReveal y={16} blur={6} amount={0.4}>
      <Card
        variant="outlined"
        className="preview-surface mt-[96px] items-center gap-0 overflow-hidden rounded-3xl border-0 py-10 text-center"
        style={{ background: `radial-gradient(120% 90% at 50% 0%, ${tint(study.brand)}, var(--surface) 70%)` }}
      >
        <span className="grid size-12 place-items-center rounded-2xl bg-surface shadow-[0_8px_24px_-10px_rgb(var(--shadow-rgb)/0.3)]" style={{ color: accent(study.brand) }}>
          <Lock className="size-5" />
        </span>
        <h2 className="mt-5 px-6 font-inter text-[24px] font-semibold tracking-[-0.02em] text-ink">{unlock.title}</h2>
        <p className="mt-2 px-6 text-[15px] leading-7 text-body">{unlock.text}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2 px-6">
          <ButtonLink href={unlock.href} target="_blank" rel="noreferrer" size="sm" className="px-4 font-normal">
            <KeyRound className="h-3.5 w-3.5" />
            {unlock.label}
          </ButtonLink>
          <ButtonLink {...home} variant="secondary" size="sm" className="border-ink/[0.08] bg-surface px-4 font-normal text-ink">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </ButtonLink>
        </div>
      </Card>
    </ScrollReveal>
  )
}

/** `chrome` shows the floating Back button, section rail and dock; held off while the page is being revealed. */
export function CaseStudy({ study, chrome = true }: { study: Study; chrome?: boolean }) {
  const ids = useMemo(() => study.sections.map((s) => s.id), [study])
  const active = useActiveSection(ids)
  const { lenis } = useSmoothScroll()
  const images = useMemo(() => Object.entries(study.images).map(([id, img]) => ({ id, ...img })), [study])

  return (
    <ImageViewer
      images={images}
      label={`${study.title} images`}
      // Pause smooth scrolling while the viewer owns the wheel (zoom/pan).
      onValueChange={(id) => (id ? lenis?.stop() : lenis?.start())}
    >
      {chrome && <StickyBack />}
      <Hero study={study} />
      {chrome && <SectionRail sections={study.sections} active={active} />}

      <main className="page">
        {study.sections.map((s, i) => (
          <SectionView key={s.id} section={s} index={i} total={study.sections.length} study={study} />
        ))}
        <EndCard study={study} />
      </main>

      <Footer />
      <div aria-hidden className="h-16" />
      {chrome && <CaseDock sections={study.sections} active={active} unlockHref={study.unlock?.href} />}
      <ImageViewerContent />
    </ImageViewer>
  )
}
