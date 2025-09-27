'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { getBaseUrl } from '@/lib/urls';
import { env } from '@/env';

declare global {
  interface Window {
    WxLogin?: new (options: any) => void;
  }
}

function loadWeChatScript(): Promise<void> {
  const src = 'https://res.wx.qq.com/connect/zh_CN/htmledition/js/wxLogin.js';
  if (document.querySelector(`script[src="${src}"]`)) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('Failed to load WeChat login script'));
    document.head.appendChild(s);
  });
}

export function WeChatQrLogin({ callbackUrl = '/dashboard' }: { callbackUrl?: string }) {
  const reactId = useId();
  const containerId = useMemo(() => `wechat_login_${reactId.replace(/[:]/g, '-')}`, [reactId]);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const pollerRef = useRef<number | null>(null);
  const DEBUG = env.NEXT_PUBLIC_WECHAT_DEBUG;

  useEffect(() => {
    let cancelled = false;
    let observer: MutationObserver | null = null;
    let resizeObserver: ResizeObserver | null = null;
    async function init() {
      try {
        setLoading(true);
        setError(null);
        if (DEBUG) console.debug('[wechat] loading script');
        await loadWeChatScript();
        if (DEBUG) console.debug('[wechat] script loaded');
        const result: any = await authClient.$fetch('/sign-in/wechat', {
          method: 'POST',
          body: {
            callbackURL: callbackUrl,
            errorCallbackURL: '/auth/error',
            disableRedirect: true,
          },
        });
        const authUrl = result?.data?.url as string | undefined;
        if (!authUrl) throw new Error('No auth URL');
        const u = new URL(authUrl);
        const appid = u.searchParams.get('appid');
        const redirect_uri = (() => {
          const val = u.searchParams.get('redirect_uri');
          return val ? decodeURIComponent(val) : null;
        })();
        const scope = u.searchParams.get('scope') || 'snsapi_login';
        const state = u.searchParams.get('state') || '';
        if (!appid || !redirect_uri) throw new Error('Missing appid/redirect');

        let retries = 0;
        while (!cancelled && !containerRef.current && retries < 10) {
          await new Promise((r) => setTimeout(r, 50));
          retries += 1;
        }
        if (!containerRef.current) throw new Error('Container not ready');

        const cssHref = `${getBaseUrl()}/wechat-login.css`;
        new window.WxLogin!({
          id: containerRef.current.id,
          appid,
          scope,
          redirect_uri,
          state,
          self_redirect: false,
          style: 'black',
          href: cssHref,
          color_scheme: 'light',
          onQRcodeReady: () => {
            setTimeout(() => {
              try {
                const host = containerRef.current;
                if (!host) return;
                const ensureSize = () => {
                  const iframe = host.querySelector('iframe') as HTMLIFrameElement | null;
                  if (!iframe) return;
                  iframe.width = '300';
                  iframe.height = '400';
                  Object.assign(iframe.style, {
                    width: '300px',
                    height: '400px',
                    minWidth: '300px',
                    minHeight: '400px',
                    maxWidth: '300px',
                    maxHeight: '400px',
                    border: '0',
                    display: 'block',
                  });
                };
                ensureSize();
                observer = new MutationObserver(() => ensureSize());
                observer.observe(host, { childList: true, subtree: true });
                if ('ResizeObserver' in window) {
                  resizeObserver = new ResizeObserver(() => ensureSize());
                  resizeObserver.observe(host);
                }
              } catch {}
            }, 50);
          },
        });

        pollerRef.current = window.setInterval(async () => {
          try {
            const res = await authClient.$fetch('/get-session', { method: 'GET' });
            const user = (res as any)?.data?.user;
            if (user) {
              if (pollerRef.current) window.clearInterval(pollerRef.current);
              window.location.href = callbackUrl;
            }
          } catch {}
        }, 1500);
      } catch (e: any) {
        if (!cancelled) setError(e?.message || 'Failed to initialize WeChat login');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    init();
    return () => {
      cancelled = true;
      if (pollerRef.current) window.clearInterval(pollerRef.current);
      if (observer) observer.disconnect();
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [containerId, callbackUrl]);

  return (
    <div>
      <div className="mb-2 text-sm text-gray-500">WeChat QR Login</div>
      {loading && <div className="py-2 text-sm">Loading…</div>}
      {error && <div className="text-sm text-red-600 mb-2">{error}</div>}
      <div className="flex justify-center">
        <div id={containerId} ref={containerRef} style={{ width: 320, height: 420, overflow: 'hidden' }} />
      </div>
    </div>
  );
}
