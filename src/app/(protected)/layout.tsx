import React from 'react';
import { MainNav } from '@/components/main-nav';
import { UserNav } from '@/components/user-nav';
import { Icons } from '@/components/icons';
import { Separator } from '@/components/ui/separator';

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full flex">
      <aside className="hidden md:flex flex-col w-64 border-r bg-card">
        <div className="p-4 flex items-center gap-2">
          <Icons.Logo />
          <h1 className="text-xl font-bold text-primary">BellTracker</h1>
        </div>
        <Separator />
        <div className="p-4">
          <MainNav />
        </div>
      </aside>
      <div className="flex flex-col flex-1">
        <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
          {/* Mobile nav could be added here with a Sheet component */}
          <div className="w-full flex-1">
            {/* Can add search or other header items here */}
          </div>
          <UserNav />
        </header>
        <main className="flex-1 overflow-auto p-4 lg:p-6 bg-background">
            {children}
        </main>
      </div>
    </div>
  );
}
