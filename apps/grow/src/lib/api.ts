import { initQueryClient } from '@ts-rest/react-query';
import { tsRestFetchApi } from '@ts-rest/core';
import { apiContract } from '@srk/shared/contracts';

const baseUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000';

export const api = initQueryClient(apiContract, {
  baseUrl,
  baseHeaders: {},
  // Without a timeout a stalled upload leaves the UI spinning forever.
  api: (args) =>
    tsRestFetchApi({
      ...args,
      fetchOptions: {
        ...args.fetchOptions,
        signal: args.fetchOptions?.signal ?? AbortSignal.timeout(120_000),
      },
    }),
});
