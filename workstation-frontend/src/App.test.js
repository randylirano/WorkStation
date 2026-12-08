import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the home page with a new workstation button', () => {
  render(<App />);
  expect(screen.getByText(/work station/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/new workstation/i)).toBeInTheDocument();
});
