import { render } from '@testing-library/react';
import axe from 'axe-core';
import ChooseStep from './components/ChooseStep';
import { seededResume } from './data/resumeSchema';

beforeEach(() => localStorage.clear());

test('choose screen has no automatically detectable accessibility violations', async () => {
  const { container } = render(<ChooseStep resume={seededResume} setResume={() => {}} onContinue={() => {}} />);
  const result = await axe.run(container, { rules: { 'color-contrast': { enabled:false } } });
  expect(result.violations.map(violation => `${violation.id}: ${violation.help}`)).toEqual([]);
});
