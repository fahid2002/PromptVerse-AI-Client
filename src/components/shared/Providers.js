'use client';

import { SessionProvider } from 'next-auth/react';
import { Toaster } from 'react-hot-toast';

export default function Providers({ children }) {
  return (
    <SessionProvider>
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'var(--card)',
            color: 'var(--ink)',
            border: '2px solid var(--line)',
            borderRadius: '1rem',
            fontWeight: 700,
            fontSize: '0.875rem',
          },
        }}
      />
    </SessionProvider>
  );
}
