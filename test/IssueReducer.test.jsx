import issuesReducer from '../src/reducers/IssueReducer';

// Mock the API slice to isolate the reducer
jest.mock('../src/services/IssueAPI', () => ({
  issueApi: {
    endpoints: {
      createIssue: {
        // Define simple matchers that just check the action type
        matchPending: (action) => action.type === 'issueApi/createIssue/pending',
        matchFulfilled: (action) => action.type === 'issueApi/createIssue/fulfilled',
        matchRejected: (action) => action.type === 'issueApi/createIssue/rejected',
      },
    },
  },
}));

describe('issuesReducer', () => {
  const initialState = {
    submissionStatus: 'idle',
    error: null,
  };

  test('should return the initial state', () => {
    expect(issuesReducer(undefined, {})).toEqual(initialState);
  });

  test('should handle createIssue.matchPending', () => {
    const action = { type: 'issueApi/createIssue/pending' };
    const state = issuesReducer(initialState, action);
    expect(state.submissionStatus).toEqual('loading');
    expect(state.error).toBeNull();
  });

  test('should handle createIssue.matchFulfilled', () => {
    const previousState = { ...initialState, submissionStatus: 'loading' };
    const action = { type: 'issueApi/createIssue/fulfilled' };
    const state = issuesReducer(previousState, action);
    expect(state.submissionStatus).toEqual('succeeded');
  });

  test('should handle createIssue.matchRejected', () => {
    const previousState = { ...initialState, submissionStatus: 'loading' };
    const errorMessage = 'API request failed';
    const action = {
      type: 'issueApi/createIssue/rejected',
      error: { message: errorMessage },
    };
    const state = issuesReducer(previousState, action);
    expect(state.submissionStatus).toEqual('failed');
    expect(state.error).toEqual(errorMessage);
  });
});