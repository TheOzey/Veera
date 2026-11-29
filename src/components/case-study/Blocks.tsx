import {
  ArrowRight,
  Blocks,
  HeartHandshake,
  PenTool,
  SlidersHorizontal,
  Smartphone,
  HardDrive,
  Share2,
  TrendingUp,
  UserMinus,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  ClipboardList,
  Flag,
  GraduationCap,
  Lightbulb,
  MessagesSquare,
  Rocket,
  ShieldAlert,
  Target,
  UserPlus,
  UserRoundSearch,
  Check,
  CheckCircle2,
  Eye,
  Focus,
  Layers,
  Maximize2,
  Minus,
  MousePointerClick,
  Plus,
  ShieldCheck,
  Sparkles,
  Upload,
  UserCog,
  type LucideIcon,
} from 'lucide-react'
import { motion } from 'motion/react'
import { AnimatedBadge } from '@/components/motion/animated-badge'
import { NumberTicker } from '@/components/motion/number-ticker'
import { EASE_OUT } from '@/lib/ease'
import { Card } from '@/components/motion/card'
import { ImageViewerThumbnail } from '@/components/motion/morphing-lightbox'
import { ScrollReveal } from '@/components/motion/scroll-reveal'
import { cn } from '@/lib/utils'
import { accent, tint } from '@/lib/brand'
import type { Block, CaseStudy } from '@/case-studies/types'

/** Renders **bold** and ==highlight== inline markup. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*.+?\*\*|==.+?==)/g).map((part, i) => {
        if (part.startsWith('**'))
          return (
            <strong key={i} className="font-semibold text-ink">
              {part.slice(2, -2)}
            </strong>
          )
        if (part.startsWith('=='))
          return (
            <mark
              key={i}
              className="rounded-[2px] px-0.5 text-inherit"
              style={{ background: 'linear-gradient(transparent 58%, rgb(245 184 61 / 0.32) 58%)' }}
            >
              {part.slice(2, -2)}
            </mark>
          )
        return part
      })}
    </>
  )
}

const ICONS: Record<string, LucideIcon> = {
  admin: UserCog,
  approver: ShieldCheck,
  contributor: Upload,
  consumer: Eye,
  clarity: Sparkles,
  hover: MousePointerClick,
  focus: Focus,
  status: BadgeCheck,
  preview: Layers,
  newUser: UserPlus,
  interview: MessagesSquare,
  contact: UserRoundSearch,
  risk: ShieldAlert,
  storage: HardDrive,
  share: Share2,
  offboard: UserMinus,
  user: Smartphone,
  flex: SlidersHorizontal,
  foundation: Blocks,
}

const Reveal = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <ScrollReveal y={16} blur={4} amount={0.15} className={className}>
    {children}
  </ScrollReveal>
)

function Figure({ study, id, bare, narrow }: { study: CaseStudy; id: string; bare?: boolean; narrow?: boolean }) {
  const image = study.images[id]
  return (
    <figure className={cn('my-8', narrow && 'mx-auto w-full max-w-[420px]')}>
      <ImageViewerThumbnail
        imageId={id}
        className={cn(
          'group block w-full cursor-zoom-in',
          bare ? 'rounded-xl bg-transparent' : 'preview-surface rounded-2xl bg-surface p-2 sm:p-3',
        )}
        imageClassName={cn('w-full', bare ? 'rounded-xl' : 'rounded-[10px]')}
      >
        <span className="pointer-events-none absolute right-3 bottom-3 grid size-7 place-items-center rounded-full border border-ink/[0.06] bg-surface/85 text-soft shadow-sm backdrop-blur sm:right-4 sm:bottom-4">
          <Maximize2 className="size-3.5" />
        </span>
      </ImageViewerThumbnail>
      {!bare && (
        <figcaption className="mt-3 text-center text-[12px] leading-5 text-soft">{image.alt}</figcaption>
      )}
    </figure>
  )
}

export function BlockView({ block, study }: { block: Block; study: CaseStudy }) {
  const ink = accent(study.brand)
  switch (block.type) {
    case 'p':
      return (
        <Reveal>
          <p className="mt-5 text-[16px] leading-[1.8] text-body">
            <Rich text={block.text} />
          </p>
        </Reveal>
      )

    case 'image':
      return (
        <Reveal>
          <Figure study={study} id={block.image} bare={block.bare} narrow={block.narrow} />
        </Reveal>
      )

    case 'callout':
      return (
        <Reveal>
          <blockquote
            className="relative mt-8 overflow-hidden rounded-2xl px-6 py-6 sm:px-8"
            style={{ background: `linear-gradient(135deg, ${tint(study.brand)}, var(--surface))` }}
          >
            <p className="text-[12px] font-medium tracking-[0.12em] uppercase" style={{ color: ink }}>
              {block.label}
            </p>
            {block.text && (
              <p className="mt-2 font-inter text-[20px] leading-[1.5] font-medium tracking-[-0.012em] text-ink sm:text-[22px]">
                {block.text}
              </p>
            )}
            {block.items && (
              <ol className="mt-3 space-y-3">
                {block.items.map((q, i) => (
                  <li key={q} className="flex gap-3 font-inter text-[18px] leading-[1.5] font-medium tracking-[-0.01em] text-ink sm:text-[20px]">
                    <span className="mt-1 shrink-0 font-inter text-[13px] font-semibold tabular-nums" style={{ color: ink }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {q}
                  </li>
                ))}
              </ol>
            )}
          </blockquote>
        </Reveal>
      )

    case 'quotes':
      return (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {block.items.map((q, i) => (
            <ScrollReveal key={i} y={14} blur={4} amount={0.3} delay={(i % 2) * 0.06}>
              <Card variant="outlined" size="compact" className="preview-surface h-full gap-3 rounded-2xl border-0 bg-surface">
                <div className="flex items-center justify-between px-4">
                  <span aria-hidden className="font-inter text-[34px] leading-none font-semibold" style={{ color: ink }}>
                    “
                  </span>
                  <span className="font-inter text-[11px] font-medium tracking-[0.08em] text-faint tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="-mt-2 px-4 text-[14px] leading-6 text-body">
                  <Rich text={q} />
                </p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      )

    case 'checklist':
      return (
        <Reveal>
          <Card variant="muted" className="mt-8 gap-4 rounded-2xl border border-ink/[0.04] bg-surface/60">
            <div className="px-6">
              <AnimatedBadge status="success" size="sm" icon={<Check className="h-3 w-3" />}>
                {block.title}
              </AnimatedBadge>
              <p className="mt-3 text-[15px] leading-7 text-body">{block.intro}</p>
            </div>
            <ul className="grid gap-x-6 gap-y-2.5 px-6 sm:grid-cols-2">
              {block.items.map((item) => (
                <li key={item} className="flex gap-2.5 text-[14px] leading-6 text-ink">
                  <CheckCircle2 className="mt-1 size-4 shrink-0" style={{ color: ink }} />
                  {item}
                </li>
              ))}
            </ul>
            <p className="border-t border-ink/[0.05] px-6 pt-4 text-[14px] leading-6 text-soft">{block.outro}</p>
          </Card>
        </Reveal>
      )

    case 'personas':
      return (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {block.items.map((p, i) => {
            const Icon = ICONS[p.icon] ?? UserCog
            return (
              <ScrollReveal key={p.name} y={14} blur={4} amount={0.3} delay={(i % 2) * 0.06}>
                <Card variant="outlined" size="compact" className="preview-surface h-full gap-3 rounded-2xl border-0 bg-surface">
                  <div className="px-4">
                    <span
                      className="grid size-9 place-items-center rounded-xl"
                      style={{ background: tint(study.brand), color: ink }}
                    >
                      <Icon className="size-[18px]" />
                    </span>
                    <h4 className="mt-3 font-inter text-[16px] font-semibold tracking-[-0.01em] text-ink">{p.name}</h4>
                    <p className="mt-1 text-[14px] leading-6 text-body">{p.text}</p>
                  </div>
                </Card>
              </ScrollReveal>
            )
          })}
        </div>
      )

    case 'proscons':
      return (
        <div className={cn('mt-6 grid gap-3', block.pros.length > 0 && block.cons.length > 0 && 'sm:grid-cols-[2fr_3fr]')}>
          {(
            [
              { title: 'Pro’s', items: block.pros, status: 'success', Icon: Plus },
              { title: 'Con’s', items: block.cons, status: 'danger', Icon: Minus },
            ] as const
          )
            .filter((side) => side.items.length > 0)
            .map(({ title, items, status, Icon }) => (
            <Reveal key={title}>
              <Card variant="outlined" size="compact" className="preview-surface h-full rounded-2xl border-0 bg-surface">
                <div className="px-4">
                  <AnimatedBadge status={status} size="sm" icon={<Icon className="h-3 w-3" />}>
                    {title}
                  </AnimatedBadge>
                  <ul className="mt-3 space-y-2">
                    {items.map((item) => (
                      <li key={item} className="text-[14px] leading-6 text-body">
                        <Rich text={item} />
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      )

    case 'subhead':
      return (
        <Reveal>
          <div className="mt-12 flex flex-wrap items-center gap-2.5">
            {block.index && (
              <span
                className="rounded-md px-1.5 py-0.5 font-inter text-[12px] font-semibold tabular-nums"
                style={{ background: tint(study.brand), color: ink }}
              >
                {block.index}
              </span>
            )}
            <h3 className="font-inter text-[19px] leading-7 font-semibold tracking-[-0.014em] text-ink">{block.text}</h3>
            {block.badge && (
              <AnimatedBadge
                status={block.tone === 'success' ? 'success' : 'neutral'}
                size="sm"
                showIcon={block.tone === 'success'}
                className={block.tone === 'success' ? undefined : 'border-ink/[0.07] bg-surface/80 font-normal text-soft'}
              >
                {block.badge}
              </AnimatedBadge>
            )}
          </div>
        </Reveal>
      )

    case 'bullets':
      return (
        <Reveal>
          <ul className="mt-6 space-y-3">
            {block.items.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] leading-7 text-body">
                <span
                  className="mt-1.5 grid size-4 shrink-0 place-items-center rounded-full"
                  style={{ background: tint(study.brand), color: ink }}
                >
                  <Check className="size-2.5" strokeWidth={3} />
                </span>
                <span>
                  <Rich text={item} />
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      )

    case 'features':
      return (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {block.items.map((f, i) => {
            const Icon = ICONS[f.icon] ?? Sparkles
            return (
              <ScrollReveal
                key={f.text}
                y={14}
                blur={4}
                amount={0.3}
                delay={(i % 2) * 0.06}
                className={i === block.items.length - 1 && block.items.length % 2 === 1 ? 'sm:col-span-2' : undefined}
              >
                <Card variant="outlined" size="compact" className="preview-surface h-full rounded-2xl border-0 bg-surface">
                  <div className="flex gap-3 px-4">
                    <span
                      className="grid size-8 shrink-0 place-items-center rounded-lg"
                      style={{ background: tint(study.brand), color: ink }}
                    >
                      <Icon className="size-4" />
                    </span>
                    <p className="text-[14px] leading-6 text-body">
                      <Rich text={f.text} />
                    </p>
                  </div>
                </Card>
              </ScrollReveal>
            )
          })}
        </div>
      )

    case 'steps':
      return <Steps items={block.items} study={study} />

    case 'stats':
      return <Stats block={block} study={study} />

    case 'note':
      return <Note block={block} study={study} />

    case 'options':
      return <Options block={block} study={study} />

    case 'gallery':
      return <Gallery ids={block.images} study={study} />

    case 'compare':
      return <Compare block={block} study={study} />

    case 'metrics':
      return <Metrics block={block} />

    case 'pullquote':
      return (
        <Reveal>
          <figure className="mt-10 mb-2">
            <blockquote className="relative pl-7 font-inter text-[20px] leading-[1.5] font-medium tracking-[-0.014em] text-ink sm:text-[22px]">
              <span aria-hidden className="absolute -top-2 left-0 font-inter text-[44px] leading-none font-semibold" style={{ color: ink }}>
                “
              </span>
              {block.text}
            </blockquote>
            {block.cite && <figcaption className="mt-3 pl-7 text-[13px] text-soft">- {block.cite}</figcaption>}
          </figure>
        </Reveal>
      )

    case 'flow':
      return <Flow block={block} study={study} />

    case 'link':
      return (
        <Reveal>
          <a
            href={block.href}
            target="_blank"
            rel="noreferrer"
            className="group mt-6 flex items-center gap-4 rounded-2xl border border-ink/[0.06] bg-surface px-5 py-4 transition-colors hover:border-ink/[0.12]"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-xl" style={{ background: tint(study.brand), color: ink }}>
              <BookOpen className="size-[18px]" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-inter text-[15px] font-semibold tracking-[-0.01em] text-ink">{block.label}</span>
              <span className="block text-[13px] leading-5 text-soft">{block.text}</span>
            </span>
            <ArrowUpRight className="size-4 shrink-0 text-soft transition-colors group-hover:text-ink" />
          </a>
        </Reveal>
      )
  }
}

/* -------------------------------------------------------------------------- */
/* Richer blocks                                                              */
/* -------------------------------------------------------------------------- */

type Of<T extends Block['type']> = Extract<Block, { type: T }>

/** Phases as a connected track: number, title, one-liner. */
function Steps({ items, study }: { items: Of<'steps'>['items']; study: CaseStudy }) {
  const ink = accent(study.brand)
  return (
    <ol
      className="relative mt-8 grid gap-3 sm:[grid-template-columns:repeat(var(--steps),minmax(0,1fr))]"
      style={{ ['--steps' as string]: items.length }}
    >
      {/* Connecting line behind the step numbers on wide screens. */}
      <span aria-hidden className="absolute top-[22px] right-[12%] left-[12%] hidden h-px bg-line sm:block" />
      {items.map((step, i) => (
        <ScrollReveal key={step.title} y={14} blur={4} amount={0.4} delay={i * 0.07}>
          <li className="relative flex gap-3 sm:flex-col sm:items-center sm:text-center">
            <span
              className="relative grid size-11 shrink-0 place-items-center rounded-full bg-surface font-inter text-[14px] font-semibold tabular-nums ring-1 ring-ink/[0.06] shadow-[0_6px_16px_-8px_rgb(var(--shadow-rgb)/0.25)]"
              style={{ color: ink }}
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <span>
              <span className="block font-inter text-[15px] font-semibold tracking-[-0.01em] text-ink sm:mt-3">{step.title}</span>
              <span className="mt-0.5 block text-[13px] leading-5 text-soft">{step.text}</span>
            </span>
          </li>
        </ScrollReveal>
      ))}
    </ol>
  )
}

/** Audit dashboard: total + per-category bars, major findings, conclusion. */
function Stats({ block, study }: { block: Of<'stats'>; study: CaseStudy }) {
  const ink = accent(study.brand)
  const max = Math.max(...block.breakdown.map((b) => b.value))
  return (
    <Reveal>
      <div
        className="mt-8 rounded-3xl p-3 sm:p-4"
        style={{ background: `linear-gradient(160deg, ${tint(study.brand)}, color-mix(in oklab, ${tint(study.brand)} 40%, var(--surface)))` }}
      >
        <div className="flex items-center gap-2.5 px-2 pt-1 pb-3">
          <ClipboardList className="size-4" style={{ color: ink }} />
          <p className="font-inter text-[14px] font-semibold text-ink">Summary</p>
          <p className="hidden text-[13px] text-soft sm:block">· {block.intro}</p>
        </div>
        <div className="grid gap-3 md:grid-cols-[1.1fr_1fr_1fr]">
          <Card variant="outlined" size="compact" className="preview-surface rounded-2xl border-0 bg-surface">
            <div className="flex items-baseline justify-between px-4">
              <p className="text-[13px] font-medium text-ink">{block.total.label}</p>
              <NumberTicker value={block.total.value} className="font-inter text-[26px] font-semibold" digitClassName="" />
            </div>
            <ul className="space-y-2.5 px-4">
              {block.breakdown.map((b) => (
                <li key={b.label}>
                  <div className="flex justify-between text-[12.5px] text-soft">
                    <span>{b.label}</span>
                    <span className="font-medium text-ink tabular-nums">{b.value}</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink/[0.05]">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: ink }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(b.value / max) * 100}%` }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.9, ease: EASE_OUT }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Card>
          <Card variant="outlined" size="compact" className="preview-surface rounded-2xl border-0 bg-surface">
            <div className="flex items-baseline justify-between px-4">
              <p className="text-[13px] font-medium text-ink">Major Findings</p>
              <span className="font-inter text-[26px] font-semibold tabular-nums" style={{ color: ink }}>
                {block.findings.length}
              </span>
            </div>
            <ul className="space-y-3 px-4">
              {block.findings.map((f) => (
                <li key={f.title} className="text-[13.5px] leading-[1.55] text-body">
                  <span className="font-semibold" style={{ color: ink }}>
                    {f.title}
                  </span>{' '}
                  {f.text}
                </li>
              ))}
            </ul>
          </Card>
          <Card variant="outlined" size="compact" className="preview-surface rounded-2xl border-0 bg-surface">
            <p className="px-4 text-[13px] font-medium text-ink">Conclusion</p>
            <p className="px-4 text-[13.5px] leading-[1.6] text-body">{block.conclusion}</p>
          </Card>
        </div>
      </div>
    </Reveal>
  )
}

const NOTE_ICONS: Record<Of<'note'>['icon'], LucideIcon> = {
  summary: ClipboardList,
  decision: Lightbulb,
  improvements: Sparkles,
  challenge: Target,
  target: Target,
  next: Rocket,
  learning: GraduationCap,
  outcome: TrendingUp,
  role: PenTool,
  why: HeartHandshake,
}

/** Tinted note card replacing the original's emoji-headed panels. */
function Note({ block, study }: { block: Of<'note'>; study: CaseStudy }) {
  const ink = accent(study.brand)
  const Icon = NOTE_ICONS[block.icon] ?? Flag
  const warn = block.icon === 'challenge'
  return (
    <Reveal>
      <Card
        variant="muted"
        className={cn('mt-8 gap-3 rounded-2xl border', warn ? 'border-amber-500/15 bg-amber-50/70' : 'border-ink/[0.04] bg-surface/70')}
      >
        <div className="flex items-center gap-3 px-5 sm:px-6">
          <span
            className="grid size-9 shrink-0 place-items-center rounded-xl"
            style={warn ? { background: 'rgb(245 184 61 / 0.18)', color: 'var(--amber-ink)' } : { background: tint(study.brand), color: ink }}
          >
            <Icon className="size-[18px]" />
          </span>
          <h4 className="font-inter text-[16px] leading-snug font-semibold tracking-[-0.012em] text-ink">{block.title}</h4>
        </div>
        {block.text && (
          <p className="px-5 text-[15px] leading-7 text-body sm:px-6">
            <Rich text={block.text} />
          </p>
        )}
        {block.items && (
          <ul className="space-y-2.5 px-5 sm:px-6">
            {block.items.map((item, i) => (
              <li key={item} className="flex gap-3 text-[14.5px] leading-[1.7] text-body">
                <span
                  className="mt-[3px] grid size-5 shrink-0 place-items-center rounded-full font-inter text-[10.5px] font-semibold tabular-nums"
                  style={warn ? { background: 'rgb(245 184 61 / 0.2)', color: 'var(--amber-ink)' } : { background: tint(study.brand), color: ink }}
                >
                  {block.ordered === false ? <Check className="size-3" strokeWidth={3} /> : i + 1}
                </span>
                <span>
                  <Rich text={item} />
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </Reveal>
  )
}

/** Lettered options; the chosen one is lifted with a "Chosen" badge, others dimmed. */
function Options({ block, study }: { block: Of<'options'>; study: CaseStudy }) {
  const ink = accent(study.brand)
  return (
    <div className="mt-8 space-y-4">
      {block.groups.map((group) => (
        <Reveal key={group.key}>
          <div className="flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-lg font-inter text-[13px] font-bold text-white" style={{ background: study.brand.ink }}>
              {group.key}
            </span>
            <p className="font-inter text-[15px] font-semibold tracking-[-0.01em] text-ink">{group.title}</p>
          </div>
          <div className={cn('mt-3 grid gap-3', group.items.length > 1 && 'sm:grid-cols-2')}>
            {group.items.map((item) => {
              const id = `${group.key}${item.key ?? ''}`
              const chosen = id === block.chosen
              return (
                <Card
                  key={id}
                  variant="outlined"
                  size="compact"
                  selected={chosen}
                  className={cn(
                    'h-full rounded-2xl',
                    chosen ? 'preview-surface border-0 bg-surface' : 'border-ink/[0.06] bg-surface/50',
                  )}
                  style={chosen ? { boxShadow: `0 0 0 1.5px ${ink}, 0 14px 30px -16px rgb(var(--shadow-rgb) / 0.3)` } : undefined}
                >
                  <div className="flex items-start justify-between gap-3 px-4">
                    <p className={cn('font-inter text-[14.5px] font-semibold tracking-[-0.01em]', chosen ? 'text-ink' : 'text-soft')}>
                      <span className="mr-1.5 tabular-nums" style={{ color: chosen ? ink : undefined }}>
                        {id}.
                      </span>
                      {item.title}
                    </p>
                    {chosen && (
                      <AnimatedBadge status="success" size="sm" className="shrink-0">
                        Chosen
                      </AnimatedBadge>
                    )}
                  </div>
                  <p className={cn('px-4 text-[13.5px] leading-[1.6]', chosen ? 'text-body' : 'text-soft')}>{item.text}</p>
                </Card>
              )
            })}
          </div>
        </Reveal>
      ))}
    </div>
  )
}

/** Horizontal, scroll-snapping strip of screenshots; each opens in the image viewer. */
function Gallery({ ids, study }: { ids: string[]; study: CaseStudy }) {
  const wide = ids.every((id) => study.images[id].width >= 800)
  return (
    <Reveal>
      <div className="relative mt-8">
        <div
          data-lenis-prevent-wheel
          className="scrollbar-hide flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2"
        >
          {ids.map((id, i) => {
            const image = study.images[id]
            return (
              <figure key={id} className={cn('shrink-0 snap-start', wide ? 'w-[86%] sm:w-[78%]' : 'w-[62%] sm:w-[calc(25%-9px)]')}>
                <ImageViewerThumbnail
                  imageId={id}
                  className="preview-surface block w-full cursor-zoom-in rounded-2xl bg-surface p-1.5"
                  imageClassName="w-full rounded-[10px]"
                />
                <figcaption className="mt-2 text-[12px] text-soft">
                  <span className="mr-1.5 font-medium tabular-nums text-faint">{String(i + 1).padStart(2, '0')}</span>
                  {image.alt}
                </figcaption>
              </figure>
            )
          })}
        </div>
        {wide && <p className="mt-1 text-center text-[11.5px] text-faint">Scroll sideways or tap to enlarge</p>}
      </div>
    </Reveal>
  )
}

/** Before → after table; the right column is tinted as the chosen direction. */
function Compare({ block, study }: { block: Of<'compare'>; study: CaseStudy }) {
  const ink = accent(study.brand)
  // One tint for the whole Direction column, header included.
  const directionBg = `color-mix(in oklab, ${tint(study.brand)} 55%, var(--surface))`
  return (
    <Reveal>
      <div className="preview-surface mt-8 overflow-hidden rounded-2xl bg-surface">
        <div className="grid grid-cols-[1fr_2rem_1.25fr] items-center border-b border-ink/[0.05] text-[11.5px] font-medium tracking-[0.1em] uppercase">
          <span className="px-5 py-3 text-soft">{block.columns[0]}</span>
          <span aria-hidden />
          <span className="px-5 py-3" style={{ color: ink, background: directionBg }}>
            {block.columns[1]}
          </span>
        </div>
        {block.rows.map(([before, after], i) => (
          <div
            key={before}
            className={cn('grid grid-cols-[1fr_2rem_1.25fr] items-stretch', i > 0 && 'border-t border-ink/[0.05]')}
          >
            <p className="px-5 py-4 text-[14px] leading-6 text-soft line-through decoration-black/15">{before}</p>
            <span className="grid place-items-center text-faint">
              <ArrowRight className="size-4" />
            </span>
            <p className="px-5 py-4 text-[14px] leading-6 font-medium text-ink" style={{ background: directionBg }}>
              {after}
            </p>
          </div>
        ))}
      </div>
    </Reveal>
  )
}

/** Headline numbers in a row of cards; each rolls up with beUI NumberTicker. */
function Metrics({ block }: { block: Of<'metrics'> }) {
  return (
    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {block.items.map((m, i) => (
        <ScrollReveal key={m.label + (m.emphasis ?? '')} y={14} blur={4} amount={0.4} delay={i * 0.06}>
          <Card variant="outlined" size="compact" className="preview-surface h-full items-center gap-2 rounded-2xl border-0 bg-surface text-center">
            <p className="px-3 text-[12.5px] leading-[1.45] text-soft">
              {m.label}
              {m.emphasis && (
                <>
                  <br />
                  <span className="font-semibold text-ink">{m.emphasis}</span>
                </>
              )}
            </p>
            <NumberTicker
              value={m.value}
              decimals={m.decimals}
              suffix={m.suffix}
              className="font-inter text-[30px] font-semibold tracking-[-0.02em]"
              digitClassName=""
            />
          </Card>
        </ScrollReveal>
      ))}
      <span className="sr-only">{block.items.map((m) => `${m.label} ${m.emphasis ?? ''}: ${m.value}${m.suffix ?? ''}`).join('; ')}</span>
    </div>
  )
}

/** Chains of steps per row; the brand row reads as the improved path. */
function Flow({ block, study }: { block: Of<'flow'>; study: CaseStudy }) {
  const ink = accent(study.brand)
  return (
    <Reveal>
      <div className="preview-surface mt-8 space-y-px overflow-hidden rounded-2xl bg-ink/[0.05]">
        {block.rows.map((row) => {
          const brand = row.tone === 'brand'
          return (
            <div
              key={row.label}
              className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center"
              style={{ background: brand ? `color-mix(in oklab, ${tint(study.brand)} 55%, var(--surface))` : 'var(--surface)' }}
            >
              <span
                className="w-16 shrink-0 text-[11.5px] font-medium tracking-[0.1em] uppercase"
                style={{ color: brand ? ink : undefined }}
              >
                <span className={brand ? undefined : 'text-soft'}>{row.label}</span>
              </span>
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-2">
                {row.steps.map((step, i) => (
                  <li key={step} className="flex items-center gap-2">
                    {i > 0 && <ArrowRight className="size-3.5 text-faint" />}
                    <span
                      className={cn(
                        'rounded-full px-3 py-1 text-[13px] font-medium whitespace-nowrap',
                        brand ? 'bg-surface text-ink shadow-[0_1px_2px_rgb(var(--shadow-rgb)/0.08)]' : 'bg-ink/[0.04] text-soft',
                      )}
                      style={brand ? { boxShadow: `inset 0 0 0 1px color-mix(in oklab, ${ink} 25%, transparent)` } : undefined}
                    >
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )
        })}
      </div>
    </Reveal>
  )
}
