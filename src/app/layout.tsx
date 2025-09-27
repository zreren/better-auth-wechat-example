export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ padding: 20, fontFamily: 'system-ui, sans-serif' }}>{children}</body>
    </html>
  );
}

