# WeChat + Better Auth (Minimal Example)

English | [中文](README.zh-CN.md)

This is a minimal Next.js example that integrates a custom WeChat OAuth plugin with Better Auth. It shows:

- a server plugin that defines `/sign-in/wechat` and `/oauth2/callback/wechat`
- a Next.js API route hooked up to Better Auth
- a small client component that renders WeChat QR login via `wxLogin.js`

NOTE: This is a minimal template. You must wire a database adapter (e.g., Drizzle + SQLite/Postgres) to run for real. The code includes the `drizzleAdapter` import as a placeholder with a TODO.

## Prerequisites

- Node.js 18+
- pnpm (recommended) or npm
- WeChat Open Platform website app (AppID/AppSecret): https://open.weixin.qq.com/

## Quick Start

1) Install deps

```bash
cd wechat-better-auth-minimal
pnpm install
```

2) Configure env

Copy `.env.example` to `.env.local` and set values:

```env
NEXT_PUBLIC_BASE_URL=http://localhost:3005
WECHAT_APP_ID=your_wechat_open_platform_appid
WECHAT_APP_SECRET=your_wechat_open_platform_appsecret
WECHAT_SYNTHETIC_EMAIL_DOMAIN=wechat.local
WECHAT_DEBUG=true
NEXT_PUBLIC_WECHAT_DEBUG=true
```

3) Database (TODO)

This template leaves DB wiring to you. Options:

- SQLite (local): drizzle + better-sqlite3
- Postgres: drizzle + `pg`

See Better Auth docs for Drizzle adapters and schema setup.

4) Run dev server

```bash
pnpm dev --port 3005
```

5) Test

- Open `http://localhost:3005`
- Click “Sign in with WeChat” to open the QR dialog
- Scan the QR with WeChat app and confirm
- On success, you will be redirected to `/dashboard` (configurable)

## File Structure

- `src/lib/plugins/wechat-oauth.ts` — WeChat plugin
- `src/lib/auth.ts` — Better Auth config (registers plugin)
- `src/app/api/auth/[...all]/route.ts` — Next.js API adapter for Better Auth
- `src/components/WeChatQrLogin.tsx` — QR login UI using `wxLogin.js`
- `public/wechat-login.css` — overrides for the QR iframe size

## Notes & Troubleshooting

- WeChat requires the redirect URI host to match the domain configured in the Open Platform app.
- The plugin uses Better Auth `generateState/parseState` to bind callback URLs and prevent CSRF.
- The client parses the auth URL returned by the server and decodes `redirect_uri` before passing it to `WxLogin`.
- For new users, a synthetic email `{id}@${WECHAT_SYNTHETIC_EMAIL_DOMAIN}` is generated to satisfy unique/not-null constraints.

## Connect

Follow my YouTube channel:

[![](https://pub-661b0ffd786d45edbf52a76c125d28a7.r2.dev/6071736578599_.pic.jpg)](https://www.youtube.com/@opacitylab)

Follow my WeChat Official Account (scan to follow):

![](https://pub-661b0ffd786d45edbf52a76c125d28a7.r2.dev/1_1034442871_179_98_3_973709116_3392e23986a5fcef6eac30b5cd33bc30.png)

Follow my X: https://x.com/ouopacity
