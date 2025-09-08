import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const issueApi = createApi({
  reducerPath: 'issueApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:5001' }),
  endpoints: (builder) => ({
    createIssue: builder.mutation({
      query: (issueData) => ({
        url: 'issues',
        method: 'POST',
        body: issueData,
      }),
    }),
  }),
});

// Export the auto-generated hook for the `createIssue` mutation
export const { useCreateIssueMutation } = issueApi;