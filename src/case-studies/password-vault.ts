import { asset } from '@/lib/base'
import { NDA_PASSWORD_HASH } from './passwords'
import type { CaseStudy } from './types'

const img = (file: string) => asset(`case-studies/password-vault/${file}`)

/**
 * JumpCloud Password Vault case study, transcribed from the Notion page
 * "JumpCloud Password Vault - UX Case Study". Images are saved locally in
 * public/case-studies/password-vault (Notion's image links expire).
 * Inline markup in text: **bold**, ==highlight==.
 */
export const passwordVault: CaseStudy = {
  slug: 'password-vault',
  title: 'JumpCloud Password Vault',
  titleLines: ['From a Fragmented Tool', 'to an Enterprise-Ready', 'Password Vault'],
  kicker: 'UX Case Study · JumpCloud',
  summary:
    'How I helped shape the UX strategy for bringing Password Vault into the JumpCloud ecosystem - while making everyday password manager simpler, more native, and more trustworthy.',
  hero: { src: img('10-experience-final.png'), alt: 'Password Vault across web admin portal, iPad, iPhone and Android', width: 2048, height: 1152 },
  brand: { tint: '#e2f3f1', ink: '#0d6e66' },
  meta: [
    { label: 'Role', value: 'Lead Product Designer' },
    { label: 'Scope', value: 'Product strategy · Enterprise UX · Migration · Web, browser extension & mobile' },
    { label: 'Partners', value: 'Product Management · Engineering' },
  ],
  readTime: '8 min read',
  nda: true,
  passwordHash: NDA_PASSWORD_HASH,
  images: {
    legacyGaps: { src: img('01-legacy-gaps.png'), alt: 'Legacy Password Manager and its gaps: local storage, sharing, scalability, offboarding, policy and sync', width: 2048, height: 1152 },
    pivot: { src: img('02-vaultone-pivot.png'), alt: 'The pivot from building in-house to integrating VaultOne', width: 2048, height: 1152 },
    experienceGap: { src: img('03-experience-gap.png'), alt: 'Password Vault still felt like a separate product after integration', width: 2048, height: 1152 },
    migrationFlow: { src: img('04-migration-flow.png'), alt: 'Admin-initiated migration flow', width: 2048, height: 774 },
    migrationStatus: { src: img('05-migration-status.png'), alt: 'Migration progress and organisation-wide rollout status', width: 2048, height: 1152 },
    consolidation: { src: img('06-consolidation.png'), alt: 'Four separate apps consolidated into two surfaces', width: 2048, height: 779 },
    nativeMobile: { src: img('07-native-mobile.png'), alt: 'Native iOS and Material Android experiences', width: 2048, height: 1152 },
    feedback: { src: img('08-customer-feedback.png'), alt: 'Alignment workshops and customer validation sessions', width: 2048, height: 1152 },
    overview: { src: img('09-experience-overview.png'), alt: 'Admin portal, user portal and browser extension', width: 2048, height: 1888 },
    final: { src: img('10-experience-final.png'), alt: 'Password Vault across web, tablet and mobile', width: 2048, height: 1152 },
  },
  sections: [
    {
      id: 'overview',
      eyebrow: 'Overview',
      title: 'The real problem',
      teaser: 'Trust and simplicity, not just a new UI.',
      blocks: [
        {
          type: 'callout',
          label: 'The hardest part',
          text: 'The hardest part wasn’t redesigning a password manager UI. It was helping turn a fragmented, local-first product into an enterprise experience people could trust - without making everyday tasks feel more complicated.',
        },
      ],
    },
    {
      id: 'challenge',
      eyebrow: 'The challenge',
      title: 'Personal credential storage wasn’t enough for enterprise',
      teaser: 'Local-first storage left admins without control.',
      blocks: [
        {
          type: 'p',
          text: 'The legacy Password Manager worked for personal credential storage, but it left several gaps for enterprise teams:',
        },
        {
          type: 'features',
          items: [
            { icon: 'storage', text: '**Local-first storage:** Credentials stayed on users’ devices and synced peer to peer, rather than being managed centrally by the organization.' },
            { icon: 'admin', text: '**Limited admin visibility and control:** IT teams had fewer ways to oversee and manage access to credentials.' },
            { icon: 'share', text: '**Constrained sharing:** Sharing credentials with the right people was harder than enterprise teams needed it to be.' },
            { icon: 'offboard', text: '**Offboarding risk:** Removing an employee did not reliably revoke access to credentials that remained on their device.' },
          ],
        },
        {
          type: 'p',
          text: 'These weren’t just missing features. The ==underlying architecture limited== what administrators could govern and what employees could do with confidence.',
        },
        { type: 'image', image: 'legacyGaps' },
        {
          type: 'callout',
          label: 'The design challenge',
          text: 'Move toward centralized, organization-managed password access while preserving confidence during migration and reducing friction in everyday use.',
        },
      ],
    },
    {
      id: 'pivot',
      eyebrow: 'Context',
      title: 'A strategic pivot and a UX problem to solve',
      teaser: 'JumpCloud acquired VaultOne mid-design.',
      blocks: [
        { type: 'subhead', index: '01', text: 'The first direction: build from scratch' },
        {
          type: 'p',
          text: 'We initially started designing a centralized, cloud-based Password Manager from the ground up. Research, UX, and UI work were already underway when **JumpCloud acquired VaultOne**, a product with mature enterprise password management capabilities.',
        },
        {
          type: 'p',
          text: 'That changed the conversation. Should we continue building our own product, or leverage VaultOne and bring it into the JumpCloud portfolio?',
        },
        {
          type: 'p',
          text: 'After extensive discussions between the JumpCloud and VaultOne teams, the product team decided to move forward with VaultOne. From a product capability and delivery perspective, this offered a way to build on an existing enterprise-ready foundation. For the design team, it meant setting aside much of the work we had done and starting a new phase of integration.',
        },
        { type: 'image', image: 'pivot' },
        { type: 'subhead', index: '02', text: 'Six months later, the experience gap became clear' },
        {
          type: 'p',
          text: 'We spent the following months adapting VaultOne to JumpCloud, including its branding and experience enhancements, across two phases.',
        },
        {
          type: 'p',
          text: 'The product eventually reached GA. But during an executive demo, a fundamental issue became clear: despite the integration work, ==Password Vault still felt like a separate product==.',
        },
        {
          type: 'p',
          text: 'Users had to leave the JumpCloud experience and navigate to another application to manage their credentials. That conflicted with the broader vision of a unified JumpCloud ecosystem. The product had enterprise capabilities, but the experience still felt disconnected.',
        },
        { type: 'image', image: 'experienceGap' },
      ],
    },
    {
      id: 'reset',
      eyebrow: 'Context',
      title: 'The challenge shifted from integration to experience',
      teaser: 'It couldn’t just look like JumpCloud - it had to feel like it.',
      blocks: [
        {
          type: 'p',
          text: 'Following that feedback, the team had to rethink the experience under tight deadlines. Product, Design, and Engineering needed to bring Password Vault much closer to the JumpCloud ecosystem, without losing the enterprise capabilities that had made VaultOne attractive in the first place.',
        },
        {
          type: 'p',
          text: 'For Design, this meant revisiting the experience strategy, rethinking key workflows, and working through a substantial amount of design work again under considerable time pressure.',
        },
        {
          type: 'callout',
          label: 'The problem we needed to solve',
          text: 'Password Vault couldn’t simply look like JumpCloud. It needed to feel like part of JumpCloud.',
        },
        {
          type: 'p',
          text: 'That became the foundation for the UX decisions that followed. I focused on the experience strategy: make Password Vault feel like part of JumpCloud, not a destination users had to leave the ecosystem to reach. That meant rethinking not only navigation and visual consistency, but also the **underlying workflows**.',
        },
      ],
    },
    {
      id: 'migration',
      eyebrow: 'Decision 01',
      title: 'Make migration feel controlled, not risky',
      teaser: 'Clarity, safety and control for admin-led migration.',
      blocks: [
        {
          type: 'p',
          text: 'Moving from a local-first vault to a cloud-managed product raises a very human concern: ==Will my passwords make it across safely, and will I know what is happening?==',
        },
        { type: 'p', text: 'I worked on the admin-initiated migration experience around three principles:' },
        {
          type: 'steps',
          items: [
            { title: 'Clarity', text: 'Show the steps and communicate progress across the migration process.' },
            { title: 'Safety', text: 'Account for failure states, recovery, and the handling of data during transfer.' },
            { title: 'Control', text: 'Give admins visibility into migration status and organization-wide rollout.' },
          ],
        },
        { type: 'image', image: 'migrationFlow' },
        { type: 'image', image: 'migrationStatus' },
        {
          type: 'p',
          text: 'The design goal was to make a technically complex transition **understandable and observable**, rather than asking administrators to trust a black box. Zero data loss was the goal of the experience - not a claim I’m using here as a measured outcome.',
        },
      ],
    },
    {
      id: 'consolidation',
      eyebrow: 'Decision 02',
      title: 'Consolidate four tools into two coherent surfaces',
      teaser: 'Fewer places to go, one clearer mental model.',
      blocks: [
        { type: 'p', text: 'Before the integration, users could encounter four separate apps across browser and mobile:' },
        {
          type: 'bullets',
          items: [
            '**JumpCloud Go extension:** SSO and SaaS app access',
            '**Password Manager extension:** password autofill',
            '**JumpCloud Protect:** MFA push and TOTP',
            '**Password Manager mobile app:** vault storage',
          ],
        },
        {
          type: 'p',
          text: 'That split made users work out which tool to open for related tasks. The direction was to bring the capabilities together into two surfaces:',
        },
        {
          type: 'compare',
          columns: ['Before', 'Direction'],
          rows: [
            ['Two browser extensions', 'One browser extension for SSO, SaaS access, and password autofill'],
            ['Separate Protect and Password Manager mobile apps', 'One Protect mobile experience for MFA, TOTP, and password vault access'],
          ],
        },
        { type: 'image', image: 'consolidation' },
        {
          type: 'p',
          text: 'This was more than combining features. It was about giving users a clearer mental model: ==fewer places to go==, and a more consistent relationship between identity, authentication, and stored credentials.',
        },
      ],
    },
    {
      id: 'sharing',
      eyebrow: 'Decision 03',
      title: 'Sharing a password shouldn’t require sharing a folder',
      teaser: 'Share the resource, not the structure around it.',
      blocks: [
        { type: 'subhead', text: 'The problem' },
        {
          type: 'p',
          text: 'The existing sharing model worked at the **folder level**. If a teammate needed just one password, secure note, or card, the user first had to find or create a folder and then share it. A simple, specific task became a multi-step workaround - and could expose more structure or content than the user intended to share.',
        },
        { type: 'subhead', text: 'The insight' },
        {
          type: 'p',
          text: 'People think about sharing a resource (passwords, secure notes, 2FAs, identities, ID cards, and payment cards) with someone, not about sharing the folder that happens to contain it. ==The access model should follow the user’s intent.==',
        },
        { type: 'subhead', text: 'The design decision' },
        {
          type: 'p',
          text: 'The team was initially inclined to retain folder-based sharing. I advocated for **individual-resource sharing**, so users could share a single resource directly and choose the appropriate permission - such as view, edit, or delete - instead of reorganizing their vault to make sharing possible.',
        },
        { type: 'subhead', text: 'The solution' },
        {
          type: 'p',
          text: 'Make the resource itself the starting point for sharing: choose the password, note, or card, select who should access it, and set the level of access. The goal was to make sharing more direct while preserving meaningful control over what the recipient could do.',
        },
        {
          type: 'note',
          icon: 'outcome',
          title: 'Outcome and signal',
          text: 'Customer feedback on the simpler resource-sharing experience was very positive. One customer also **cancelled its 1Password licence and moved to Password Vault**. That is a meaningful competitive signal, but I’m not claiming this feature alone caused the switch without evidence that it was the sole reason.',
        },
        {
          type: 'callout',
          label: 'Design principle',
          text: 'Share the resource you intend to share, not the structure around it.',
        },
      ],
    },
    {
      id: 'mobile',
      eyebrow: 'Decision 04',
      title: 'One product. Two native mobile experiences.',
      teaser: 'iOS conventions on iPhone, Material on Android.',
      blocks: [
        { type: 'subhead', text: 'The problem' },
        {
          type: 'p',
          text: 'The same **hybrid UI** approach was being used across iOS and Android. Although it offered visual consistency, shared patterns could feel unfamiliar on each platform and miss the interaction conventions users already understood.',
        },
        { type: 'subhead', text: 'The tension' },
        {
          type: 'p',
          text: 'A single shared implementation can reduce design and engineering effort. Platform-specific experiences require more coordination and investment - but ==consistency is not the same as making every screen behave identically==.',
        },
        { type: 'subhead', text: 'The insight' },
        {
          type: 'p',
          text: 'Users bring expectations from the operating system they use every day. A password manager should feel like part of that environment while still expressing a coherent JumpCloud product identity.',
        },
        { type: 'subhead', text: 'The design decision' },
        {
          type: 'p',
          text: 'I advocated for **platform-specific design**: Apple’s native conventions on iOS and Material Design on Android, rather than forcing the same interaction patterns onto both. I worked with Product and Engineering to align on the trade-off and the additional effort involved.',
        },
        { type: 'subhead', text: 'The solution' },
        {
          type: 'p',
          text: 'Keep the overall product experience coherent, but let platform conventions guide mobile interaction and presentation. The web experience continued to use JumpCloud’s **Circuit Design System**; mobile design respected the patterns users expect on each operating system.',
        },
        { type: 'image', image: 'nativeMobile' },
        {
          type: 'note',
          icon: 'outcome',
          title: 'Outcome',
          text: 'The design direction prioritised familiarity and platform fit over a one-size-fits-all interface. The available case-study material doesn’t establish a quantified usability outcome, so the strongest evidence here is the design rationale and the platform-specific direction itself.',
        },
        {
          type: 'callout',
          label: 'Design principle',
          text: 'Build one coherent product - not identical experiences on every platform.',
        },
      ],
    },
    {
      id: 'feedback',
      eyebrow: 'Validation',
      title: 'How customer and cross-functional feedback shaped the work',
      teaser: 'Workshops with Product & Engineering, sessions with customers.',
      blocks: [
        {
          type: 'p',
          text: 'I facilitated **alignment workshops** with Product and Engineering and conducted **validation sessions** with enterprise customers. The work helped surface workflow friction, clarify technical constraints, and refine details such as granular permissions and contextual autofill behaviour.',
        },
        { type: 'image', image: 'feedback' },
        {
          type: 'p',
          text: 'The most useful feedback wasn’t simply that the interface looked better. It was about ==getting work done with fewer workarounds==: sharing a resource directly, staying within the JumpCloud ecosystem, and using mobile interactions that felt appropriate to the device.',
        },
      ],
    },
    {
      id: 'experience',
      eyebrow: 'The experience',
      title: 'Closer to the JumpCloud ecosystem',
      teaser: 'Admin portal, user portal, browser extension and mobile.',
      blocks: [
        {
          type: 'p',
          text: 'The resulting direction brought the product closer to the JumpCloud ecosystem across admin, browser, and mobile experiences.',
        },
        { type: 'image', image: 'overview' },
        { type: 'image', image: 'final' },
      ],
    },
    {
      id: 'learnings',
      eyebrow: 'Reflection',
      title: 'What I learned',
      teaser: 'Architecture is part of the UX.',
      blocks: [
        {
          type: 'note',
          icon: 'learning',
          title: 'Learnings',
          items: [
            '**Architecture is part of the UX.** Product boundaries, migration paths, and platform decisions determine how simple the interface can feel.',
            '**Security and usability need to reinforce each other.** Admin control matters, but so does making safe actions understandable and straightforward for end users.',
            '**Good defaults remove unnecessary work.** Resource-level sharing and optional folders let users act first and organize only when needed.',
            '**Consistency doesn’t mean identical UI.** A coherent product can respect the native conventions of different platforms.',
          ],
        },
        {
          type: 'p',
          text: 'My role was to help translate a complex product integration into a clearer, more native, and more usable experience - balancing enterprise requirements with the everyday moments that determine whether people trust a password manager.',
        },
      ],
    },
  ],
}
