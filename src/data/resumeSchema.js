export const SCHEMA_VERSION = 3;

const stableId = (prefix, index, value) => String(value || `${prefix}-${index + 1}`);

export const seededResume = {
  schemaVersion: SCHEMA_VERSION,
  revision: 1,
  name: 'Product Designer Resume',
  template: 'modern-professional', themeVersion: 1,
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

export function migrateResume(input) {
  if (!input || typeof input !== 'object') return JSON.parse(JSON.stringify(seededResume));
  const value = { ...JSON.parse(JSON.stringify(seededResume)), ...input };
  value.personal = { ...seededResume.personal, ...(input.personal || {}) };
  value.design = { ...seededResume.design, ...(input.design || {}) };
  value.experience = Array.isArray(input.experience) ? input.experience.filter(x => x && typeof x === 'object').map((x,index) => ({ ...x, id:stableId('exp',index,x.id), role:String(x.role || ''), company:String(x.company || ''), location:String(x.location || ''), start:String(x.start || ''), end:String(x.end || ''), bullets:String(x.bullets || '') })) : [];
  value.education = Array.isArray(input.education) ? input.education.filter(x => x && typeof x === 'object').map((x,index) => ({ ...x, id:stableId('edu',index,x.id), degree:String(x.degree || ''), school:String(x.school || ''), start:String(x.start || ''), end:String(x.end || '') })) : [];
  value.skills = Array.isArray(input.skills) ? input.skills.filter(x => typeof x === 'string') : [];
  value.summary = typeof input.summary === 'string' ? input.summary : '';
  value.name = typeof input.name === 'string' ? input.name : seededResume.name;
  const legacy = { Editorial:'modern-professional', Cobalt:'modern-professional', Linear:'ats-classic', Executive:'executive-impact', Contour:'modern-tech', Graduate:'fresher-launch' };
  value.template = legacy[value.template] || value.template || 'modern-professional';
  value.themeVersion = Number(value.themeVersion) || 1;
  value.revision = Math.max(1, Number(value.revision) || 1);
  value.schemaVersion = SCHEMA_VERSION;
  return value;
}

export function validateResume(value) {
  const errors = [];
  if (!value?.personal?.email?.includes('@')) errors.push({ section:'personal', field:'email', message:'Add a valid email address.' });
  if (!value?.personal?.firstName?.trim()) errors.push({ section:'personal', field:'firstName', message:'Add your name.' });
  if (!Array.isArray(value?.experience)) errors.push({ section:'experience', field:'experience', message:'Experience data is invalid.' });
  return { valid: errors.length === 0, errors };
}

export const sectionMeta = [
  ['personal', 'Personal information'], ['summary', 'Professional summary'], ['experience', 'Work experience'],
  ['education', 'Education'], ['skills', 'Skills'], ['projects', 'Projects'], ['certifications', 'Certifications'],
  ['languages', 'Languages'], ['awards', 'Awards'], ['custom', 'Custom sections'],
];
