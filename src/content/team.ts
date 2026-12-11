import type { Person } from './models';

type TeamProfile = Omit<Person, 'bio' | 'media'> & { bio: string[]; media: string; portraitFocus: string };
type CompanyTeamMember = Pick<TeamProfile, 'name' | 'role' | 'media' | 'portraitFocus'> & { linkedIn?: string };

export const companyTeam: CompanyTeamMember[] = [
  { name: 'Omar Lahbabi', role: 'Managing Partner', media: 'careers-omar-lahbabi', portraitFocus: '58% 6%', linkedIn: 'https://www.linkedin.com/in/omar-lahbabi-07b4481/' },
  { name: 'Zine Megzari', role: 'Managing Partner', media: 'careers-zine-megzari', portraitFocus: '55% 0%', linkedIn: 'https://www.linkedin.com/in/zine-m-aabaa687/' },
  { name: 'Yassmine Chafai', role: 'Head of HR', media: 'yassmine-chafai', portraitFocus: '50% 8%', linkedIn: 'https://www.linkedin.com/in/yassmine-chafai/' },
  { name: 'Rhita Harouache', role: 'Senior Manager', media: 'rhita-harouache', portraitFocus: '50% 8%', linkedIn: 'https://www.linkedin.com/in/rhita-harouache-003260b3/' },
  { name: 'Lamyae Baqqal', role: 'Sales Manager', media: 'lamyae-baqqal', portraitFocus: '50% 6%', linkedIn: 'https://www.linkedin.com/in/lamyae-beqqal-1b9193235/' },
  { name: 'Douae El Harrab', role: 'SAP MM/SD Consultant', media: 'douae-el-harrab', portraitFocus: '50% 6%', linkedIn: 'https://www.linkedin.com/in/douae-el-harrab-368706188/' },
  { name: 'Jihane Ech-Chatibi', role: 'Senior SAP Consultant', media: 'jihane-ech-chatibi', portraitFocus: '50% 6%', linkedIn: 'https://www.linkedin.com/in/jihane-ech-chatebi-243982151/' },
  { name: 'Jihane Essabar', role: 'Recruitment Specialist', media: 'jihane-essabar', portraitFocus: '50% 6%', linkedIn: 'https://www.linkedin.com/in/jihane-essabar-49939124a/' },
  { name: 'Meryem Achour', role: 'Recruitment Specialist', media: 'meryem-achour', portraitFocus: '50% 6%', linkedIn: 'https://www.linkedin.com/in/meryem-achour-532b3a295/' },
  { name: 'Nizar El Mouaqit', role: 'Data & AI Consultant', media: 'nizar-el-mouaqit', portraitFocus: '50% 6%', linkedIn: 'https://www.linkedin.com/in/nizar-elmouaquit/' },
  { name: 'Oumaima Bouanani', role: 'Recruitment Specialist', media: 'oumaima-bouanani', portraitFocus: '49% 5%', linkedIn: 'https://www.linkedin.com/in/oumaima-bouanani-616b53195/' },
  { name: 'Yassmine Drissi El Bouzaidi', role: 'Recruitment Specialist', media: 'yassmine-drissi-el-bouzaidi', portraitFocus: '50% 6%', linkedIn: 'https://www.linkedin.com/in/yassmine-drissi-el-bouzaidi-295455210/' },
];

/** Return a stable, page-specific editorial byline featuring two or three real team members. */
export function getEditorialByline(key: string): CompanyTeamMember[] {
  let seed = 2166136261;
  for (const character of key) seed = Math.imul(seed ^ character.charCodeAt(0), 16777619);
  const random = () => {
    seed += 0x6d2b79f5;
    let value = seed;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };

  const shuffled = [...companyTeam];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled.slice(0, 2 + Math.floor(random() * 2));
}

export const teamProfiles: TeamProfile[] = [
  {
    id: 'adam-bennani',
    name: 'Adam Bennani',
    role: 'Director of Technology Consulting',
    media: 'portrait-01',
    portraitFocus: '52% 7%',
    bio: [
      'Adam helps clients turn technology priorities into delivery plans. His work brings business and engineering teams together around a clear set of decisions, milestones and outcomes.',
      'He focuses on modernization projects where teams need to improve existing systems while keeping day-to-day operations running.',
    ],
    status: 'draft',
  },
  {
    id: 'samir-el-mansouri',
    name: 'Samir El Mansouri',
    role: 'Director of Client Partnerships',
    media: 'portrait-02',
    portraitFocus: '51% 4%',
    bio: [
      'Samir works with clients to understand their project goals and identify where Eleveight’s consultants can help. He stays involved from the first conversation through delivery reviews.',
      'His focus is building long-term relationships and making sure teams can address changes in scope or staffing early.',
    ],
    status: 'draft',
  },
  {
    id: 'ines-amrani',
    name: 'Inès Amrani',
    role: 'Head of Talent Acquisition',
    media: 'portrait-03',
    portraitFocus: '48% 6%',
    bio: [
      'Inès leads recruitment for specialist technology roles. She works with hiring managers to define what a role requires and gives candidates clear information at each stage of the process.',
      'She focuses on building talent networks across software engineering, enterprise applications and data.',
    ],
    status: 'draft',
  },
  {
    id: 'nora-belhaj',
    name: 'Nora Belhaj',
    role: 'People and Culture Lead',
    media: 'portrait-04',
    portraitFocus: '58% 21%',
    bio: [
      'Nora looks after the employee experience, from onboarding to professional development. She works with managers and consultants to identify where coaching, training or clearer processes would help.',
      'Her work includes building better ways for colleagues across offices to share feedback and learn from one another.',
    ],
    status: 'draft',
  },
  {
    id: 'yanis-laaroussi',
    name: 'Yanis Laaroussi',
    role: 'Delivery and Operations Lead',
    media: 'portrait-05',
    portraitFocus: '51% 0%',
    bio: [
      'Yanis coordinates the teams responsible for delivering client projects. He helps project leads plan capacity, track commitments and surface risks before they affect timelines.',
      'He also works with consultants and clients to make project handovers and day-to-day communication more consistent.',
    ],
    status: 'draft',
  },
  {
    id: 'sara-azmani',
    name: 'Sara Azmani',
    role: 'Business Development Manager',
    media: 'portrait-06',
    portraitFocus: '47% 0%',
    bio: [
      'Sara helps prospective clients define the support they need for planned technology projects. She brings together consulting and talent specialists to put together proposals that reflect each client’s priorities.',
      'Her work spans early conversations, proposal development and the transition to delivery teams.',
    ],
    status: 'draft',
  },
  {
    id: 'lina-el-fassi',
    name: 'Lina El Fassi',
    role: 'Consultant Relations Lead',
    media: 'portrait-07',
    portraitFocus: '49% 0%',
    bio: [
      'Lina supports consultants throughout their client assignments. She helps them prepare for new projects, checks in during delivery and gathers feedback that can inform future placements.',
      'She works with account and delivery teams to match upcoming opportunities with consultants’ skills and career goals.',
    ],
    status: 'draft',
  },
];

export const teamProfileHref = (id: Person['id']) => `/about-us/team/${id}`;
