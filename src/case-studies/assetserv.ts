import { asset } from '@/lib/base'
import type { CaseStudy } from './types'

const img = (id: string) => `https://framerusercontent.com/images/${id}`

/**
 * AssetSERV case study, transcribed from veeras.framer.website/AssetServ.
 * Inline markup in text: **bold**, ==highlight==.
 */
export const assetserv: CaseStudy = {
  slug: 'assetserv',
  title: 'Enhancing assetSERV™ DAM Platform',
  titleLines: ['Enhancing assetSERV™', 'DAM Platform'],
  kicker: 'UX Case Study',
  summary: 'Improve the file management experience of a digital asset management (DAM) platform capabilities.',
  logo: { src: img('Ig4r7MCsnwolCDISmZVe058zbY.png'), alt: 'Cognizant assetSERV', width: 174, height: 28 },
  hero: { src: img('Y0vCx1Azb67Gl7tqFzeHSi40g.png'), alt: 'Two people browsing a wall of digital assets', width: 347, height: 235 },
  brand: { tint: '#e6f0f8', ink: '#2f6a9b' },
  meta: [
    { label: 'Role', value: 'UX Designer' },
    { label: 'Project Duration', value: 'May 2018 - Jan 2020' },
  ],
  readTime: '6 min read',
  impact: [
    { value: '2x', label: 'Increase in efficiency' },
    { value: '3.2 → 4.8', label: 'Platform rating' },
  ],
  images: {
    lifecycle: { src: img('Xl0IlsSBU39Ax6xSFPoxMzfaix8.png'), alt: 'Life cycle of the assets: creation, organise / process / approve, share and distribute', width: 385, height: 196 },
    process: { src: img('CGYG7HOMsDQpg0nfUzFdWjbFB0.png'), alt: 'Design process overview', width: 800, height: 213 },
    goldenCircle: { src: asset('case-studies/assetserv/golden-circle.jpg'), alt: 'Golden Circle: why, how and what of assetSERV', width: 2000, height: 859 },
    reviews: { src: img('6WLLkdjrev23j0S8UwMywbytVs.png'), alt: 'Public user reviews and ratings for assetSERV', width: 800, height: 390 },
    audit: { src: img('5MzT0zBM84W8MXnTF2NrOyyjM.png'), alt: 'Heuristic usability audit of key screens', width: 800, height: 394 },
    competitors: { src: img('B3Yfu581dUqEG7eO0m3WoGNeJH0.png'), alt: 'Competitor analysis matrix', width: 800, height: 318 },
    headerCurrent: { src: img('T6bCg2mScXTzGtVnTbVQD3z41TQ.png'), alt: 'Current header and navigation', width: 800, height: 135 },
    headerIterations: { src: img('GjOi1O0pNPRpjKFDhCDcPUb8LPI.png'), alt: 'Further header iterations', width: 800, height: 140 },
    headerFinal: { src: img('G2dWUAAkkD8IvwEaTAiFmarR33A.gif'), alt: 'Final header and navigation in use', width: 800, height: 336 },
    widgetCurrent: { src: img('kflAtLgoei5J5mRdKZ3lmbo2jj8.png'), alt: 'Current asset preview widget', width: 800, height: 490 },
    widgetIterations: { src: img('uDvFJlWr45cUpYP0H5rHkjRkDqo.png'), alt: 'Asset widget iterations', width: 800, height: 370 },
    widgetFinal: { src: img('QBWOTycbzKphF0zWam7RrbncpQ.png'), alt: 'Final asset widget states', width: 800, height: 437 },
    widgetHover: { src: img('M5g3SFvP4R236mP0aJ1LlHh8Zzg.gif'), alt: 'Asset widget hover interaction', width: 800, height: 800 },
    workspace: { src: img('tDXXbGy5U16lMOyyQQZJTRnM4.png'), alt: 'Redesigned workspace', width: 800, height: 514 },
  },
  sections: [
    {
      id: 'overview',
      title: 'What is assetSERV™?',
      teaser: 'A cloud DAM that manages the whole digital asset life cycle.',
      layout: 'split',
      blocks: [
        {
          type: 'p',
          text: 'assetSERV™ is a cloud-based SaaS platform owned by Cognizant, a pre-configured Digital Asset Management (DAM) tool that can manage the entire digital asset life cycle with it\'s intuitive search, collaborative workflows, and advanced metadata capabilities.',
        },
        { type: 'image', image: 'lifecycle', bare: true },
      ],
    },
    {
      id: 'problem',
      title: 'The Problem',
      teaser: 'Migrating from Media Beacon to Angular without losing users.',
      blocks: [
        {
          type: 'p',
          text: 'The assetSERV™ platform, currently operating on the **Media Beacon framework**, faces limitations in customization, integrations, and feature expansion, prompting the decision by the business team to **migrate to Angular**.',
        },
        {
          type: 'p',
          text: 'This migration presents the opportunity to enrich existing functionalities and workflows through a redesigned interface. However, the challenge lies in seamlessly transitioning the platform to Angular while ensuring an enhanced user experience that addresses the diverse needs of stakeholders.',
        },
        {
          type: 'callout',
          label: 'Thus, the challenge is',
          text: 'How can we effectively migrate assetSERV™ to Angular, enriching it’s features and workflows, while optimizing the user experience to meet the demands of stakeholders?',
        },
      ],
    },
    {
      id: 'process',
      title: 'Process',
      teaser: 'How the work moved from discovery to visual design.',
      blocks: [{ type: 'image', image: 'process' }],
    },
    {
      id: 'understanding',
      eyebrow: 'Get Started',
      title: 'Product Understanding',
      teaser: 'Why, how and what - Simon Sinek’s Golden Circle.',
      blocks: [
        {
          type: 'p',
          text: 'To kick-start the project, I divided the core values of the product. So that, I will have a deep understanding of the product to make design decisions. I used **Simon Sinek’s Golden Circle** model to know ==why the product exists, how it delivers value, and what is built==.',
        },
        { type: 'image', image: 'goldenCircle' },
      ],
    },
    {
      id: 'reviews',
      eyebrow: 'Secondary Research',
      title: 'User Reviews and Ratings',
      teaser: 'What real customers said on public review platforms.',
      blocks: [
        {
          type: 'p',
          text: "During the discovery phase, I've explored various public platforms to collect user feedback and ratings, aiming to grasp the challenges. While the detailed user reviews are generally positive, there are specific reviews that require attention to address certain issues. Below are a few examples from the list.",
        },
        { type: 'image', image: 'reviews' },
        {
          type: 'quotes',
          items: [
            '**The metadata info is a mess** but **data was never cleaned up and refined.** Should have been broken into multiple new entities like model, body style, and series.',
            'I would like to see additional features for **customization of the UI screen.** Perhaps user defined filters, a way to organize assets.',
            "I think the **UI looks a little bit dated,** and the **overall user experience could be improved** a bit, especially around **ease of use.** It feels a bit **'friction'ed'.**",
            '**Customization is needed** in many instances in order to provide the **look/feel and functionality needed** for our users.',
          ],
        },
      ],
    },
    {
      id: 'audit',
      eyebrow: 'Secondary Research',
      title: 'Usability Audit',
      teaser: 'Heuristic review of the key features and their friction.',
      blocks: [
        {
          type: 'p',
          text: 'The purpose of this audit is to evaluate the usability of the UI by identifying problems or issues and determining how easy it is for the user to learn and use the interface.',
        },
        {
          type: 'p',
          text: 'For this project, the heuristics and other usability principles were employed to examine the key features of the assetSERV application.',
        },
        { type: 'image', image: 'audit' },
        {
          type: 'checklist',
          title: 'Conclusion',
          intro: 'Identified several usability issues that could be improved. Recommendations include',
          items: [
            'Providing clearer feedback on system status',
            "Terminology and labels that match the user's mental model",
            'Improving consistency in the user interface',
            'Providing more validation and error messages',
            'Simplifying the navigation and organization',
            'Creating a more minimalist design',
            'Providing better help and guidance when errors occur, etc.',
          ],
          outro: 'Implementing these recommendations will improve the overall usability and user experience of the platform.',
        },
      ],
    },
    {
      id: 'competitors',
      eyebrow: 'Secondary Research',
      title: 'Competitor Analysis',
      teaser: 'Strengths and gaps across the DAM market.',
      blocks: [
        {
          type: 'p',
          text: 'The objective of this analysis is to gather and analyze information about competitors to identify their strengths and weaknesses for a better understanding of the market.',
        },
        { type: 'image', image: 'competitors' },
        {
          type: 'p',
          text: 'By evaluating the strengths and weaknesses of the platform, I pinpointed areas where customers are not satisfied with current offerings and used this information to ==enhance the platform and distinguish it in the market== by incorporating new enhancements.',
        },
      ],
    },
    {
      id: 'users',
      eyebrow: 'Secondary Research',
      title: 'Target User Groups',
      teaser: 'Administrators, approvers, contributors and consumers.',
      blocks: [
        {
          type: 'p',
          text: 'This platform is used by creative professionals, marketing teams and management teams who work with documents, photos, and graphics. There are **four primary user types** on the platform.',
        },
        {
          type: 'personas',
          items: [
            { icon: 'admin', name: 'Administrators', text: 'They have the ability to set permissions for other users and can customize the experience of using the digital asset management system for their organization.' },
            { icon: 'approver', name: 'Approvers', text: 'These users are designated as approvers are responsible for reviewing and approving assets before they are published in the workspace for general access.' },
            { icon: 'contributor', name: 'Contributors', text: 'These users work directly with assets on a daily basis and have the ability to upload content, add metadata, and create folders.' },
            { icon: 'consumer', name: 'Consumers', text: 'Users are granted limited access to DAM, allowing them to download, share, and preview assets but not edit, upload, or modify them.' },
          ],
        },
      ],
    },
    {
      id: 'header',
      eyebrow: 'Interaction Design',
      title: 'Design Iterations',
      teaser: '#1 Header and Navigation - from cluttered to calm.',
      blocks: [
        {
          type: 'p',
          text: 'Analyzing and refining two primary components of the product to develop improved versions that offer users a more intuitive and enhanced experience.',
        },
        { type: 'subhead', index: '#1', text: 'Header and Navigation', badge: 'Current' },
        { type: 'image', image: 'headerCurrent' },
        {
          type: 'proscons',
          pros: ['Everything is upfront at a glance.'],
          cons: [
            'There is no indication of which brand is selected because the sub-brands are hidden under the bento.',
            'There are too many options, causing the header to appear cluttered and busy.',
            'Lack of scalability for future enhancements.',
          ],
        },
        { type: 'subhead', text: 'Further Iterations', badge: 'Explorations' },
        { type: 'image', image: 'headerIterations' },
        { type: 'subhead', text: 'Final Version', badge: 'Shipped', tone: 'success' },
        { type: 'image', image: 'headerFinal' },
        {
          type: 'bullets',
          items: [
            'Horizontal navigation allows for **more space and flexibility.**',
            'It is easy to interact, as users can **easily see all the options** available at a glance.',
            '**Mobile-friendly,** as it requires less scrolling.',
            'A minimalistic design and **ample breathing room** to easily scan the content.',
            'A dropdown menu indicates the option to **select a sub-brand workspace.**',
            'When a search is clicked, the **search history** will be displayed to allow for easier recognition of future searches.',
            'The search feature includes a dropdown menu containing both **advanced and saved searches** to make asset availability more apparent.',
          ],
        },
      ],
    },
    {
      id: 'widget',
      eyebrow: 'Interaction Design',
      title: 'Asset Widget',
      teaser: '#2 The asset preview, where most actions happen.',
      blocks: [
        { type: 'subhead', index: '#2', text: 'Asset Widget' },
        {
          type: 'p',
          text: 'The asset preview is a vital part of the platform, as it allows users to perform numerous actions on a single asset or group of assets by selecting them. In order to create the most useful and efficient design, I ==prioritized and included the most important and frequently used actions and labels==. I then experimented with various patterns to determine the best approach.',
        },
        { type: 'subhead', text: 'Current Asset Preview', badge: 'Current' },
        { type: 'image', image: 'widgetCurrent' },
        { type: 'subhead', text: 'Iterations', badge: 'Explorations' },
        { type: 'image', image: 'widgetIterations' },
        { type: 'subhead', text: 'Final Version', badge: 'Shipped', tone: 'success' },
        { type: 'image', image: 'widgetFinal' },
        {
          type: 'features',
          items: [
            { icon: 'clarity', text: 'The information presented is clear and distinct, and it makes the component visually minimalistic and clean.' },
            { icon: 'hover', text: 'The hover state displays actions to further streamline the appearance of the component.' },
            { icon: 'focus', text: 'Only relevant information is displayed to the user, allowing them to quickly access what they need.' },
            { icon: 'status', text: 'Iconic representations are used to clearly communicate the status of assets.' },
            { icon: 'preview', text: 'Previewed and non-previewed assets are easily distinguishable.' },
          ],
        },
        { type: 'image', image: 'widgetHover', narrow: true },
      ],
    },
    {
      id: 'visual',
      eyebrow: 'Visual Design',
      title: 'Workspace',
      teaser: 'A modern, calmer look across the whole platform.',
      blocks: [
        {
          type: 'p',
          text: "Improved visual design and aesthetics for the platform involve enhancing the platform's overall look and feel to make it more appealing and user-friendly.",
        },
        { type: 'image', image: 'workspace' },
        {
          type: 'p',
          text: 'This can be achieved by incorporating modern design elements, utilizing high-quality imagery, and implementing intuitive navigation and organization of assets. A visually appealing and well-organized DAM platform can ==improve user engagement and adoption==, making it easier for users to find, access, and utilize assets, leading to greater efficiency and productivity.',
        },
      ],
    },
  ],
  unlock: {
    title: 'Curious to explore further?',
    text: 'Unlock the case study to delve into the complete details.',
    label: 'Enter Password',
    href: 'https://drive.google.com/file/d/15ndWEGc4falXZwgSYN7yUitxD3sLI_OO/view?usp=sharing',
  },
}
