import { motion } from 'motion/react'
import { Eye, EyeOff, Lock, LockOpen, Undo2 } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { HeroGrid } from '@/components/HeroGrid'
import { HeroGlow } from '@/components/Shared'
import { Button, ButtonLink } from '@/components/motion/button/base'
import { Input } from '@/components/motion/input'
import { WaveReveal } from '@/components/motion/wave-reveal'
import { EASE_OUT } from '@/lib/ease'
import { useLinkProps } from '@/router'
import { accent, tint } from '@/lib/brand'
import type { CaseStudy } from '@/case-studies/types'

/*
 * Cosmetic password screen for NDA case studies. It only compares a SHA-256
 * hash in the browser, so the content still ships in the page bundle: it keeps
 * casual visitors out, not a determined one. Use host-level protection for that.
 */

const storageKey = (slug: string) => `case-unlocked:${slug}`

/** How long an unlock is remembered on this device. */
const REMEMBER_MS = 7 * 24 * 60 * 60 * 1000 // 1 week

/** Stored per case study: which password unlocked it and when that unlock lapses. */
type Unlock = { hash: string; expires: number }

async function sha256(text: string) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

export function isUnlocked(study: CaseStudy) {
  if (!study.passwordHash) return true
  try {
    const raw = localStorage.getItem(storageKey(study.slug))
    if (!raw) return false
    const saved = JSON.parse(raw) as Partial<Unlock>
    // A changed password (different hash) or a lapsed week both ask again.
    const valid = saved.hash === study.passwordHash && typeof saved.expires === 'number' && saved.expires > Date.now()
    if (!valid) localStorage.removeItem(storageKey(study.slug))
    return valid
  } catch {
    return false
  }
}

function rememberUnlock(study: CaseStudy) {
  try {
    const unlock: Unlock = { hash: study.passwordHash!, expires: Date.now() + REMEMBER_MS }
    localStorage.setItem(storageKey(study.slug), JSON.stringify(unlock))
  } catch {
    /* storage blocked (e.g. private mode): unlock for this view only */
  }
}

export function PasswordGate({ study, onUnlock }: { study: CaseStudy; onUnlock: () => void }) {
  const home = useLinkProps('/')
  const submitRef = useRef<HTMLButtonElement>(null)
  const [value, setValue] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState<string | false>(false)
  const [success, setSuccess] = useState(false)
  const [busy, setBusy] = useState(false)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!value || busy) return
    setBusy(true)
    const ok = (await sha256(value)) === study.passwordHash
    setBusy(false)
    if (!ok) {
      // Clear then set so a repeat wrong attempt shakes again.
      setError(false)
      requestAnimationFrame(() => setError('That password didn’t work. Try again.'))
      return
    }
    setError(false)
    rememberUnlock(study)
    // Flipping `success` plays the wave inside the card; the case study opens when it settles.
    setSuccess(true)
  }

  return (
    <div className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4">
      <HeroGlow />
      <HeroGrid />
      {/* Outer card: entrance + shadow. The wave lives inside it, clipped to its corners. */}
      <motion.div
        initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
        className="preview-surface relative w-full max-w-[400px] rounded-3xl bg-surface/85 backdrop-blur-xl"
      >
        <WaveReveal
          type="vertical"
          revealed={success}
          sourceRef={submitRef}
          duration={1.1}
          onRevealComplete={(revealed) => revealed && onUnlock()}
          className="rounded-3xl"
          revealedContent={<UnlockedFace study={study} />}
        >
          <form onSubmit={submit} className="px-6 py-8 text-center sm:px-8">
            <span
              className="mx-auto grid size-12 place-items-center rounded-2xl"
              style={{ background: tint(study.brand), color: accent(study.brand) }}
            >
              <Lock className="size-5" />
            </span>
            <p className="mt-5 text-[11px] font-medium tracking-[0.14em] uppercase" style={{ color: accent(study.brand) }}>
              {study.kicker} · NDA
            </p>
            <h1 className="mt-2 font-inter text-[22px] leading-snug font-semibold tracking-[-0.02em] text-ink">{study.title}</h1>
            <p className="mt-2 text-[14px] leading-6 text-soft">This case study is password protected. Enter the password to continue.</p>

            <div className="mt-6 text-left">
              <Input
                label="Password"
                type={show ? 'text' : 'password'}
                autoComplete="current-password"
                autoFocus
                value={value}
                onChange={(v) => {
                  setValue(v)
                  if (error) setError(false)
                }}
                error={error}
                reserveErrorLine
                success={success}
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShow((s) => !s)}
                    aria-label={show ? 'Hide password' : 'Show password'}
                    className="grid place-items-center text-soft hover:text-ink"
                  >
                    {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                }
              />
            </div>

            <Button ref={submitRef} type="submit" size="md" disabled={!value || busy || success} className="mt-2 w-full font-normal">
              <Lock className="h-3.5 w-3.5" />
              View Case Study
            </Button>
            <ButtonLink {...home} variant="ghost" size="sm" className="mt-3 font-normal">
              <Undo2 className="h-3.5 w-3.5" />
              Return to Home
            </ButtonLink>
          </form>
        </WaveReveal>
      </motion.div>
    </div>
  )
}

/** The face the wave carries in: unlocked state, held briefly before the case study opens. */
function UnlockedFace({ study }: { study: CaseStudy }) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 py-8 text-center sm:px-8" role="status">
      <span className="grid size-14 place-items-center rounded-2xl" style={{ background: tint(study.brand), color: accent(study.brand) }}>
        <LockOpen className="size-6" />
      </span>
      <p className="mt-5 text-[11px] font-medium tracking-[0.14em] uppercase" style={{ color: accent(study.brand) }}>
        Unlocked
      </p>
      <p className="mt-2 font-inter text-[22px] leading-snug font-semibold tracking-[-0.02em] text-ink">{study.title}</p>
      <p className="mt-2 text-[14px] leading-6 text-soft">Opening the case study…</p>
    </div>
  )
}
