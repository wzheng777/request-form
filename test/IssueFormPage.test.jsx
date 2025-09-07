import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from '../src/store';
import IssueFormPage from '../src/IssueFormPage';

// 👇 Step 1: Declare mock functions in the top-level scope
const mockCreateIssue = jest.fn();
const mockNavigate = jest.fn();

// 👇 Step 2: Use the pre-defined variables inside the mocks
jest.mock('../src/services/IssueAPI', () => ({
  useCreateIssueMutation: () => [mockCreateIssue, { isLoading: false }],
  issueApi: {
    reducerPath: 'issueApi',
    reducer: (state = {}, action) => state,
    middleware: (store) => (next) => (action) => next(action),
    endpoints: {
      createIssue: {
        matchPending: () => false,
        matchFulfilled: () => false,
        matchRejected: () => false,
      },
    },
  },
}));

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

// A helper function to render the component with all necessary providers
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
    // This now works because mockCreateIssue and mockNavigate are in scope
    mockCreateIssue.mockClear();
    mockNavigate.mockClear();
  });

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
        state: expect.objectContaining({
          status: 'success',
        }),
      });
    });
  });
});