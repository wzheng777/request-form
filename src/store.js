import { configureStore } from '@reduxjs/toolkit';

import { issueApi } from './services/IssueAPI';
import issuesReducer from './reducers/IssueReducer';

export const store = configureStore({
  reducer: {
    [issueApi.reducerPath]: issueApi.reducer,
    
    issues: issuesReducer,
  },
  // The middleware from RTK Query is also added here
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(issueApi.middleware),
});