import { NDA_PASSWORD_HASH } from './passwords'
import type { CaseStudy } from './types'

const img = (id: string) => `https://framerusercontent.com/images/${id}`

/**
 * Information Classification (IC) case study, transcribed from
 * veeras.framer.website/information-classification (NDA).
 * Inline markup in text: **bold**, ==highlight==.
 */
export const informationClassification: CaseStudy = {
  slug: 'information-classification',
  title: 'Enhancing Information Classification (IC)',
  titleLines: ['Enhancing Information', 'Classification (IC)'],
  kicker: 'UX Redesign',
  summary: 'A portal developed in AGP (Archer Governance Platform).',
  hero: { src: img('de07H3QACx7SRdPwXg7KO9qcUw.png'), alt: 'Redesigned IC portal on a laptop', width: 624, height: 403 },
  heroFrame: true,
  brand: { tint: '#e6ecf6', ink: '#1f4e8c' },
  meta: [
    { label: 'Client', value: 'Mercedes-Benz' },
    { label: 'Tenure', value: 'Mar 2024 - till today' },
    { label: 'Skills', value: 'Design Thinking, Research and Analysis, Concept Design and Testing' },
  ],
  readTime: '9 min read',
  nda: true,
  passwordHash: NDA_PASSWORD_HASH,
  images: {
    whatIsIC: { src: img('2hdoNd1iUkMjI0GEcMRfyEHWQM.png'), alt: 'How the current IC application works', width: 932, height: 350 },
    planning: { src: img('EOj62ILiiFDUqvAsOr5Q779rYyo.png'), alt: 'Audit areas planned for the redesign', width: 555, height: 298 },
    audit1: { src: img('OhgUVIkvOgr8A19KMOc32DnuI.png'), alt: 'Usability audit notes, screen 1', width: 249, height: 140 },
    audit2: { src: img('KZ6nd6MYpiHzqbh4KpgvqwDEkD0.png'), alt: 'Usability audit notes, screen 2', width: 249, height: 140 },
    audit3: { src: img('rFg3Nl5HsThUAbJ3Op6PCsIo.png'), alt: 'Usability audit notes, screen 3', width: 249, height: 140 },
    audit4: { src: img('y5KahmeWniSQgxaEmONAGZHoLs.png'), alt: 'Usability audit notes, screen 4', width: 249, height: 140 },
    research: { src: img('skpjNjt6XE9eGgdQ9P7JfSqxE4.png'), alt: 'User testing and interview sessions', width: 999, height: 179 },
    researchSummary: { src: img('ceOiQWrXn6c2gXd155t9ktu2oc.png'), alt: 'Prioritised issues with actions and recommendations', width: 723, height: 467 },
    workflowCurrent: { src: img('W5ArgiEuqntZBAozcRFkBuLFM.png'), alt: 'Current IC workflow and statuses', width: 999, height: 353 },
    workflowIterations: { src: img('DNSrriyfZQX4h4ZCFF9qVx926Y.png'), alt: 'Workflow iterations', width: 999, height: 490 },
    workflowProposed: { src: img('juUfCJIjlCC29smY6SDFb5Imgo.png'), alt: 'Proposed workflow with Edit and Read-only views', width: 999, height: 438 },
    conceptWidgets: { src: img('BAHUfI6EDc2s2NQjinnzyNb2Jg.png'), alt: 'Archer widget blocks', width: 300, height: 180 },
    conceptLayout: { src: img('uss9RmGvbdnaZOSwTad4d485VbQ.png'), alt: 'Content organised into widget blocks with vertical navigation', width: 440, height: 180 },
    conceptNav: { src: img('xX5EivVEFq43ASOI1qncxui2cjU.png'), alt: 'Layout reworked for Archer’s new left-side menu', width: 450, height: 170 },
    homepage: { src: img('w7K6tisbyDWuTnfgbk32ETJHI.png'), alt: 'Homepage with Draft, All ICs and Deleted tabs', width: 1000, height: 837 },
    createIC: { src: img('sLe1cS5yMFVDO0T8hFXbFuAstH8.png'), alt: 'Create IC page', width: 1000, height: 899 },
    viewIC: { src: img('XoWK8ztA0dFL4ourvLiFvPtu4hI.png'), alt: 'View IC page with collapsible sections', width: 1000, height: 1218 },
    current1: { src: img('ec99XkAc5l8PRNb7L2fkAXwZJI.png'), alt: 'Current classification questionnaire, step 1', width: 1721, height: 634 },
    current2: { src: img('pGghBaZFKuq1sO2PMvY0oqSguUI.png'), alt: 'Current classification questionnaire, step 2', width: 1739, height: 679 },
    current3: { src: img('77TcIjZujwlR21KqaYnGKEiy8.png'), alt: 'Current classification questionnaire, step 3', width: 1739, height: 750 },
    current4: { src: img('3pMzIp9KgVbdGbutarVo7FNq1c.png'), alt: 'Current classification questionnaire, step 4', width: 1738, height: 724 },
    solution: { src: img('ZbIxVJb437Y7bVYKkBzzhfnNX0.png'), alt: 'Protection level selection with deviation validation', width: 2854, height: 1902 },
  },
  sections: [
    {
      id: 'overview',
      eyebrow: 'Overview',
      title: 'Project overview',
      teaser: 'Making data classification simpler and more intuitive.',
      blocks: [
        {
          type: 'p',
          text: 'The project aimed to enhance the user experience of the Information Classification (IC) application by **addressing usability issues**, and introducing **new design patterns** for improved accessibility and user engagement.',
        },
        {
          type: 'callout',
          label: 'Objective',
          text: 'Simplify the process for users to classify data, and increasing task efficiency. Update the design to reflect simple design patterns, providing a more visually engaging and intuitive user experience.',
        },
      ],
    },
    {
      id: 'what-is-ic',
      eyebrow: 'Context',
      title: 'What is Information Classification (IC)?',
      teaser: 'Protecting data by sensitivity, importance and confidentiality.',
      blocks: [
        {
          type: 'p',
          text: 'Information classification (IC) is used to ensure the data is properly ==protected, managed, and used== by its sensitivity, importance, and confidentiality level.',
        },
        {
          type: 'p',
          text: "Let's begin by understanding how the application works to identify the issues with the current IC. This will not only help uncover the problems but also give me a clearer view of the challenges, complexity, functionality, and business requirements.",
        },
        { type: 'image', image: 'whatIsIC' },
      ],
    },
    {
      id: 'planning',
      eyebrow: 'Planning',
      title: 'Planning & Process',
      teaser: 'A data-based audit, then Discover → Define → Develop → Deliver.',
      blocks: [
        {
          type: 'p',
          text: 'Throughout the redesign process, I will have to make countless decisions. To make those decisions, I must have a **data-based understanding** of the current application. Performing a comprehensive audit will give me that understanding that should cover at least these crucial areas.',
        },
        { type: 'image', image: 'planning', narrow: true },
        {
          type: 'p',
          text: 'By employing this multifaceted approach, I ensured that the final design effectively addressed user needs and was aligned with them.',
        },
        {
          type: 'steps',
          items: [
            { title: 'Discover', text: 'Insights of the user needs and problems.' },
            { title: 'Define', text: 'Key findings for the focus areas.' },
            { title: 'Develop', text: 'Exploring potential solutions.' },
            { title: 'Deliver', text: 'Test, Iterate and Implement.' },
          ],
        },
      ],
    },
    {
      id: 'audit',
      eyebrow: 'Discover',
      title: 'Usability Audit',
      teaser: '29 issues found across navigation, forms and feedback.',
      blocks: [
        {
          type: 'p',
          text: 'It is important to point out less-than-perfect areas of a digital product, revealing which parts of a site or app are causing headaches for users and preventing conversions.',
        },
        { type: 'gallery', images: ['audit1', 'audit2', 'audit3', 'audit4'] },
        {
          type: 'stats',
          intro: 'Here’s a detailed summary of the key areas for improvement, based on the audit analysis.',
          total: { label: 'No. of Identified Issues', value: 29 },
          breakdown: [
            { label: 'Nav & Layout', value: 9 },
            { label: 'Form Interaction', value: 7 },
            { label: 'Visual Hierarchy', value: 5 },
            { label: 'Other', value: 4 },
            { label: 'Error Handling', value: 3 },
            { label: 'Support & Guide', value: 1 },
          ],
          findings: [
            { title: 'Poor navigation clarity', text: 'due to non-standard placement of primary actions.' },
            { title: 'Inadequate error feedback', text: 'leading to user confusion.' },
            { title: 'Conflicting progress indicators', text: 'causing misunderstanding in the submission process.' },
          ],
          conclusion:
            'The usability audit revealed several critical issues affecting the user experience, particularly in navigation clarity, error handling, and progress indication. Implementing the recommended changes will significantly enhance usability, reduce user confusion, and improve overall satisfaction with the system.',
        },
      ],
    },
    {
      id: 'research',
      eyebrow: 'Discover',
      title: 'User Research',
      teaser: 'User testing for new users, interviews for frequent ones.',
      blocks: [
        {
          type: 'p',
          text: 'To fully understand how easy it is to use the application, I used two research methods: **User testing** for new users and **User Interviews** for frequent users.',
        },
        { type: 'image', image: 'research' },
        {
          type: 'features',
          items: [
            {
              icon: 'newUser',
              text: '**New user feedback:** I focused on users who had never used the IC application or had only used it once. These participants were asked to complete a task: create a new Information Classification.',
            },
            {
              icon: 'interview',
              text: '**Frequent user insights:** I employed a different approach for frequent users of the IC application, conducting interviews to gather qualitative feedback.',
            },
          ],
        },
        {
          type: 'note',
          icon: 'summary',
          title: 'Summary',
          text: 'Based on the research outlined above, I have identified and prioritized critical issues requiring immediate action. Additionally, I have developed corresponding actions and recommendations to address these challenges.',
        },
        { type: 'image', image: 'researchSummary' },
        {
          type: 'link',
          label: 'Read the research notes',
          text: 'The complete information on setup, planning and documentation.',
          href: 'https://www.notion.so/veeera/IC-User-Interviews-and-Testing-fbe1476538ef4fc7afc801ef32c68b5a?pvs=4',
        },
      ],
    },
    {
      id: 'technical',
      eyebrow: 'Define',
      title: 'Technical Evaluations',
      teaser: 'Archer form, Archer widget, or a standalone React app?',
      blocks: [
        {
          type: 'p',
          text: 'To implement the research findings, I need a solid understanding of how the Archer platform works, including its technical limitations and capabilities. From my initial assessment, Archer is a **low-code platform** with customization options that are somewhat limited in meeting our specific needs.',
        },
        {
          type: 'options',
          chosen: 'A2',
          groups: [
            {
              key: 'A',
              title: 'Archer',
              items: [
                {
                  key: '1',
                  title: 'Form Feature (Current Implementation)',
                  text: 'This option has many limitations when it comes to enhancing the UI. It doesn’t allow changes to the workflow or major UI enhancements, and this approach will not significantly enhance the end-user experience in the long run.',
                },
                {
                  key: '2',
                  title: 'Widget Feature',
                  text: 'This feature allows customization to meet business and user needs. Using the custom code, we can achieve our goals effectively.',
                },
              ],
            },
            {
              key: 'B',
              title: 'Independent Application',
              items: [
                {
                  title: 'Building outside of Archer',
                  text: 'This option involves creating the application independently using React JS, without any restrictions, providing the most flexibility and potential for innovation.',
                },
              ],
            },
          ],
        },
        {
          type: 'note',
          icon: 'decision',
          title: 'Decision',
          text: 'After evaluating these options, we chose **option A2** to build the application. The key reasons for this decision were **lower security costs** and **easier technical maintenance**. We ruled out option A1 due to the current application’s limitations and option B due to the high maintenance demands and security risks.',
        },
      ],
    },
    {
      id: 'workflow',
      eyebrow: 'Define',
      title: 'Workflow Analysis',
      teaser: 'From nine confusing statuses to clear Edit and Read-only views.',
      blocks: [
        {
          type: 'p',
          text: 'The current workflow is complex, with **four similar-looking stages** requiring frequent input validation and limited guidance for navigation. Additionally, the system has **nine confusing and frequently changing statuses**, making it difficult for users to track progress.',
        },
        { type: 'subhead', text: 'Current workflow', badge: 'Current' },
        { type: 'image', image: 'workflowCurrent' },
        { type: 'subhead', text: 'Iterations', badge: 'Explorations' },
        { type: 'image', image: 'workflowIterations' },
        {
          type: 'p',
          text: 'After analyzing the current workflow and iterating on improvements, I propose implementing ==two distinct views such as Edit and Read-only views== to make a difference.',
        },
        { type: 'subhead', text: 'Proposed workflow', badge: 'Proposed', tone: 'success' },
        { type: 'image', image: 'workflowProposed' },
        {
          type: 'note',
          icon: 'improvements',
          title: 'Improvements',
          items: [
            'Simplified and clarified by removing unnecessary statuses. Previously, there were numerous statuses, with some being repetitive or unused.',
            'Simplified workflow eliminates unnecessary complexity, reducing confusion and making it easier for users to follow through the steps without feeling overwhelmed.',
            'Enhanced process for a smoother user experience.',
          ],
        },
      ],
    },
    {
      id: 'concept',
      eyebrow: 'Develop',
      title: 'Concept Design',
      teaser: 'Designing around Archer’s widgets - and its surprise new menu.',
      blocks: [
        {
          type: 'p',
          text: 'Since we’ve chosen to proceed with Archer’s widget feature for developing the application, here (in white blocks) is an example of how the widgets appear. We can utilize these widgets to organize our content and design the application accordingly.',
        },
        { type: 'image', image: 'conceptWidgets', narrow: true },
        {
          type: 'p',
          text: 'I organized the content sections within each block to create a visually balanced layout. Given that Archer’s default top navigation takes up **20% of the screen space** on standard Windows devices, I opted for a **vertical navigation** design and arranged the other blocks around it to optimize space and improve the overall layout.',
        },
        { type: 'image', image: 'conceptLayout', narrow: true },
        {
          type: 'p',
          text: 'While working on the concept, Archer unexpectedly updated their navigation from a top bar to a **collapsible and expandable left-side menu**. This was a positive change, as it allowed us to use more vertical space to display additional information without the need for scrolling. However, it required me to rework all the screens to accommodate the new layout.',
        },
        { type: 'image', image: 'conceptNav', narrow: true },
        {
          type: 'note',
          icon: 'challenge',
          title: 'The real challenges came out during the UI implementation',
          items: [
            'Interactions between widgets were difficult to manage. For example, as shown above, we have navigation in one widget and content in another. Switching pages between widgets became complex and caused new issues.',
            'Everything has to be handled within a single widget, which limits UI design flexibility.',
            'Multiple UI elements cause excessive scrolling if fixed in place.',
            'Widgets automatically adjust to screen resolution, making it impossible to size them based on content height.',
            'Some features work locally but break when implemented in Archer.',
          ],
        },
      ],
    },
    {
      id: 'final-design',
      eyebrow: 'Deliver',
      title: 'Final Design',
      teaser: 'One widget, clear hierarchy: Homepage, Create IC, View IC.',
      blocks: [
        {
          type: 'p',
          text: 'After evaluating the implementation challenges and applying best practices to address them, I decided to design the entire application ==within a single widget== by maintaining a clear visual hierarchy.',
        },
        { type: 'subhead', index: '01', text: 'Homepage' },
        {
          type: 'p',
          text: 'The homepage was divided into three categories, with priority given to the **Draft** tab to remind users to complete and submit their ICs. The Draft tab is only enabled when there are active drafts; otherwise, the default view is the **All ICs** tab, which displays a list of ICs the user has access to. The **Deleted** tab contains ICs that the user has deleted but can still access.',
        },
        { type: 'image', image: 'homepage' },
        { type: 'subhead', index: '02', text: 'Create IC' },
        {
          type: 'p',
          text: 'The Create IC page is the primary focus, designed with an emphasis on easy interaction and efficient use of space. Key elements, such as navigation, are clearly visible to ensure a smooth and intuitive user experience, making it simple for users to complete their tasks without confusion.',
        },
        { type: 'image', image: 'createIC' },
        { type: 'subhead', index: '03', text: 'View IC' },
        {
          type: 'p',
          text: 'A clean, single-page layout has been designed with **expandable and collapsible sections**, allowing users to easily navigate and read the information. Depending upon the user roles they can see and access relevant information and actions.',
        },
        { type: 'image', image: 'viewIC' },
      ],
    },
    {
      id: 'challenge',
      eyebrow: 'Deep dive',
      title: 'The Classification Challenge',
      teaser: 'Helping users choose protection levels, not just accept defaults.',
      blocks: [
        {
          type: 'p',
          text: 'The biggest challenge in this project is how to **classify information accurately** and ensure the classification is correct. The difficulty lies in simplifying the classification process while helping users understand the difference between system-suggested values and their own selections. Let’s first look at how the current system works to find ways to improve it.',
        },
        { type: 'subhead', text: 'Current Workflow', badge: 'Current' },
        {
          type: 'p',
          text: 'To classify information (such as Applications, Storage platforms, or locations), users must answer a series of **Yes/No questions** related to **Confidentiality, Availability, and Integrity (CAI)**. Based on these answers, the system suggests predefined values from the central Mercedes-Benz (MB) system.',
        },
        {
          type: 'bullets',
          items: [
            'If users choose the suggested values, there are no issues.',
            'If users select different values, they must perform a **risk analysis** to justify the changes.',
          ],
        },
        { type: 'gallery', images: ['current1', 'current2', 'current3', 'current4'] },
        { type: 'subhead', text: 'The Core Challenge' },
        {
          type: 'proscons',
          pros: [],
          cons: [
            '**Confusion in Decision-Making:** Users often don’t fully understand the differences between the suggested and selected values. This lack of clarity makes it difficult to justify their choices, leading to confusion and hesitation.',
            '**Default Selections (Suggested):** Many users tend to select the default values without fully considering their choices, which can lead to security risks if the CAI values don’t align with the actual risk of the classified information. Also, the suggested values influence the user to select the system’s suggested values to avoid risks.',
          ],
        },
        {
          type: 'callout',
          label: 'Key Problem',
          items: [
            'How can we make the classification questions easy to understand and ensure users make informed, transparent decisions without automatically defaulting to the system’s suggested values?',
            'How can we visualize the information if the protection level deviates?',
          ],
        },
      ],
    },
    {
      id: 'solution',
      eyebrow: 'Deep dive',
      title: 'Solution',
      teaser: 'Transparent protection levels and clear deviation handling.',
      blocks: [
        {
          type: 'p',
          text: 'We aim to create a **transparent process** where users can select protection levels based on security requirements without being influenced by predefined system values. Our approach ensures that the user makes informed decisions.',
        },
        { type: 'image', image: 'solution' },
        { type: 'subhead', text: 'What if the protection level is deviated?' },
        {
          type: 'p',
          text: 'If the protection level deviates from the default values, the user will see **clear validation messages** on the summary page highlighting what has been altered. Until the user addresses these deviations, they will be unable to submit their IC for approval. To resolve the deviations, the user has two options:',
        },
        {
          type: 'features',
          items: [
            { icon: 'contact', text: '**Contact the Application Owner:** The user can reach out to the Application Owner to adjust the protection levels in the central system.' },
            { icon: 'risk', text: '**Conduct a Risk Analysis:** The user can perform a risk analysis to justify the changes and enter the associated risk ID, which will allow the IC to proceed through the approval process.' },
          ],
        },
        {
          type: 'note',
          icon: 'improvements',
          title: 'Improvements',
          items: [
            'Provided clear, concise guidelines for each protection level (low, medium, high) associated with Confidentiality, Availability, and Integrity. These guidelines will explain each level, ensuring the user fully understands their choices.',
            'A risk indicator (e.g., a colored alert) will inform users of the impact of their new selection, making it clear what actions they might need to take if the change introduces vulnerabilities.',
            'A simplified, intuitive interface will highlight the protection levels with clear distinctions between suggested values and user-selected values, minimizing confusion and enhancing decision-making transparency.',
          ],
        },
      ],
    },
    {
      id: 'next-steps',
      eyebrow: 'What’s next',
      title: 'Next steps & Learnings',
      teaser: 'UAT with target users, and what the research taught me.',
      blocks: [
        {
          type: 'note',
          icon: 'next',
          title: 'Next steps',
          text: 'We have a planned **User Acceptance Testing (UAT)** session in the upcoming weeks to test the newly implemented features and gather feedback from the target users. During this phase, users will interact with the system to ensure it meets their needs and performs as expected. The feedback collected from UAT will help identify any remaining issues, fine-tune the design, and make necessary adjustments before the final rollout. This is a critical step in ensuring the system’s usability and effectiveness. The results and outcomes of the UAT will be updated soon.',
        },
        {
          type: 'note',
          icon: 'learning',
          title: 'Learnings',
          text: 'The whole user journey experience, including the interview and user testing, was a real game-changer for me. It allowed me to deeply understand our users’ real challenges, mental models, and what they truly value in the Information Classification (IC) system. Users interpret information in various ways, making it essential to understand the target audience through thorough user research and testing. By offering intuitive navigation and a streamlined workflow, we can address the needs that matter most to them.',
        },
      ],
    },
  ],
}
