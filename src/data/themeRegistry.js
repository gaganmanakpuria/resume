/**
 * Versioned resume theme registry. Layout metadata and design tokens live here;
 * resume content never does. Saved drafts reference both id and version.
 */
export const THEME_REGISTRY_VERSION = 1;

const theme = (id, name, description, category, atsSafety, layout, premium, tokens, extras = {}) => Object.freeze({
  id, name, description, version: 1, category, atsSafety, premium, layout,
  supportedPaperSizes: ['A4', 'US Letter'], supportedSections: ['personal','summary','experience','education','skills','projects','certifications','languages','awards','custom'],
  defaultSectionOrder: ['summary','experience','education','skills','projects','certifications','languages','awards','custom'],
  fonts: { heading: tokens.headingFont, body: tokens.bodyFont, fallback: 'Arial, sans-serif' },
  typography: { name: tokens.nameSize, body: tokens.bodySize, section: tokens.sectionSize },
  spacing: { section: tokens.sectionGap, item: tokens.itemGap }, margins: tokens.margins,
  colors: { text: '#20283a', muted: '#5d6575', accent: tokens.accent, paper: '#ffffff' },
  headingStyle: extras.headingStyle || 'uppercase', dividerStyle: extras.dividerStyle || 'rule',
  skillPresentation: extras.skillPresentation || 'inline', datePresentation: 'right-aligned', linkPresentation: 'underlined',
  suitability: extras.suitability || ['one-page','multi-page'], thumbnail: { kind: id, alt: `${name} resume preview` },
  ...extras,
});

const common = { headingFont: 'Georgia, serif', bodyFont: 'Arial, sans-serif', nameSize: '2.6em', bodySize: '1em', sectionSize: '.9em', sectionGap: '4%', itemGap: '3%', margins: '7% 8%', accent: '#344054' };
export const resumeThemes = Object.freeze([
  theme('ats-classic','ATS Classic','Traditional, conservative and optimized for parsing.','Formal','maximum','single',false,{...common,accent:'#263238'}, { headingStyle:'standard', suitability:['one-page','multi-page'] }),
  theme('modern-professional','Modern Professional','Clean hierarchy for business and client-facing roles.','Professional','high','single',false,{...common,headingFont:'Inter, Arial, sans-serif',accent:'#5146d8'}),
  theme('modern-tech','Modern Tech','Compact skills and projects for technical professionals.','Technical','high','single',false,{...common,headingFont:'Inter, Arial, sans-serif',sectionGap:'3%',accent:'#176b87'},{skillPresentation:'grouped'}),
  theme('executive-impact','Executive Impact','Leadership, achievements and career progression first.','Executive','high','single',true,{...common,nameSize:'2.8em',accent:'#243b53'},{suitability:['multi-page']}),
  theme('fresher-launch','Fresher Launch','Education and projects lead for students and graduates.','Fresher','high','single',false,{...common,accent:'#3c6e71'},{defaultSectionOrder:['summary','education','projects','skills','experience','certifications','languages','awards','custom'],suitability:['one-page']}),
  theme('minimal-focus','Minimal Focus','Typography-first with generous whitespace and very little colour.','Minimal','high','single',false,{...common,sectionGap:'5%',margins:'9% 10%',accent:'#202124'},{dividerStyle:'space'}),
  theme('compact-professional','Compact Professional','Controlled density for substantial experience.','Professional','high','single',true,{...common,bodySize:'.92em',sectionGap:'2.6%',itemGap:'2%',margins:'6% 7%',accent:'#36536b'}),
  theme('academic-cv','Academic CV','Multi-page structure for research, teaching and publications.','Academic','maximum','single',true,{...common,bodySize:'.96em',accent:'#4b3f72'},{suitability:['multi-page']}),
  theme('healthcare-professional','Healthcare Professional','Licences, clinical experience and education prioritized.','Healthcare','maximum','single',false,{...common,accent:'#246b62'}),
  theme('creative-safe','Creative Safe','Restrained visual character with an optional simplified ATS mode.','Creative','medium','validated-multi',true,{...common,headingFont:'Trebuchet MS, Arial, sans-serif',nameSize:'3em',accent:'#7a3e72'},{atsSafeMode:true}),
]);

export const defaultTheme = resumeThemes[1];
export const getTheme = (id, version) => resumeThemes.find(t => t.id === id && (!version || t.version === version)) || defaultTheme;
export const recommendThemes = ({ targetRole = '', level = '', expectedLength = 'one-page' }) => {
  const text = `${targetRole} ${level}`.toLowerCase();
  const preferred = text.match(/student|graduate|entry/) ? ['fresher-launch','ats-classic'] : text.match(/developer|engineer|data|tech/) ? ['modern-tech','compact-professional'] : text.match(/director|executive|senior|manager/) ? ['executive-impact','modern-professional'] : ['modern-professional','minimal-focus'];
  return preferred.map(id => getTheme(id)).filter(t => t.suitability.includes(expectedLength) || t.suitability.length > 1);
};
