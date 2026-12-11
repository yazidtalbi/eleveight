import type { Article, CaseStudy, Metric } from './models';

const metric = (value: string, label: string): Metric => ({ value, label, status: 'draft' });

// Temporary fictional bylines for case study layout review.
const caseStudyWriters = {
  bollore: [
    { name: 'Alex Morgan', role: 'Global Talent Partner' },
    { name: 'Sam Taylor', role: 'SAP Programme Lead' },
  ],
  cepsa: [
    { name: 'Jamie Parker', role: 'Energy Sector Lead' },
    { name: 'Robin Ellis', role: 'SAP Delivery Director' },
  ],
  gerdau: [
    { name: 'Casey Jordan', role: 'International Search Lead' },
    { name: 'Taylor Reed', role: 'Enterprise Applications Lead' },
  ],
  econocom: [
    { name: 'Riley Bennett', role: 'Technology Transformation Lead' },
    { name: 'Morgan Blake', role: 'Finance Systems Director' },
  ],
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'bollore-logistics', client: 'Bolloré Logistics', title: 'A global SAP roll-out team for Bolloré Logistics',
    intro: 'Building an in-house SAP team to support a global roll-out.',
    card: {
      title: 'Inside Bolloré\nLogistics', subtitle: 'Supply chain & logistics',
      artwork: 'services', media: 'case-bollore', landscape: 'case-bollore-wide',
    },
    writtenBy: caseStudyWriters.bollore,
    sector: 'Logistics', scope: 'In-house SAP team, with 15 hires planned in 12 months', media: 'bollore',
    body: {
      challenge: 'Bolloré Logistics needed its own SAP team, with 15 hires planned within 12 months. The first four hires had to be SAP team leaders.',
      solution: 'Our consultants ran the first interviews remotely. The CIO and HR led the final interviews. The process focused on the client’s priority of hiring the team leads quickly.',
      results: 'The first SAP team leader was hired within three weeks. Seven SAP experts joined the following quarter, and nine more joined over the next six months.',
    },
    metrics: [metric('3 weeks', 'To hire the first SAP team leader'), metric('7', 'SAP experts hired the next quarter'), metric('9', 'Further hires over the following six months')],
    services: ['staffing'], capabilities: ['business-applications'], status: 'draft',
  },
  {
    slug: 'cepsa', client: 'Cepsa', title: 'Full SAP lifecycle support for Cepsa',
    intro: 'Building the SAP teams of an oil and gas company across 10 of its associated companies.',
    card: {
      title: 'A more resilient supply chain', subtitle: 'Energy & resources',
      artwork: 'capabilities', media: 'case-cepsa',
    },
    writtenBy: caseStudyWriters.cepsa,
    sector: 'Oil and gas', scope: 'SAP teams across 10 associated companies', media: 'cepsa',
    body: {
      challenge: 'Cepsa was implementing SAP across 10 associated companies. Internal recruitment could not meet the programme’s requirements for the number and experience of SAP profiles.',
      solution: 'Eleveight set up a dedicated team under an exclusive engagement. The team ran interview days in locations selected to make it easier for SAP candidates to attend.',
      results: 'The team presented 367 qualified CVs and held 215 initial interviews and 71 final interviews.',
    },
    metrics: [metric('10', 'Associated companies covered'), metric('367', 'Qualified CVs presented'), metric('71', 'Final interviews')],
    services: ['staffing'], capabilities: ['business-applications'], status: 'draft',
  },
  {
    slug: 'gerdau', client: 'Gerdau', title: 'Local SAP experts for Gerdau’s global template',
    intro: 'Sourcing SAP consultants across five regions to roll out a European SAP template.',
    card: {
      title: 'Operational excellence at scale', artwork: 'industries', media: 'case-gerdau',
    },
    writtenBy: caseStudyWriters.gerdau,
    sector: 'Industry', scope: 'SAP template roll-out across five regions', media: 'gerdau',
    body: {
      challenge: 'Gerdau was rolling out a European SAP template in new regions. Each region needed consultants who knew SAP and understood the local language, regulations and ways of working.',
      solution: 'Eleveight sourced across EMEA, Africa, China, APAC and the Americas through its global network. The team selected consultants for their SAP expertise and knowledge of the local context.',
      results: 'Eleveight sourced 105 SAP consultants. The global network filled 80% of vacancies, with an average contract of 15 months.',
    },
    metrics: [metric('105', 'SAP consultants sourced'), metric('80%', 'Of vacancies filled from the global network'), metric('15 months', 'Average contract length')],
    services: ['staffing'], capabilities: ['business-applications'], status: 'draft',
  },
  {
    slug: 'econocom', client: 'Econocom', title: 'Steering Econocom’s SAP Finance portfolio',
    intro: 'Running and developing a mixed SAP ECC and S/4HANA landscape in one framework.',
    card: {
      title: 'Accelerating digital performance', subtitle: 'Digital & services',
      artwork: 'capabilities', media: 'case-econocom',
    },
    writtenBy: caseStudyWriters.econocom,
    sector: 'Digital services', scope: 'Support, enhancements, projects and roll-outs across ECC and S/4HANA', media: 'econocom',
    body: {
      challenge: 'Econocom needed one framework to steer both day-to-day operations and new work across its SAP landscape. Support, enhancements, projects and roll-outs ran in parallel.',
      solution: 'Eleveight helped qualify requests, set priorities and track workload, plans and risks. The team coordinated business, IT and delivery work, including e-invoicing, interfaces and master data.',
      results: 'A shared framework made priorities, workload and dependencies visible across support and project teams. Teams could make trade-offs and manage client commitments in that framework.',
    },
    metrics: [],
    services: ['solutions'], capabilities: ['business-applications'], status: 'draft',
  },
];

export const articles: Article[] = [
  {
    slug: 'successful-sap-rollout-team', title: 'What a successful SAP roll-out team looks like',
    excerpt: 'An SAP roll-out succeeds or fails on its team as much as on its technology. Three lessons from building SAP teams for large groups.',
    topic: 'business-applications', kind: 'article', media: 'sap-article', status: 'draft',
    takeaways: [
      'An SAP roll-out depends on its team as much as on its technology.',
      'The first key hires set the pace for the rest of the team.',
      'Rolling out a global template means finding and retaining local experts in every region.',
    ],
    body: [
      { type: 'paragraph', text: 'Rolling out SAP across several countries or entities is one of the most demanding programmes a company can run. Processes must be harmonised, data migrated and users trained, often on tight timelines.' },
      { type: 'paragraph', text: 'Over the past years, we have built and supported SAP teams for large groups in logistics, energy and industry. Here is what we have learned.' },
      { type: 'heading', text: 'Key hires' },
      { type: 'paragraph', text: 'A roll-out team is built around a few critical roles. Hiring them first sets the standard for the rest of the team.' },
      { type: 'paragraph', text: 'For a global logistics group, the brief was to build an in-house SAP team of 15 people in 12 months, starting with four team leaders. Our consultants ran the first interviews remotely, before final interviews with the CIO and HR. The first SAP team leader was hired within three weeks. Seven SAP experts joined the following quarter, and nine more over the next six months.' },
      { type: 'heading', text: 'Local expertise' },
      { type: 'paragraph', text: 'Deploying a global SAP template in new regions requires people who know both SAP and the local context, including language, regulations and ways of working.' },
      { type: 'paragraph', text: 'For an industrial group rolling out a European template, we sourced 105 SAP consultants across EMEA, Africa, China, APAC and the Americas. Our global network filled 80% of the vacancies. The average contract lasted 15 months.' },
      { type: 'image', media: 'sap-article-support' },
      { type: 'heading', text: 'Scale and duration' },
      { type: 'paragraph', text: 'For an oil and gas company implementing SAP across 10 associated companies, a dedicated Eleveight team ran interview days in selected locations. It presented 367 qualified CVs and held 215 initial interviews and 71 final interviews.' },
      { type: 'paragraph', text: 'At this scale, recruitment becomes a project in itself, with its own team, process and milestones.' },
      { type: 'heading', text: 'Roll-out checklist' },
      { type: 'list', items: ['Define the critical roles before the kick-off and recruit them first.', 'Plan local sourcing as early as the template design.', 'Track retention as closely as delivery milestones.'] },
    ],
  },
];
