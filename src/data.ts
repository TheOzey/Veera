import resumeUrl from '@/assets/Resume-Veera-UX-Designer.pdf?url'
const img = (id: string) => `https://framerusercontent.com/images/${id}`

export type Project = {
  title: string
  description: string
  descriptionStyle?: 'lead' | 'body'
  image: string
  imageBg: string
  tags: string[]
  nda?: boolean
  titleLock?: boolean
  highlights?: string[]
  cta: { label: string; href: string; locked?: boolean }
  /** Keep the project's data but leave it off the home page. */
  hidden?: boolean
}

export const profile = {
  name: 'Veera',
  role: 'Product Designer - Enterprise AI · Security · Identity',
  intro:
    'I design complex enterprise products across AI, security and identity - making them simpler for the people who use them.',
  about: 'https://veeras.framer.website/about',
  linkedin: 'https://www.linkedin.com/in/veeera/',
  medium: 'https://medium.com/@i.viru',
  icons: {
    linkedin: img('UK6ujUEScXYowwvakKOCMwgawQM.png?width=96&height=96'),
    medium: img('I8jOQNC6PuuN0qRZwXtZXZkxmI.png?width=96&height=96'),
  },
}

export const featured: Project[] = [
  {
    title: 'Password Vault',
    description: 'Rebuilding JumpCloud PwM as a unified, platform-native cloud experience.',
    image: img('3n9jXDicBSqLahmOKmCI4H3IrJg.png?scale-down-to=512'),
    imageBg: '#ffffff',
    tags: ['Password Manager', 'Enterprise SaaS'],
    cta: {
      label: 'View Project',
      href: '/password-vault',
      locked: true,
    },
  },
  {
    title: 'Unified MFA',
    description: 'Bringing Push and TOTP together into one simpler experience.',
    image: img('qqMPrapAlAGsI6UgOJxGG4FB1g.png?width=500&height=300'),
    imageBg: '#e3f4ef',
    tags: ['Multi-factor Authentication'],
    cta: { label: 'View Project', href: '/jumpcloud-protect' },
  },
]

export const earlier: Project[] = [
  {
    title: 'Mercedes-Benz IC',
    description: 'Enhancing Information Classification (IC).',
    image: img('HrG5HtGfmHwCRSpUVvO3YAwIjlw.png?width=500&height=300'),
    imageBg: '#f4f4f6',
    tags: ['UX Research & Design', 'AGP'],
    nda: true,
    cta: { label: 'View Project', href: '/information-classification', locked: true },
  },
  {
    title: 'AssetSERV',
    description: "Rethinking UX of Cognizant's AssetSERV.",
    image: img('N4unjJYjG8v6pGrp2TJx00vdTw.png?scale-down-to=512'),
    imageBg: '#f6f6f8',
    tags: ['B2B SaaS', 'UX Redesign'],
    nda: true,
    titleLock: false,
    cta: { label: 'View Project', href: '/assetserv' },
  },
  {
    title: 'Expert Review',
    description: 'Evaluating the usability of Information Security Risk Management (ISRM) in AGP.',
    image: img('Uw4bVo7pswpz8a19kCMJjdqsmzA.png'),
    imageBg: '#f4f6fb',
    tags: ['Heuristic Analysis', 'AGP'],
    nda: true,
    cta: {
      label: 'View Project',
      href: 'https://drive.google.com/file/d/1hUpr_KJ8cLZW9-RkTRg5feHThf5I_4BK/view?usp=sharing',
      locked: true,
    },
  },
  {
    title: 'Mercedes-Benz AOD',
    description: 'Redesigning the experience for the Application Owner Dashboard (AOD).',
    image: img('B71oUmx6yMYfQ8YA4UgeKOUd10.png?width=419&height=300'),
    imageBg: '#f2f3f5',
    tags: ['UX Audit & Redesign'],
    nda: true,
    highlights: [
      'Enhanced visual hierarchy and status Indicators.',
      'Improved usability with streamlined Interaction patterns.',
    ],
    cta: {
      label: 'View Project',
      href: 'https://drive.google.com/file/d/1Zq0IzoKXCcL5OsflmCTkbY2PQIEmLHBn/view?usp=sharing',
      locked: true,
    },
    // Hidden from the home page for now; delete this line to show it again.
    hidden: true,
  },
]

export const about = {
  avatar: img('fVTCZQYMHgbIfPOUR6c11Mbmc.jpg?width=650&height=650'),
  quote: 'Design with Purpose, Empathy, and Clarity.',
  heading: { name: 'Veera', title: 'Senior Product Designer' },
  tagline: ['Designing complex products', 'Simplifying complexity', 'Creating meaningful impact'],
  intro: [
    "I'm a Senior Product Designer with **15+ years** of experience turning complex problems into intuitive digital experiences across AI, cybersecurity, identity, and enterprise SaaS.",
    'I enjoy working at the intersection of **product strategy, design, and technology** - from identifying problems and shaping ideas to building and shipping products.',
  ],
  approach: [
    { icon: 'discover', title: 'Discover', text: 'Understand users, identify problems, challenge assumptions, and explore opportunities.' },
    { icon: 'think', title: 'Think', text: 'Define product direction and simplify complex problems and workflows.' },
    { icon: 'design', title: 'Design', text: 'Create intuitive experiences and validate concepts.' },
    { icon: 'build', title: 'Build & Validate', text: 'Prototype with AI and code, collaborate with engineers and customers, and refine through feedback.' },
  ] as { icon: 'discover' | 'think' | 'design' | 'build'; title: string; text: string }[],
  stats: [
    { value: 15, suffix: '+', label: 'Years in UX/Product Design' },
    { value: 10, suffix: '+', title: '0→1 Initiatives', label: 'AI · Cybersecurity · Identity' },
  ] as { value: number; suffix: string; title?: string; label: string }[],
  // Imported so the build fingerprints the URL: a new resume gets a new address,
  // so browsers can never show a cached old copy. Opens in a new tab.
  resume: resumeUrl,
  experience: [
    {
      period: 'Jan 2025 - Present',
      duration: '[1Y+]',
      current: true,
      role: 'Senior Product Designer',
      companies: ['JumpCloud India Pvt. Ltd'],
      summary: 'Leading design across enterprise cybersecurity, identity, SaaS management, and AI experiences.',
    },
    {
      period: 'Jan 2022 - Jan 2025',
      duration: '[3Y+]',
      role: 'Lead → Manager, UX Design',
      companies: ['Kyndryl Solution Pvt. Ltd'],
      summary: "Part of Kyndryl's GCC, leading and managing the UX team at Mercedes-Benz, driving design initiatives and collaborating with multidisciplinary teams to deliver impactful digital experiences.",
    },
    {
      period: 'July 2011 - Dec 2021',
      duration: '[10Y+]',
      role: 'Design Intern → Senior UX Designer',
      companies: ['Angaros', 'Cognizant', 'Brane'],
      summary: 'Built a strong foundation in interface and interaction design, enterprise applications, and teamwork.',
    },
  ] as { period: string; duration: string; current?: boolean; role: string; companies: string[]; summary?: string }[],
  contact: {
    blurb: "I'm always open to interesting product problems and good conversations.",
    book: 'https://topmate.io/veeera',
    email: 'mailto:viru.me@outlook.com',
  },
}
