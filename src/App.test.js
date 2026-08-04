import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => localStorage.clear());

test('completes the three-step resume flow', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /how would you like to begin/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /start building/i }));
  expect(screen.getByRole('heading', { name: /work experience/i })).toBeInTheDocument();
  fireEvent.click(screen.getAllByRole('button', { name: /review & export/i }).at(-1));
  expect(screen.getByRole('heading', { name: /resume is nearly ready/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /download pdf/i })).toBeEnabled();
});

test('edits experience and updates the live preview', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /start building/i }));
  const title = screen.getAllByDisplayValue('Senior Product Designer')[0];
  fireEvent.change(title, { target: { value: 'Design Lead' } });
  expect(screen.getByLabelText(/live resume preview/i)).toHaveTextContent('Design Lead');
});
