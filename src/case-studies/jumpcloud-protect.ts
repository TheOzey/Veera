import { asset } from '@/lib/base'
import type { CaseStudy } from './types'

const img = (file: string) => asset(`case-studies/jumpcloud-protect/${file}`)

/**
 * Unified MFA (JumpCloud Protect) case study, transcribed from
 * veeras.framer.website/jumpcloud-protect. Images saved locally in
 * public/case-studies/jumpcloud-protect. Inline markup: **bold**, ==highlight==.
 */
export const jumpcloudProtect: CaseStudy = {
  slug: 'jumpcloud-protect',
  title: 'Unifying MFA with JumpCloud Protect',
  titleLines: ['Unifying MFA with', 'JumpCloud Protect'],
  kicker: 'UX Case Study · JumpCloud',
  summary: 'Bringing Push and TOTP together into one simpler experience for admins and users.',
  hero: { src: img('hero-phones.jpg'), alt: 'JumpCloud Protect accounts list and account details on two phones', width: 1024, height: 479 },
  heroFrame: true,
  brand: { tint: '#e1f3ee', ink: '#0f766b' },
  meta: [
    { label: 'Role', value: 'Lead Product Designer' },
    { label: 'Teams', value: 'Product, Engineering and Customers' },
    { label: 'Timeline', value: '2 Months' },
    { label: 'Status', value: 'GA · Mar 2025' },
  ],
  readTime: '4 min read',
  images: {
    coreProblem: { src: img('core-problem.png'), alt: 'Before: two MFA options for admins to enable, and separate enrollment for Push and TOTP', width: 1024, height: 523 },
    unified: { src: img('unified-enrollment.png'), alt: 'After: one-step enablement for admins and one-step enrollment for users', width: 1024, height: 479 },
  },
  sections: [
    {
      id: 'overview',
      eyebrow: 'Overview',
      title: 'MFA shouldn’t feel complicated',
      teaser: 'Push and TOTP felt like two products.',
      blocks: [
        {
          type: 'p',
          text: 'Multi-factor authentication is essential for security, but setting it up shouldn’t feel complicated.',
        },
        {
          type: 'p',
          text: 'At JumpCloud, **Push** and **TOTP** were supported as separate MFA methods. Admins had to configure them independently, and users had to go through separate enrollment flows. ==What should have felt like one security experience instead felt like two.==',
        },
        {
          type: 'p',
          text: '**Our goal was simple:** bring Push and TOTP together into one clear, unified experience for both admins and end users.',
        },
        {
          type: 'note',
          icon: 'role',
          title: 'My role',
          text: 'Led the experience from **problem framing and customer discovery** through interaction design, prototyping and delivery.',
        },
      ],
    },
    {
      id: 'challenge',
      eyebrow: 'The challenge',
      title: 'Low adoption from dual enrollment',
      teaser: 'Customers saw Protect as Push-only.',
      blocks: [
        {
          type: 'callout',
          label: 'The challenge',
          text: 'Low adoption due to complex dual enrollment and fractured user perception.',
        },
        {
          type: 'p',
          text: 'Customers predominantly viewed JumpCloud Protect as a **Push-only solution**, often opting for separate, third-party apps for their critical TOTP needs.',
        },
        {
          type: 'note',
          icon: 'target',
          title: 'Goal',
          text: 'Create one simple MFA experience where admins can **enable Push and TOTP together** and users can **enroll once for both methods**.',
        },
        {
          type: 'note',
          icon: 'why',
          title: 'Why this mattered',
          text: 'A simpler MFA setup wasn’t just a UX improvement. It could remove friction from JumpCloud Protect adoption, give customers more flexibility in how they authenticate, and create a more consistent security experience across their organizations.',
        },
      ],
    },
    {
      id: 'discovery',
      eyebrow: 'Discovery',
      title: 'What we saw',
      teaser: 'More logins via TOTP than via Push.',
      blocks: [
        {
          type: 'metrics',
          items: [
            { label: 'Organizations using', emphasis: 'TOTP', value: 5, suffix: 'k' },
            { label: 'Organizations using', emphasis: 'JumpCloud Protect', value: 1.5, decimals: 1, suffix: 'k' },
            { label: 'Total logins authenticated via', emphasis: 'Mobile Push', value: 499, suffix: 'k' },
            { label: 'Total logins authenticated via', emphasis: 'TOTP', value: 642, suffix: 'k' },
          ],
        },
        {
          type: 'pullquote',
          text: 'Before redesigning the experience, we wanted to understand how customers were actually using Push and TOTP - and where the current setup was getting in their way.',
        },
      ],
    },
    {
      id: 'heard',
      eyebrow: 'Discovery',
      title: 'What we heard',
      teaser: 'Customers expected one MFA experience.',
      blocks: [
        {
          type: 'p',
          text: 'Our conversations consistently pointed to the same problem: ==customers didn’t think of Push and TOTP as two separate products==. They expected them to work together as part of one MFA experience.',
        },
        {
          type: 'note',
          icon: 'summary',
          title: 'Key Findings',
          items: [
            'Customers wanted the flexibility to use **both Push and TOTP**.',
            'Enrolling each method separately made setup feel **unnecessarily repetitive**.',
            'Managing two independent MFA configurations created **extra work for admins**.',
          ],
        },
        {
          type: 'pullquote',
          text: 'We need one seamless MFA experience for Push and TOTP, right from day one.',
          cite: 'Customer',
        },
        { type: 'subhead', text: 'What we needed to support' },
        {
          type: 'p',
          text: 'Customers were using Push and TOTP in different combinations - JumpCloud Protect, third-party authenticators, or both. The new experience needed to **simplify the default journey** without taking that flexibility away.',
        },
      ],
    },
    {
      id: 'core-problem',
      eyebrow: 'Define',
      title: 'The core problem',
      teaser: 'Set up twice, enroll twice.',
      blocks: [
        {
          type: 'p',
          text: 'The issue wasn’t the authentication methods themselves. ==It was how we presented them.==',
        },
        {
          type: 'features',
          items: [
            { icon: 'admin', text: '**Admins had to set up MFA twice:** Push and TOTP appeared as separate configurations, even when customers wanted to offer both.' },
            { icon: 'user', text: '**Users had to enroll twice:** Even when both methods were required, users went through separate enrollment flows.' },
          ],
        },
        { type: 'subhead', text: 'Before', badge: 'Current' },
        { type: 'image', image: 'coreProblem' },
        {
          type: 'pullquote',
          text: 'The product treated Push and TOTP as separate features. Our customers thought of them as one MFA experience.',
        },
      ],
    },
    {
      id: 'solution',
      eyebrow: 'Solution',
      title: 'One MFA experience',
      teaser: 'Enroll once, get both.',
      blocks: [
        {
          type: 'p',
          text: 'Instead of asking admins and users to manage Push and TOTP independently, we designed one experience that **brings both methods together** while preserving the flexibility customers already relied on.',
        },
        { type: 'subhead', text: 'Seamless Onboarding: Enroll Once, Get Both.', badge: 'Shipped', tone: 'success' },
        {
          type: 'features',
          items: [
            { icon: 'admin', text: '**For Admins: One policy instead of two.** Admins can enable JumpCloud Protect once and configure Push and TOTP together, removing duplicate setup while keeping control over the authentication methods available to users.' },
            { icon: 'user', text: '**For Users: One enrollment instead of two.** Users go through a single JumpCloud Protect enrollment flow. Once enrolled, the app is ready for both Push notifications and TOTP codes - without asking the user to repeat setup.' },
          ],
        },
        { type: 'image', image: 'unified' },
        {
          type: 'flow',
          rows: [
            { label: 'Before', steps: ['2 policies', '2 configurations', '2 enrollments'], tone: 'muted' },
            { label: 'After', steps: ['1 MFA experience', '1 setup', 'Push + TOTP'], tone: 'brand' },
          ],
        },
      ],
    },
    {
      id: 'what-changed',
      eyebrow: 'Outcome',
      title: 'What changed',
      teaser: 'Simpler for admins, easier for users.',
      blocks: [
        {
          type: 'p',
          text: 'We brought Push and TOTP together into one MFA experience, making setup easier for admins and enrollment simpler for users.',
        },
        {
          type: 'features',
          items: [
            { icon: 'admin', text: '**Simpler for admins:** Manage Push and TOTP together instead of configuring them separately.' },
            { icon: 'user', text: '**Easier for users:** Enroll once in JumpCloud Protect for both Push and TOTP.' },
            { icon: 'flex', text: '**More flexibility:** Customers can still choose the authentication methods that work for their organization.' },
            { icon: 'foundation', text: '**A stronger foundation:** A unified MFA model makes it easier to evolve the experience over time.' },
          ],
        },
        {
          type: 'callout',
          label: 'Simplification ≠ removing functionality',
          text: 'Sometimes the best way to simplify security isn’t to remove capability - it’s to bring related experiences together.',
        },
      ],
    },
  ],
}
