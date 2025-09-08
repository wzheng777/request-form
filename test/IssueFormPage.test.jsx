import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from '../src/store';
import IssueFormPage from '../src/IssueFormPage';

jest.mock('../src/services/IssueAPI');

import { mockCreateIssue } from '../src/services/IssueAPI';

const mockNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

// Helper function (no changes)
const renderWithProviders = (ui) => {
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={ui} />
          <Route path="/confirmation" element={<div>Confirmation Page</div>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
};

describe('IssueFormPage', () => {
  beforeEach(() => {
    // Clear mocks before each test
    mockCreateIssue.mockClear();
    mockNavigate.mockClear();
  });

  // 👇 No changes needed in your actual test cases
  test('renders the form and submit button', () => {
    renderWithProviders(<IssueFormPage />);
    expect(screen.getByRole('heading', { name: /submit a new issue/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
  });

  test('shows validation errors for required fields on submit', async () => {
    renderWithProviders(<IssueFormPage />);
    const user = userEvent.setup();
    await user.clear(screen.getByLabelText(/first name/i));
    await user.clear(screen.getByLabelText(/email address/i));
    await user.click(screen.getByRole('button', { name: /submit/i }));
    expect(await screen.findByText('First name is required')).toBeInTheDocument();
    expect(await screen.findByText('Email is required')).toBeInTheDocument();
    expect(mockCreateIssue).not.toHaveBeenCalled();
  });

  test('shows validation error for an invalid email format', async () => {
    renderWithProviders(<IssueFormPage />);
    const user = userEvent.setup();
    await user.type(screen.getByLabelText(/email address/i), 'invalid-email');
    await user.click(screen.getByRole('button', { name: /submit/i }));
    expect(await screen.findByText('Must be a valid email')).toBeInTheDocument();
    expect(mockCreateIssue).not.toHaveBeenCalled();
  });

  test('submits the form successfully with valid data and navigates', async () => {
    mockCreateIssue.mockReturnValue({ unwrap: () => Promise.resolve({ success: true }) });
    renderWithProviders(<IssueFormPage />);
    const user = userEvent.setup();
    await user.type(screen.getByLabelText(/first name/i), 'John');
    await user.type(screen.getByLabelText(/email address/i), 'john.doe@example.com');
    await user.click(screen.getByRole('button', { name: /submit/i }));
    await waitFor(() => {
      expect(mockCreateIssue).toHaveBeenCalledTimes(1);
    });
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledTimes(1);
      expect(mockNavigate).toHaveBeenCalledWith('/confirmation', {
        state: expect.objectContaining({ status: 'success' }),
      });
    });
  });
});