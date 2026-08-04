export const SCHEMA_VERSION = 1;

export const seededResume = {
  schemaVersion: SCHEMA_VERSION,
  name: 'Product Designer Resume',
  template: 'Editorial',
  personal: {
    firstName: 'Olivia', lastName: 'Bennett', title: 'Senior Product Designer',
    email: 'olivia.bennett@example.com', phone: '(415) 555-0182', location: 'San Francisco, CA',
  },
  summary: 'Product designer with 7+ years of experience turning complex workflows into clear, accessible products. Skilled at leading discovery, shaping design systems, and partnering with engineering teams from concept to launch.',
  experience: [
    { id: 'exp-1', role: 'Senior Product Designer', company: 'Northstar Labs', location: 'San Francisco, CA', start: '2021', end: 'Present', bullets: 'Led end-to-end design for a B2B analytics suite used by 12,000+ teams.\nBuilt a shared component library that reduced design-to-development handoff time by 30%.' },
    { id: 'exp-2', role: 'Product Designer', company: 'Fieldwork Studio', location: 'Oakland, CA', start: '2018', end: '2021', bullets: 'Partnered with research and engineering to launch four customer-facing workflows.\nFacilitated weekly critique sessions and accessibility reviews.' },
  ],
  education: [{ id: 'edu-1', degree: 'BFA, Interaction Design', school: 'California College of the Arts', start: '2014', end: '2018' }],
  skills: ['Product strategy', 'Interaction design', 'User research', 'Prototyping', 'Design systems', 'Accessibility'],
  projects: [], certifications: [], languages: [], awards: [], custom: [],
  design: { color: '#5146d8', font: 'Inter', spacing: 'Comfortable', paper: 'A4' },
};

export const sectionMeta = [
  ['personal', 'Personal information'], ['summary', 'Professional summary'], ['experience', 'Work experience'],
  ['education', 'Education'], ['skills', 'Skills'], ['projects', 'Projects'], ['certifications', 'Certifications'],
  ['languages', 'Languages'], ['awards', 'Awards'], ['custom', 'Custom sections'],
];
