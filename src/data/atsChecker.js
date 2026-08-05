import { validateResume } from './resumeSchema';
import { getTheme } from './themeRegistry';

export const ATS_CHECKER_VERSION = '1.0.0';
const words = text => (String(text).toLocaleLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}+#.-]{2,}/gu) || []);

export function analyzeResume(resume, jobDescription = '') {
  const issues = [];
  const add = (ruleId, category, severity, section, field, evidence, explanation, recommendation) => issues.push({
    ruleId, checkerVersion: ATS_CHECKER_VERSION, category, severity, section, field,
    evidence, explanation, recommendation, resolved: false,
  });
  validateResume(resume).errors.forEach(error => add(`contact.${error.field}`, 'contact', 'blocking', error.section, error.field, error.message, 'ATS readers and recruiters need a recognizable contact field.', error.message));
  if (!resume.personal?.phone) add('contact.phone', 'contact', 'warning', 'personal', 'phone', 'Phone number is empty.', 'A recruiter may not have a direct contact method.', 'Add a reachable phone number.');
  if (resume.summary?.length > 650) add('content.summary-length', 'content', 'warning', 'summary', 'summary', `${resume.summary.length} characters`, 'Long summaries can hide strong evidence.', 'Keep the summary near 3–5 concise lines.');
  resume.experience.forEach((entry, index) => entry.bullets.split('\n').filter(Boolean).forEach((bullet, bulletIndex) => {
    if (bullet.length > 220) add(`content.bullet-length.${entry.id}.${bulletIndex}`, 'content', 'warning', 'experience', 'bullets', `Position ${index + 1}: “${bullet.slice(0, 55)}…”`, 'This bullet may be difficult to scan.', 'Split it into one action and one outcome.');
  }));
  const duplicates = resume.skills.filter((skill, index, all) => all.findIndex(item => item.toLocaleLowerCase() === skill.toLocaleLowerCase()) !== index);
  if (duplicates.length) add('content.duplicate-skills', 'content', 'warning', 'skills', 'skills', [...new Set(duplicates)].join(', '), 'Repeated skills can look like keyword stuffing.', 'Remove duplicate skills.');
  const theme = getTheme(resume.template, resume.themeVersion);
  if (theme.atsSafety === 'medium') add('format.medium-safety', 'format', 'info', 'design', 'template', theme.name, 'This layout is less conservative than a single-column theme.', 'Select a high-safety theme when the employer requires it.');
  const corpus = new Set(words([resume.summary, ...resume.skills, ...resume.experience.map(entry => `${entry.role} ${entry.bullets}`)].join(' ')));
  const requested = [...new Set(words(jobDescription))].filter(word => word.length > 4);
  const matches = requested.filter(word => corpus.has(word)).slice(0, 20);
  const gaps = requested.filter(word => !corpus.has(word)).slice(0, 20);
  const score = Math.min(100, Math.max(0, 100 - issues.reduce((total, issue) => total + (issue.severity === 'blocking' ? 18 : issue.severity === 'warning' ? 8 : 3), 0)));
  return { checkerVersion: ATS_CHECKER_VERSION, issues, matches, gaps, score };
}
