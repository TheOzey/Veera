import { motion } from 'motion/react'
import { HeroGrid } from '@/components/HeroGrid'
import { ProjectRow } from '@/components/ProjectRow'
import { Footer, HeroGlow, InlineLink, SectionTitle, rise } from '@/components/Shared'
import { TextReveal } from '@/components/motion/text-reveal'
import { earlier, featured, profile, type Project } from '@/data'

function Section({ muted, strong, items: all }: { muted: string; strong: string; items: Project[] }) {
  const items = all.filter((p) => !p.hidden)
  return (
    <section className="mt-[100px] first-of-type:mt-[108px]">
      <SectionTitle muted={muted} strong={strong} count={items.length} />
      <div className="mt-9 flex flex-col gap-[44px]">
        {items.map((p, i) => (
          <ProjectRow key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  )
}

export function Home() {
  return (
    <>
      <header className="relative overflow-hidden">
        <HeroGlow />
        <HeroGrid />
        <div className="page relative pt-[118px]">
          <h1 className="font-splash text-[46px] leading-[55.2px] text-ink">
            <TextReveal text="Hello!" split="char" stagger={0.07} blur={8} yOffset="40%" />
          </h1>

          <motion.p {...rise(0.45)} className="mt-1.5 text-[14px] leading-6 text-soft">
            <span className="font-bold text-ink">I am, {profile.name}</span>&nbsp; {profile.role}
          </motion.p>
          <motion.p {...rise(0.55)} className="mt-1.5 text-[14px] leading-6 text-body">
            {profile.intro}
          </motion.p>

          <motion.nav {...rise(0.7)} className="mt-[22px] flex items-center justify-between">
            <InlineLink href="/about" edge="start">
              About
            </InlineLink>
          </motion.nav>
        </div>
      </header>

      <main className="page relative">
        <Section muted="Featured" strong="Work" items={featured} />
        <Section muted="Earlier" strong="Work" items={earlier} />
      </main>

      <Footer />
    </>
  )
}
