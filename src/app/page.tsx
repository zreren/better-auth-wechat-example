"use client";

import { useState } from 'react';
import { WeChatQrLogin } from '@/components/WeChatQrLogin';

export default function Page() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 12 }}>
        WeChat + Better Auth (Minimal)
      </h1>
      <p style={{ marginBottom: 16 }}>
        Click the button to sign in with WeChat via QR code.
      </p>
      <button
        style={{
          background: '#22c55e',
          color: 'white',
          padding: '10px 14px',
          borderRadius: 6,
          border: '1px solid #22c55e',
          cursor: 'pointer',
        }}
        onClick={() => setOpen(true)}
      >
        Sign in with WeChat
      </button>
      {open && (
        <div style={{ marginTop: 16 }}>
          <WeChatQrLogin callbackUrl="/dashboard" />
        </div>
      )}
    </div>
  );
}

