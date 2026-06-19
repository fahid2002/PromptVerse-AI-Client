'use client';
import { useState } from 'react';
import { Menu } from 'lucide-react';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import useAuth from '@/libs/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) router.push('/login?callbackUrl=/dashboard');
  }, [isAuthenticated, isLoading]);

  if (isLoading) return <LoadingSpinner />;
  if (!isAuthenticated) return null;

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <aside className="hidden w-72 shrink-0 border-r border-ink theme-surface lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">
          <DashboardSidebar />
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-[100] flex lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <div className="relative z-10 w-72 theme-surface border-r border-ink h-full">
            <DashboardSidebar onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Mobile top bar */}
        <div className="flex items-center gap-3 border-b border-ink p-4 lg:hidden theme-surface">
          <button
            onClick={() => setSidebarOpen(true)}
            className="btn-outline grid h-9 w-9 place-items-center rounded-full"
          >
            <Menu size={18} />
          </button>
          <span className="font-display font-black">Dashboard</span>
        </div>

        <div className="flex-1 p-5 md:p-8">{children}</div>
      </div>
    </div>
  );
}
