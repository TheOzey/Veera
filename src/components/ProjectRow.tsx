import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, KeyRound, Lock, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { AnimatedBadge } from '@/components/motion/animated-badge'
import { ButtonLink } from '@/components/motion/button/base'
import { Card, CARD_TARGET_CLASS } from '@/components/motion/card'
import { ScrollReveal } from '@/components/motion/scroll-reveal'
import { Tooltip } from '@/components/motion/tooltip'
import { EASE_OUT } from '@/lib/ease'
import { cn } from '@/lib/utils'
import type { Project } from '@/data'
import { useLinkProps } from '@/router'

/** Renders `__bold__` spans inside highlight copy. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(__.+?__)/g).map((part, i) =>
        part.startsWith('__') ? (
          <strong key={i} className="font-bold">
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  )
}


export function ProjectRow({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false)
  const reduce = useReducedMotion()
  const { titleLock, title, description, descriptionStyle = 'body', image, imageBg, tags, highlights, cta } = project
  // The title lock marks password-protected projects (the same ones whose button shows a key).
  const showLock = cta.locked && titleLock !== false
  const internal = useLinkProps(cta.href)
  const ctaProps = cta.href.startsWith('http') ? { href: cta.href, target: '_blank', rel: 'noreferrer' } : internal

  return (
    <ScrollReveal y={20} blur={6} amount={0.25} delay={index * 0.04}>
      <article
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="grid grid-cols-1 gap-4 min-[560px]:grid-cols-[208px_1fr] min-[560px]:gap-[17px]"
      >
        {/* beUI Card as the preview surface (static: no hover effects). */}
        <div className="self-start">
          <Card
            variant="muted"
            className="preview-surface gap-0 overflow-hidden rounded-[14px] border-0 py-0"
            style={{
              background: `linear-gradient(155deg, ${imageBg} 0%, color-mix(in oklab, ${imageBg} 78%, #e9e7e2) 100%)`,
            }}
          >
            <div className="relative aspect-[5/3] w-full overflow-hidden min-[560px]:aspect-auto min-[560px]:h-[124px]">
              <img
                src={image}
                alt=""
                loading="lazy"
                draggable={false}
                className="h-full w-full object-cover mix-blend-multiply select-none"
              />
            </div>
            <a {...ctaProps} tabIndex={-1} aria-label={`${title} – ${cta.label}`} className={CARD_TARGET_CLASS} />
          </Card>
        </div>

        <div className="min-w-0">
          <h3 className="flex items-center gap-2 font-inter text-[20px] leading-[30px] font-semibold tracking-[-0.018em] text-ink">
            <span>{title}</span>
            {showLock && (
              <Tooltip content="Password protected" side="top">
                <motion.span
                  tabIndex={0}
                  aria-label="Password protected"
                  className="inline-flex rounded-full text-[#f5b83d] outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  animate={hovered && !reduce ? { rotate: [0, -14, 10, -6, 0] } : { rotate: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Lock size={15} strokeWidth={2.4} fill="currentColor" fillOpacity={0.25} />
                </motion.span>
              </Tooltip>
            )}
          </h3>

          <p
            className={cn(
              'mt-0.5',
              descriptionStyle === 'lead'
                ? 'font-inter text-[16px] leading-[19.2px] tracking-[-0.006em] text-ink'
                : 'text-[14px] leading-6 text-body',
            )}
          >
            {description}
          </p>

          {/* beUI AnimatedBadge chips */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {tags.map((t) => (
              <AnimatedBadge
                key={t}
                status="neutral"
                size="sm"
                showIcon={false}
                className="border-ink/[0.07] bg-surface/80 font-normal text-soft"
              >
                {t}
              </AnimatedBadge>
            ))}
          </div>

          {highlights && (
            <div className="mt-4 flex gap-2.5">
              <Sparkles size={11} className="mt-1.5 shrink-0 text-[#f5b83d]" fill="currentColor" />
              <ul className="relative pl-3 text-[14px] leading-6 text-body before:absolute before:top-1 before:bottom-1 before:left-0 before:w-px before:bg-gradient-to-b before:from-[#f5b83d]/70 before:to-line">
                {highlights.map((h, i) => (
                  <motion.li
                    key={h}
                    initial={{ opacity: 0, x: -6 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.15 + i * 0.08 }}
                  >
                    <Rich text={h} />
                  </motion.li>
                ))}
              </ul>
            </div>
          )}

          {/* beUI ButtonLink */}
          <div className={highlights ? 'mt-7' : 'mt-[18px]'}>
            <ButtonLink
                {...ctaProps}
                variant="secondary"
                size="sm"
                className="border-ink/[0.08] bg-surface font-normal text-link shadow-[0_1px_2px_rgb(var(--shadow-rgb)/0.05)] hover:border-link/30 hover:bg-link/[0.06]"
              >
                {cta.locked ? <KeyRound className="h-3.5 w-3.5" /> : null}
                {cta.label}
                {!cta.locked ? <ArrowRight className="h-3.5 w-3.5" /> : null}
            </ButtonLink>
          </div>
        </div>
      </article>
    </ScrollReveal>
  )
}
