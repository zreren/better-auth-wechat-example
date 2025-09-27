import { betterAuth } from 'better-auth';
import { admin } from 'better-auth/plugins';
// For demo purposes we use the in-memory adapter. For production, replace
// this with a persistent adapter (e.g., drizzleAdapter for Postgres/SQLite).
import { memoryAdapter } from 'better-auth/adapters/memory';
import { wechatOAuth } from './plugins/wechat-oauth';
import { getBaseUrl } from './urls';
import { env } from '@/env';

export const auth = betterAuth({
  baseURL: getBaseUrl(),
  appName: 'WeChat Minimal Demo',
  database: memoryAdapter({}),
  // To use a real DB:
  // database: drizzleAdapter(await db, { provider: 'pg' | 'mysql' | 'sqlite' }),
  // and remove memoryAdapter above.
  session: {
    cookieCache: { enabled: true, maxAge: 60 * 60 },
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
    freshAge: 0,
  },
  socialProviders: {},
  account: {
    accountLinking: { enabled: true, trustedProviders: ['wechat'] },
  },
  plugins: [
    admin({
      defaultBanExpiresIn: undefined,
      bannedUserMessage:
        'You have been banned from this application. Please contact support if you believe this is an error.',
    }),
    ...(env.WECHAT_APP_ID && env.WECHAT_APP_SECRET
      ? [
          wechatOAuth({
            appId: env.WECHAT_APP_ID,
            appSecret: env.WECHAT_APP_SECRET,
            lang: 'cn',
          }),
        ]
      : []),
  ],
  onAPIError: {
    errorURL: '/auth/error',
    onError: (error) => {
      console.error('auth error:', error);
    },
  },
  // Set via env.BETTER_AUTH_SECRET (recommended). You can also pass `secret` here.
  // secret: env.BETTER_AUTH_SECRET,
});
