import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

test('renders without crashing', () => {
  render(<App />);
  expect(screen.getByText(/Production Inventory/i)).toBeInTheDocument();
});
