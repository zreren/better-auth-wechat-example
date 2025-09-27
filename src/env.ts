import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const env = createEnv({
  server: {
    BETTER_AUTH_SECRET: z.string().min(1, 'BETTER_AUTH_SECRET is required'),
    WECHAT_APP_ID: z.string().min(1, 'WECHAT_APP_ID is required'),
    WECHAT_APP_SECRET: z.string().min(1, 'WECHAT_APP_SECRET is required'),
    WECHAT_SYNTHETIC_EMAIL_DOMAIN: z.string().default('wechat.local'),
    WECHAT_DEBUG: z.coerce.boolean().default(false),
  },
  client: {
    NEXT_PUBLIC_BASE_URL: z
      .string()
      .url({ message: 'NEXT_PUBLIC_BASE_URL must be a valid URL' })
      .default('http://localhost:3005'),
    NEXT_PUBLIC_WECHAT_DEBUG: z.coerce.boolean().default(false),
  },
  runtimeEnv: {
    // server
    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
    WECHAT_APP_ID: process.env.WECHAT_APP_ID,
    WECHAT_APP_SECRET: process.env.WECHAT_APP_SECRET,
    WECHAT_SYNTHETIC_EMAIL_DOMAIN: process.env.WECHAT_SYNTHETIC_EMAIL_DOMAIN,
    WECHAT_DEBUG: process.env.WECHAT_DEBUG,
    // client
    NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL,
    NEXT_PUBLIC_WECHAT_DEBUG: process.env.NEXT_PUBLIC_WECHAT_DEBUG,
  },
  emptyStringAsUndefined: true,
});
