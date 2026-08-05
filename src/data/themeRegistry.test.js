import { getTheme, recommendThemes, resumeThemes } from './themeRegistry';
import { migrateResume, seededResume, validateResume } from './resumeSchema';

test('registry contains ten unique, versioned themes with required output metadata', () => {
  expect(resumeThemes).toHaveLength(10);
  expect(new Set(resumeThemes.map(theme => theme.id)).size).toBe(10);
  resumeThemes.forEach(theme => {
    expect(theme.version).toBeGreaterThan(0);
    expect(theme.supportedPaperSizes).toEqual(expect.arrayContaining(['A4', 'US Letter']));
    expect(theme.supportedSections).toContain('experience');
    expect(theme.fonts.fallback).toBeTruthy();
  });
});

test('migrates legacy drafts without losing content', () => {
  const migrated = migrateResume({ ...seededResume, schemaVersion:1, template:'Linear', summary:'Keep this' });
  expect(migrated.template).toBe('ats-classic');
  expect(migrated.summary).toBe('Keep this');
  expect(getTheme(migrated.template, migrated.themeVersion).name).toBe('ATS Classic');
});

test('validation and recommendations are deterministic', () => {
  expect(validateResume({ personal:{ firstName:'', email:'bad' }, experience:[] }).valid).toBe(false);
  expect(recommendThemes({ targetRole:'Software Engineer', level:'Senior' })[0].id).toBe('modern-tech');
});

test('migration normalizes malformed nested entries before rendering', () => {
  const migrated = migrateResume({ personal:null, experience:[null, { role:12, bullets:null }], education:'invalid', skills:[null, 'React'], summary:42 });
  expect(migrated.personal.firstName).toBe(seededResume.personal.firstName);
  expect(migrated.experience).toEqual([{ id:'exp-1', role:'12', company:'', location:'', start:'', end:'', bullets:'' }]);
  expect(migrated.education).toEqual([]);
  expect(migrated.skills).toEqual(['React']);
  expect(migrated.summary).toBe('');
});

test('migration preserves unknown future fields while safely normalizing known fields', () => {
  const migrated = migrateResume({ ...seededResume, futureMetadata:{ source:'import' }, experience:[{ id:'stable', role:'Lead', privateNote:'keep' }] });
  expect(migrated.futureMetadata).toEqual({ source:'import' });
  expect(migrated.experience[0]).toMatchObject({ id:'stable', role:'Lead', privateNote:'keep' });
  expect(migrated.schemaVersion).toBeGreaterThan(2);
});
