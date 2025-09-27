import { env } from '@/env';

const baseUrl = env.NEXT_PUBLIC_BASE_URL;

export function getBaseUrl(): string {
  return baseUrl;
}
