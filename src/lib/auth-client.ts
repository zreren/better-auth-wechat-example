import { createAuthClient } from 'better-auth/react';
import type { auth } from './auth';
import { getBaseUrl } from './urls';

export const authClient = createAuthClient({
  baseURL: getBaseUrl(),
  plugins: [],
});

export type AuthSession = typeof auth.$Infer.Session;

