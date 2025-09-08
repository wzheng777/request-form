// This mock function will now represent the FINAL result of the thunk
export const mockCreateIssue = jest.fn();

const initiateThunk = (data) => (dispatch, getState) => {
  return mockCreateIssue(data);
};

export const issueApi = {
  reducerPath: 'issueApi',
  reducer: (state = {}, action) => state,
  middleware: (store) => (next) => (action) => next(action),
  endpoints: {
    createIssue: {
      initiate: initiateThunk,
      matchPending: () => false,
      matchFulfilled: () => false,
      matchRejected: () => false,
    },
  },
};

export const useCreateIssueMutation = () => [mockCreateIssue, { isLoading: false }];