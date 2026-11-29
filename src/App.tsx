import { motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { ThemeProvider } from 'next-themes'
import { ScrollProgress, ThemeSwitch } from '@/components/Shared'
import { SmoothScroll } from '@/components/motion/smooth-scroll'
import { TooltipProvider } from '@/components/motion/tooltip'
import { EASE_OUT } from '@/lib/ease'
import { About } from '@/pages/About'
import { CaseStudy } from '@/pages/CaseStudy'
import { Home } from '@/pages/Home'
import { assetserv } from '@/case-studies/assetserv'
import { informationClassification } from '@/case-studies/information-classification'
import { passwordVault } from '@/case-studies/password-vault'
import { jumpcloudProtect } from '@/case-studies/jumpcloud-protect'
import type { CaseStudy as Study } from '@/case-studies/types'
import { PasswordGate, isUnlocked } from '@/components/case-study/PasswordGate'
import { RouterProvider, useRouter } from '@/router'

const TITLES: Record<string, string> = {
  '/': 'Veera - UX Portfolio',
  '/about': 'About - Veera',
  '/assetserv': 'AssetSERV Case Study - Veera',
  '/information-classification': 'Information Classification Case Study - Veera',
  '/password-vault': 'Password Vault Case Study - Veera',
  '/jumpcloud-protect': 'Unified MFA Case Study - Veera',
}

const CASE_STUDIES: Record<string, Study> = {
  '/assetserv': assetserv,
  '/information-classification': informationClassification,
  '/password-vault': passwordVault,
  '/jumpcloud-protect': jumpcloudProtect,
}

/** Shows the password gate first for NDA case studies, then the study. */
/**
 * NDA case studies: the password gate first (its card plays the Wave Reveal on
 * a correct password), then the case study once the wave settles.
 */
function CaseStudyRoute({ study }: { study: Study }) {
  const [open, setOpen] = useState(() => isUnlocked(study))
  return open ? <CaseStudy study={study} /> : <PasswordGate study={study} onUnlock={() => setOpen(true)} />
}

function Pages() {
  const { path } = useRouter()
  useEffect(() => {
    document.title = TITLES[path] ?? TITLES['/']
  }, [path])

  return (
    // Enter-only transition: the new page swaps in at once and fades up, so a
    // paused (background) tab can never get stuck waiting on an exit animation.
    <motion.div
      key={path}
      // Opacity only: a filter or transform here would re-anchor position:fixed
      // children (rail, dock) to this wrapper instead of the viewport.
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: EASE_OUT }}
    >
      {path === '/about' ? (
        <About />
      ) : CASE_STUDIES[path] ? (
        <CaseStudyRoute study={CASE_STUDIES[path]} />
      ) : (
        <Home />
      )}
    </motion.div>
  )
}

export default function App() {
  // index.html sets the theme before first paint, so next-themes' own inline
  // script is marked as an inert data block here.
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      scriptProps={{ type: 'application/json' }}
    >
      <SmoothScroll root lerp={0.1}>
        <RouterProvider>
          <TooltipProvider>
            <ScrollProgress />
            <ThemeSwitch />
            <div aria-hidden className="grain" />
            <Pages />
          </TooltipProvider>
        </RouterProvider>
      </SmoothScroll>
    </ThemeProvider>
  )
}
