import { configureStore } from '@reduxjs/toolkit';

import { issueApi } from './services/IssueAPI';
import issuesReducer from './reducers/IssueReducer';

// Changed from 'export default' to a named export 'const store'
export const store = configureStore({
  // This object is where the "combining" happens automatically
  reducer: {
    // Each key-value pair defines a slice of your state
    [issueApi.reducerPath]: issueApi.reducer,
    issues: issuesReducer, // <-- This is your slice reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(issueApi.middleware),
});