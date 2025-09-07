import { createSlice } from '@reduxjs/toolkit';
import { issueApi } from '../services/IssueAPI'; 

const initialState = {
  submissionStatus: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

const issueSlice = createSlice({
  name: 'issues',
  initialState,
  reducers: {
    // You can add synchronous reducers here if needed
  },
  extraReducers: (builder) => {
    builder
      // Match the pending state of the mutation
      .addMatcher(issueApi.endpoints.createIssue.matchPending, (state, action) => {
        state.submissionStatus = 'loading';
        state.error = null;
      })
      // Match the fulfilled state of the mutation
      .addMatcher(issueApi.endpoints.createIssue.matchFulfilled, (state, action) => {
        state.submissionStatus = 'succeeded';
      })
      // Match the rejected state of the mutation
      .addMatcher(issueApi.endpoints.createIssue.matchRejected, (state, action) => {
        state.submissionStatus = 'failed';
        state.error = action.error.message;
      });
  },
});

export default issueSlice.reducer;