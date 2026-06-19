'use client';

import { useSession } from 'next-auth/react';

// Thin convenience wrapper around NextAuth's useSession, exposing the fields
// our components actually need (role, subscription, loading state).
export default function useAuth() {
  const { data: session, status } = useSession();

  return {
    user: session?.user || null,
    accessToken: session?.accessToken || null,
    role: session?.user?.role || null,
    subscription: session?.user?.subscription || 'free',
    isLoading: status === 'loading',
    isAuthenticated: status === 'authenticated',
  };
}
