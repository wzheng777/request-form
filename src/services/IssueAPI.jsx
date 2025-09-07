import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Define our single API slice object
export const issueApi = createApi({
  // The cache reducer expects to be added at `state.api` (already default - this is optional)
  reducerPath: 'issueApi',
  // All of our requests will have URLs starting with this
  baseQuery: fetchBaseQuery({ baseUrl: 'https://api.example.com/' }),
  // The "endpoints" represent operations and requests for this server
  endpoints: (builder) => ({
    // The `createIssue` endpoint is a "mutation" because it changes data on the server
    createIssue: builder.mutation({
      // The query function defines how to make the request.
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