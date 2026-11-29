import { motion } from 'motion/react'
import { Fragment } from 'react'
import { Brain, Calendar, CodeXml, Mail, Search, type LucideIcon } from 'lucide-react'
import { HeroGrid } from '@/components/HeroGrid'
import { Footer, HeroGlow, InlineLink, SectionTitle, rise } from '@/components/Shared'
import { ButtonLink } from '@/components/motion/button/base'
import { Card } from '@/components/motion/card'
import { NumberTicker } from '@/components/motion/number-ticker'
import { ScrollReveal } from '@/components/motion/scroll-reveal'
import { TextReveal } from '@/components/motion/text-reveal'
import { Rich } from '@/components/case-study/Blocks'
import { EASE_OUT } from '@/lib/ease'
import { about, profile } from '@/data'


/** lucide dropped brand marks, so LinkedIn is drawn inline. */
function Linkedin({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

/** Figma mark in lucide's outline style (lucide no longer ships brand icons). */
function Figma({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" />
      <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" />
      <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" />
      <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" />
      <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" />
    </svg>
  )
}

/** One accent per stage, so the four steps read as a progression. */
const APPROACH: Record<(typeof about.approach)[number]['icon'], { icon: LucideIcon | typeof Figma; color: string }> = {
  discover: { icon: Search, color: '#4285f4' },
  think: { icon: Brain, color: '#7c5cff' },
  design: { icon: Figma, color: '#e8772e' },
  build: { icon: CodeXml, color: '#12a37b' },
}

/** Bento layout: wide and narrow cards alternate per row, so the grid reads uneven. */
const BENTO_SPAN = ['md:col-span-4', 'md:col-span-3', 'md:col-span-3', 'md:col-span-4']

function ApproachCard({ step, index }: { step: (typeof about.approach)[number]; index: number }) {
  const { icon: Icon, color } = APPROACH[step.icon]
  return (
    <ScrollReveal y={16} blur={5} amount={0.4} delay={(index % 2) * 0.08} className={BENTO_SPAN[index]}>
      <Card
        variant="outlined"
        size="compact"
        className="preview-surface relative h-full min-h-[168px] gap-3 overflow-hidden rounded-2xl border-0"
        style={{ background: `radial-gradient(120% 90% at 100% 0%, color-mix(in oklab, ${color} 9%, var(--surface)), var(--surface) 60%)` }}
      >
        {/* Oversized, faint stage icon as a quiet bento accent. */}
        <Icon aria-hidden className="pointer-events-none absolute -top-6 -right-6 size-28 opacity-[0.05]" style={{ color }} />
        <div className="px-4">
          <span
            className="grid size-10 place-items-center rounded-xl"
            style={{ background: `color-mix(in oklab, ${color} 13%, var(--surface))`, color }}
          >
            <Icon className="size-[19px]" />
          </span>
        </div>
        <div className="relative mt-auto px-4">
          <h3 className="font-inter text-[16px] font-semibold tracking-[-0.012em] text-ink">{step.title}</h3>
          <p className="mt-1 max-w-[380px] text-[13.5px] leading-[1.6] text-body">{step.text}</p>
        </div>
      </Card>
    </ScrollReveal>
  )
}

function Stat({ value, suffix, title, label, delay }: (typeof about.stats)[number] & { delay: number }) {
  return (
    <motion.div {...rise(delay)}>
      <Card variant="outlined" size="compact" className="preview-surface gap-1 rounded-[14px] border-0 bg-surface/80 px-0 py-3.5">
        <div className="flex items-baseline gap-1.5 px-4 font-inter text-[18px] leading-[21.6px] font-bold tracking-[-0.02em] text-ink">
          <NumberTicker value={value} suffix={suffix} duration={1.1} stagger={0.08} />
          {title && <span>{title}</span>}
        </div>
        <p className="px-4 text-[12px] leading-5 text-soft">{label}</p>
      </Card>
    </motion.div>
  )
}

function ExperienceRow({ item, index }: { item: (typeof about.experience)[number]; index: number }) {
  return (
    <ScrollReveal y={14} blur={4} amount={0.6} delay={index * 0.06}>
      <div className="grid grid-cols-1 gap-1.5 min-[560px]:grid-cols-[190px_1fr] min-[560px]:gap-x-[10px] min-[560px]:gap-y-0">
        <div className="flex items-center gap-2 text-[14px] leading-[25.2px] text-soft min-[560px]:block">
          <p className="flex items-center gap-2 font-medium">
            {item.period}
            {item.current && (
              <span className="relative inline-flex size-1.5" aria-label="Current role">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60" />
                <span className="relative size-1.5 rounded-full bg-emerald-500" />
              </span>
            )}
          </p>
          <p className="tabular-nums">{item.duration}</p>
        </div>
        <div>
          <h3 className="font-inter text-[16px] leading-[22.4px] font-semibold tracking-[-0.012em] text-ink">
            {item.role}
          </h3>
          <p className="mt-1 text-[14px] leading-[16.8px] font-medium text-[#2eb6ff]">
            {item.companies.map((c, i) => (
              <span key={c}>
                {i > 0 && <span className="px-1.5 text-faint">·</span>}
                {c}
              </span>
            ))}
          </p>
          {item.summary && <p className="mt-2.5 text-[14px] leading-[1.65] text-body">{item.summary}</p>}
        </div>
      </div>
    </ScrollReveal>
  )
}

export function About() {
  const contacts = [
    { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
    { label: 'Book 1:1', href: about.contact.book, icon: Calendar },
    { label: 'Email', href: about.contact.email, icon: Mail },
  ]

  return (
    <>
      <header className="relative overflow-hidden">
        <HeroGlow />
        <HeroGrid />
        <div className="page relative pt-[150px]">
          <div className="flex items-center gap-6 min-[560px]:gap-[50px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1, ease: EASE_OUT }}
              className="relative size-[100px] shrink-0"
            >
              <div className="absolute -inset-1.5 rounded-full bg-gradient-to-br from-[#4285f4]/15 via-transparent to-[#f5b83d]/20" />
              <img
                src={about.avatar}
                alt={profile.name}
                className="relative size-full rounded-full object-cover shadow-[0_10px_30px_-12px_rgb(var(--shadow-rgb)/0.35)] ring-4 ring-surface"
              />
            </motion.div>
            <blockquote className="relative min-w-0">
              <span aria-hidden className="absolute -top-4 -left-0.5 font-caveat text-[28px] leading-[14px] text-faint">
                “
              </span>
              <TextReveal
                as="p"
                text={about.quote}
                split="word"
                stagger={0.06}
                delay={0.2}
                blur={6}
                className="font-caveat text-[28px] leading-[33px] font-medium text-ink"
              />
            </blockquote>
          </div>

          <motion.div {...rise(0.45)} className="mt-[36px]">
            <h1 className="font-inter text-[20px] leading-snug font-semibold tracking-[-0.018em] text-ink">
              {about.heading.name}
              <span className="text-faint"> - </span>
              <span className="text-soft">{about.heading.title}</span>
            </h1>
          </motion.div>
          <motion.p {...rise(0.55)} className="mt-1.5 text-[13.5px] leading-6 text-soft">
            {about.tagline.map((line, i) => (
              // Each phrase stays whole; the spaces around the dot are where a narrow screen wraps.
              <Fragment key={line}>
                {i > 0 && (
                  <>
                    {' '}
                    <span aria-hidden className="px-1 text-faint">
                      ·
                    </span>{' '}
                  </>
                )}
                <span className="whitespace-nowrap">{line}</span>
              </Fragment>
            ))}
          </motion.p>
          {about.intro.map((para, i) => (
            <motion.p key={i} {...rise(0.85 + i * 0.08)} className="mt-4 text-[14.5px] leading-[1.75] text-body first-of-type:mt-5">
              <Rich text={para} />
            </motion.p>
          ))}

          <div className="mt-4 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2">
            {about.stats.map((s, i) => (
              <Stat key={s.label} {...s} delay={1 + i * 0.08} />
            ))}
          </div>

          <motion.nav {...rise(1.15)} className="mt-[30px] flex items-center justify-between">
            <div className="flex items-center gap-4">
              <InlineLink href="/" edge="start">
                Work
              </InlineLink>
              <InlineLink href={about.resume}>Resume</InlineLink>
            </div>
          </motion.nav>
        </div>
      </header>

      <main className="page relative">
        <section className="mt-[100px]">
          <SectionTitle muted="How I approach" strong="product design" count={about.approach.length} />
          <div className="mt-9 grid gap-3 md:grid-cols-7">
            {about.approach.map((step, i) => (
              <ApproachCard key={step.title} step={step} index={i} />
            ))}
          </div>
        </section>

        <section className="mt-[100px]">
          <SectionTitle strong="Experience" count={about.experience.length} />
          <div className="mt-9 flex flex-col gap-[32px]">
            {about.experience.map((item, i) => (
              <ExperienceRow key={item.period} item={item} index={i} />
            ))}
          </div>
        </section>

        <section className="mt-[100px]">
          <SectionTitle muted="Let's get in" strong="Touch" />
          <ScrollReveal y={10} blur={4} amount={0.6}>
            <p className="mt-2 text-[14px] leading-6 text-body">{about.contact.blurb}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {contacts.map(({ label, href, icon: Icon }) => (
                <ButtonLink
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  variant="secondary"
                  size="sm"
                  className="border-ink/[0.08] bg-surface font-normal text-ink shadow-[0_1px_2px_rgb(var(--shadow-rgb)/0.05)] hover:border-link/30 hover:bg-link/[0.06] hover:text-link"
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </ButtonLink>
              ))}
            </div>
          </ScrollReveal>
        </section>
      </main>

      <Footer />
    </>
  )
}

