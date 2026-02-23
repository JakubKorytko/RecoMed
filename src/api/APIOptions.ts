import type { APIEndpointOptions } from '@api/internal.types';

const APIOptions = {
  AuthGuard: {
    middlewares: ['AuthMiddleware'],
  },
} as const satisfies Record<string, APIEndpointOptions>;

export default APIOptions;
