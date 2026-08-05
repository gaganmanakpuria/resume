import { analyzeResume, ATS_CHECKER_VERSION } from './atsChecker';
import { seededResume } from './resumeSchema';

test('ATS findings are versioned, deterministic, bounded, and field-addressable', () => {
  const resume = { ...seededResume, personal:{ ...seededResume.personal, email:'' }, skills:['React','react'] };
  const first = analyzeResume(resume, 'React Kubernetes product research');
  const second = analyzeResume(resume, 'React Kubernetes product research');
  expect(second).toEqual(first);
  expect(first.score).toBeGreaterThanOrEqual(0);
  expect(first.score).toBeLessThanOrEqual(100);
  expect(first.issues.every(issue => issue.ruleId && issue.checkerVersion === ATS_CHECKER_VERSION && issue.section && issue.field)).toBe(true);
  expect(first.matches).toContain('react');
  expect(first.gaps).toContain('kubernetes');
});
