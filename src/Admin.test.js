import { render, screen } from '@testing-library/react';
import Admin from './Admin';

test('renders the admin dashboard heading', () => {
  render(<Admin />);
  expect(screen.getByRole('heading', { level: 1, name: /Dashboard/i })).toBeTruthy();
});
