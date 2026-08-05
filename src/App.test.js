import { act, fireEvent, render, screen, within } from '@testing-library/react';
import App, { STEP_KEY, STORAGE_KEY } from './App';
import { seededResume } from './data/resumeSchema';

beforeEach(() => localStorage.clear());

test('completes the three-step resume flow', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /choose a design that fits your story/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /start building/i }));
  expect(screen.getByRole('heading', { name: /work experience/i })).toBeInTheDocument();
  fireEvent.click(screen.getAllByRole('button', { name: /review & export/i }).at(-1));
  expect(screen.getByRole('heading', { name: /review with evidence, then export/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /print \/ save as pdf/i })).toBeEnabled();
});

test('switches themes without changing resume content', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /select modern tech/i }));
  fireEvent.click(screen.getByRole('button', { name: /start building/i }));
  expect(screen.getByLabelText(/live resume preview/i)).toHaveTextContent('Olivia Bennett');
  expect(screen.getByLabelText(/live resume preview/i)).toHaveClass('theme-modern-tech');
});

test('offers light, dark, and system appearance modes', () => {
  render(<App />);
  const appearance = screen.getByRole('combobox', { name: /appearance/i });
  fireEvent.change(appearance, { target: { value: 'dark' } });
  expect(document.documentElement).toHaveAttribute('data-appearance', 'dark');
});

test('restores a valid saved step and rejects invalid step state', () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seededResume));
  localStorage.setItem(STEP_KEY, '3');
  const { unmount } = render(<App />);
  expect(screen.getByRole('heading', { name: /review with evidence, then export/i })).toBeInTheDocument();
  unmount();
  localStorage.setItem(STEP_KEY, '99');
  render(<App />);
  expect(screen.getByRole('heading', { name: /choose a design that fits your story/i })).toBeInTheDocument();
});

test('exposes exactly the three required progress steps', () => {
  render(<App />);
  const progress = screen.getByRole('navigation', { name: /resume progress/i });
  expect(within(progress).getAllByRole('button')).toHaveLength(3);
  expect(progress).toHaveTextContent('Choose');
  expect(progress).toHaveTextContent('Build');
  expect(progress).toHaveTextContent('Review & Export');
});

test('edits experience and updates the live preview', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /start building/i }));
  const title = screen.getAllByDisplayValue('Senior Product Designer')[0];
  fireEvent.change(title, { target: { value: 'Design Lead' } });
  expect(screen.getByLabelText(/live resume preview/i)).toHaveTextContent('Design Lead');
});

test('debounces acknowledged edits and restores them after refresh', () => {
  jest.useFakeTimers();
  const { unmount } = render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /start building/i }));
  const title = screen.getAllByDisplayValue('Senior Product Designer')[0];
  fireEvent.change(title, { target: { value: 'Principal Designer' } });
  expect(screen.getByText(/saving/i)).toBeInTheDocument();
  act(() => jest.advanceTimersByTime(350));
  expect(screen.getByText(/saved locally/i)).toBeInTheDocument();
  unmount();
  render(<App />);
  expect(screen.getAllByDisplayValue('Principal Designer')[0]).toBeInTheDocument();
  jest.useRealTimers();
});
