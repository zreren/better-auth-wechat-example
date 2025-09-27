'use client';

import { useEffect, useState } from 'react';
import { authClient } from '@/lib/auth-client';

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await authClient.$fetch('/get-session', { method: 'GET' });
        const u = (res as any)?.data?.user ?? null;
        if (!alive) return;
        setUser(u);
      } catch (e: any) {
        if (!alive) return;
        setError(e?.message || 'Failed to load session');
      } finally {
        if (!alive) return;
        setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const signOut = async () => {
    try {
      await authClient.$fetch('/sign-out', { method: 'POST' });
    } catch {}
    window.location.href = '/';
  };

  if (loading) return <div>Loading dashboard...</div>;

  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  if (!user) {
    return (
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 12 }}>Dashboard</h1>
        <p>You are not signed in.</p>
        <a href="/" style={{ color: '#2563eb' }}>Go to Home</a>
      </div>
    );
  }

  return (
    <div>
      <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 12 }}>Dashboard</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        {user.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.image} alt="avatar" width={40} height={40} style={{ borderRadius: 9999 }} />
        ) : null}
        <div>
          <div style={{ fontWeight: 600 }}>{user.name || 'Unnamed User'}</div>
          <div style={{ fontSize: 13, color: '#6b7280' }}>{user.email}</div>
          <div style={{ fontSize: 12, color: '#9ca3af' }}>id: {user.id}</div>
        </div>
      </div>
      <button
        onClick={signOut}
        style={{
          background: '#ef4444',
          color: 'white',
          padding: '8px 12px',
          borderRadius: 6,
          border: '1px solid #ef4444',
          cursor: 'pointer',
        }}
      >
        Sign out
      </button>
    </div>
  );
}

