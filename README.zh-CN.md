[English](README.md) | 中文

# WeChat + Better Auth（最简示例 / 中文）

这是一个极简的 Next.js 示例，演示如何将自定义的 WeChat（微信开放平台）OAuth 插件集成到 Better Auth 中。它包含：

- 一个服务端插件，暴露 `/sign-in/wechat` 和 `/oauth2/callback/wechat`
- 一个对接 Better Auth 的 Next.js API 路由
- 一个小型客户端组件，使用 `wxLogin.js` 渲染微信扫码登录

注意：这是模板示例。要在真实环境运行，需要接入数据库适配器（例如 Drizzle + SQLite/Postgres）。代码里引入了 `drizzleAdapter` 作为占位，并有 TODO 提示。

## 环境要求

- Node.js 18+
- pnpm（推荐）或 npm
- 微信开放平台“网站应用”一套 AppID/AppSecret：https://open.weixin.qq.com/

## 快速开始

1) 安装依赖

```bash
cd wechat-better-auth-minimal
pnpm install
```

2) 配置环境变量

将 `.env.example` 复制为 `.env.local` 并填写：

```env
NEXT_PUBLIC_BASE_URL=http://localhost:3005
WECHAT_APP_ID=your_wechat_open_platform_appid
WECHAT_APP_SECRET=your_wechat_open_platform_appsecret
WECHAT_SYNTHETIC_EMAIL_DOMAIN=wechat.local
WECHAT_DEBUG=true
NEXT_PUBLIC_WECHAT_DEBUG=true
```

3) 数据库（TODO）

此模板未内置数据库接入，可选：

- SQLite（本地）：drizzle + better-sqlite3
- Postgres：drizzle + `pg`

可参考 Better Auth 文档中的 Drizzle 适配器与 schema 设置方式。

4) 启动开发服务

```bash
pnpm dev --port 3005
```

5) 验证流程

- 打开 `http://localhost:3005`
- 点击“Sign in with WeChat”，弹出扫码框
- 使用微信 App 扫码并确认
- 登录成功后将跳转到 `/dashboard`（可自定义）

## 目录结构

- `src/lib/plugins/wechat-oauth.ts` — 微信 OAuth 插件
- `src/lib/auth.ts` — Better Auth 配置（注册插件）
- `src/app/api/auth/[...all]/route.ts` — 对接 Better Auth 的 Next.js API 路由
- `src/components/WeChatQrLogin.tsx` — 使用 `wxLogin.js` 的扫码登录 UI
- `public/wechat-login.css` — 控制扫码 iframe 尺寸的样式

## 备注与排查

- 微信要求回调地址的域名与开放平台应用配置完全一致。
- 插件使用 Better Auth 的 `generateState/parseState` 绑定回调并防止 CSRF。
- 客户端会解析服务端返回的授权 URL，并在传给 `WxLogin` 前对 `redirect_uri` 做解码。
- 对新用户，会生成形如 `{id}@${WECHAT_SYNTHETIC_EMAIL_DOMAIN}` 的占位邮箱，以满足唯一/非空约束。

## 联系与关注

欢迎关注我的 Youtube 频道：

[![](https://pub-661b0ffd786d45edbf52a76c125d28a7.r2.dev/6071736578599_.pic.jpg)](https://www.youtube.com/@opacitylab)

欢迎关注我的公众号，分享各种黑科技👋

![](https://pub-661b0ffd786d45edbf52a76c125d28a7.r2.dev/1_1034442871_179_98_3_973709116_3392e23986a5fcef6eac30b5cd33bc30.png)

欢迎关注我的 X：https://x.com/ouopacity

