import type { Entry } from './models';

type Pair = [string, string];
const rows = (title: string, items: Pair[]) => ({ title, items: items.map(([title, text]) => ({ title, text })) });

export const services: Entry[] = [
  {
    slug: 'staffing', label: 'Staffing Solutions', heading: 'Hire specialists',
    intro: 'Recruitment for key and leadership roles, and placement of permanent or contract experts who integrate smoothly into your teams.', media: 'staffing',
    sections: [
      rows('Recruitment', [
        ['Talent matching', 'Profiles aligned with your skills needs, your culture and your ways of working.'],
        ['Key roles and leadership', 'Targeted search for critical positions, from sourcing to onboarding.'],
        ['Flexible placement', 'Permanent or contract experts, with follow-up after they join your teams.'],
      ]),
      rows('Engagement', [
        ['For', 'Teams that need one or several experts quickly, or a key hire.'],
        ['Included', 'A vetted shortlist, flexible placement and follow-up after onboarding.'],
      ]),
    ],
    cases: ['bollore-logistics', 'cepsa', 'gerdau'],
  },
  {
    slug: 'consulting', label: 'Consulting', heading: 'Plan your next move',
    intro: 'Expert advice on your tech projects across our six areas of expertise, to align technology choices with business goals.', media: 'consulting',
    sections: [
      rows('Advisory', [
        ['Strategy and roadmap', 'Fact-based analysis to set priorities, identify opportunities and reduce risk.'],
        ['Architecture and transformation', 'Options assessed against your context, systems and constraints.'],
        ['Impact tracking', 'Clear indicators and regular reporting to measure progress against your goals.'],
      ]),
      rows('Engagement', [
        ['For', 'Leaders preparing or steering a transformation.'],
        ['Included', 'Clear recommendations and a roadmap you can act on.'],
      ]),
    ],
  },
  {
    slug: 'solutions', label: 'Solutions', heading: 'Build a delivery team',
    intro: 'Team-as-a-service, blended teams and end-to-end project delivery, from scoping to go-live.', media: 'delivery',
    sections: [
      rows('Delivery models', [
        ['Team-as-a-service', 'On-demand teams that integrate into your workflows and scale with your project.'],
        ['Blended teams', 'Your experts and ours working as one team, with knowledge shared along the way.'],
        ['End-to-end delivery', 'One framework from scoping to go-live, with milestones kept on track.'],
      ]),
      rows('Engagement', [
        ['For', 'Projects you want to staff or hand over entirely.'],
        ['Included', 'A dedicated team, a structured framework and agreed milestones.'],
      ]),
    ],
    cases: ['econocom'],
  },
];

export const process: Pair[] = [
  ['Understand', 'Your goals, culture and timeline.'],
  ['Source and select', 'The right profiles, assessed on skills and fit.'],
  ['Integrate', 'Onboarding into your teams and ways of working.'],
  ['Follow up', 'Regular check-ins with you and our consultants throughout the mission.'],
];

export const comparison = [
  { slug: 'staffing', fit: 'Adding experts or hiring for key roles', lead: 'You' },
  { slug: 'consulting', fit: 'Defining the right strategy', lead: 'Shared' },
  { slug: 'solutions', fit: 'A project delivered for you', lead: 'Eleveight' },
];

type Capability = Omit<Entry, 'sections' | 'media'> & { focus?: string; strengths: Pair[]; deliver: string[]; profiles: string[] };
function capability({ focus = '', strengths, deliver, profiles, ...entry }: Capability): Entry {
  return {
    ...entry,
    media: entry.slug,
    sections: [
      rows(focus, strengths),
      { title: 'Project scope', items: deliver.map(text => ({ text })) },
      { title: 'Specialists', items: profiles.map(text => ({ text })) },
    ].filter(section => section.items.length),
  };
}

export const capabilities = [
  capability({
    slug: 'change-transformation', label: 'Change & Transformation',
    heading: 'Leading change',
    intro: 'Our specialised consultants and the solutions they build with you help you manage and execute organisational change.',
    focus: 'Change programmes',
    strengths: [
      ['Measurement', 'Clear indicators, regular reporting and continuous monitoring for each initiative.'],
      ['Integrated teams', 'Permanent or contract experts matched to your needs and culture.'],
    ],
    deliver: ['Digital transformation programmes', 'Project management, from planning to delivery', 'Recruitment for key transformation roles'],
    profiles: ['Project managers', 'Change and transformation consultants'],
    services: ['staffing', 'consulting', 'solutions'],
  }),
  capability({
    slug: 'business-applications', label: 'Business Applications',
    heading: 'ERP and CRM',
    intro: 'Talent and delivery teams for business applications, including SAP, Microsoft Dynamics, Salesforce and ServiceNow.',
    focus: 'Platform delivery',
    strengths: [
      ['Platform expertise', 'Consultants who know the platform you run for your ERP and CRM projects.'],
      ['Global and local sourcing', 'SAP team leads and local experts for roll-outs across regions.'],
    ],
    deliver: ['SAP S/4HANA scoping, core model design and roll-outs', 'ERP and CRM deployments', 'SAP service centre support'],
    profiles: ['SAP functional consultants in SD, MM, WM, FICO and APO', 'SAP integration and BI consultants', 'SAP team leads and project managers', 'Microsoft Dynamics, Salesforce and ServiceNow consultants'],
    cases: ['bollore-logistics', 'cepsa', 'gerdau', 'econocom'],
    services: ['staffing', 'consulting', 'solutions'],
    related: ['successful-sap-rollout-team'],
  }),
  capability({
    slug: 'architecture-strategy', label: 'Architecture & Strategy',
    heading: 'Technology decisions',
    intro: 'We bring expert talent and strategic advice to the design and implementation of your architecture.',
    focus: 'Architecture planning',
    strengths: [
      ['Insights you can act on', 'Analysis to identify opportunities and reduce risks before you commit.'],
      ['Experts for critical roles', 'Targeted search for key positions in your architecture team.'],
    ],
    deliver: ['Design and implementation of architectural frameworks', 'Impact tracking and reporting'],
    profiles: ['Architecture and strategy consultants'],
    services: ['staffing', 'consulting'],
  }),
  capability({
    slug: 'data-ai', label: 'Data & AI',
    heading: 'Data in practice',
    intro: 'We bring technology talent and solutions to help you use your data, improve processes and develop AI-powered insights.',
    focus: 'Data teams',
    strengths: [
      ['Decisions backed by data', 'Use indicators to track performance, spot opportunities and identify risks.'],
      ['Experts or a full project team', 'Bring specialists into your team or engage a dedicated team from concept to delivery.'],
    ],
    deliver: ['Data platforms, including project performance platforms', 'Process optimisation using data', 'AI-powered insights'],
    profiles: ['Data and AI consultants'],
    services: ['staffing', 'consulting', 'solutions'],
  }),
  capability({
    slug: 'cloud-technology', label: 'Cloud & Technology',
    heading: 'Cloud infrastructure',
    intro: 'We help optimise infrastructure, streamline cloud operations and support technology that can scale securely.',
    focus: 'Cloud teams',
    strengths: [
      ['On-demand teams', 'Team-as-a-service or blended teams that integrate into your workflows.'],
      ['Flexible expertise', 'Permanent or contract profiles matched to your needs as the project evolves.'],
    ],
    deliver: ['Infrastructure optimisation', 'Cloud operations', 'Scalable and secure infrastructure'],
    profiles: ['Infrastructure and cloud consultants'],
    services: ['staffing', 'consulting', 'solutions'],
  }),
  capability({
    slug: 'cybersecurity-risk', label: 'Cybersecurity & Risk',
    heading: 'Security and risk',
    intro: 'Talk to us about the security and risk priorities of your technology project.',
    strengths: [], deliver: [], profiles: [], services: ['consulting'],
  }),
];

type Industry = Omit<Entry, 'sections' | 'media'> & { priorities: Pair[] };
function industry({ priorities, ...entry }: Industry): Entry {
  return { ...entry, media: entry.slug, sections: [rows('Sector priorities', priorities)] };
}

export const industries = [
  industry({
    slug: 'industrial-energy', label: 'Industrial & Energy', heading: 'Industrial operations',
    intro: 'Specialist teams for industrial and energy projects, from factory operations to the grid.',
    priorities: [
      ['Scaling AI and smart operations', 'Manufacturers and energy companies are moving AI and automation from pilots to operations, from the factory floor to the grid.'],
      ['Skills that keep pace with technology', 'Finding, training and retaining the right people helps teams keep pace with technology plans.'],
    ],
    cases: ['cepsa', 'gerdau'], capabilities: ['business-applications', 'change-transformation', 'data-ai'],
  }),
  industry({
    slug: 'technology-telecoms', label: 'Technology & Telecoms', heading: 'Networks and platforms',
    intro: 'Technology specialists for telecoms, cloud infrastructure and digital products.',
    priorities: [
      ['Making AI work at scale', 'Integrating AI into the products and tools people already use.'],
      ['Infrastructure for AI demand', 'Building the data centres and computing capacity that AI needs, and finding the skills to run them.'],
    ],
    cases: ['econocom'], capabilities: ['data-ai', 'cloud-technology', 'architecture-strategy'],
  }),
  industry({
    slug: 'consumer', label: 'Consumer', heading: 'Retail and consumer goods',
    intro: 'Teams for retail and consumer goods projects, from operations to the customer experience.',
    priorities: [
      ['Focus and speed', 'Companies are moving to more focused portfolios and faster decisions.'],
      ['AI in the customer experience', 'AI is changing how consumers discover and choose products. Brands need to stay visible in these new journeys.'],
    ],
    capabilities: ['business-applications', 'data-ai', 'change-transformation'],
  }),
  industry({
    slug: 'financial-services', label: 'Financial Services', heading: 'Banking and finance',
    intro: 'Technology specialists for banks and financial institutions modernising their core systems and operations.',
    priorities: [
      ['Modernising core systems', 'Legacy core banking platforms present integration risks and slow the use of data and AI.'],
      ['Preparing for AI disruption', 'Assess how AI may change banking operations and where to build the skills to respond.'],
    ],
    capabilities: ['business-applications', 'change-transformation', 'architecture-strategy'],
  }),
  industry({
    slug: 'public-sector', label: 'Public Sector', heading: 'Public services',
    intro: 'Specialists who help public institutions redesign and deliver services.',
    priorities: [
      ['Redesigning how government works', 'Public institutions are adapting operating models as they update how services are delivered.'],
      ['People and AI working together', 'Under tight budgets, teams and governance must evolve so technology can scale responsibly.'],
    ],
    capabilities: ['change-transformation', 'architecture-strategy', 'data-ai'],
  }),
  industry({
    slug: 'private-equity-venture-capital', label: 'Private Equity & Venture Capital', heading: 'Portfolio operations',
    intro: 'Technology specialists for investment funds and their portfolio companies.',
    priorities: [
      ['Value creation through operations', 'Portfolio companies need operational improvements and faster growth in a higher-cost environment.'],
      ['Talent as a differentiator', 'Investing in talent and operational execution from day one helps portfolio companies deliver their plans.'],
    ],
    capabilities: ['architecture-strategy', 'change-transformation', 'data-ai'],
  }),
];
