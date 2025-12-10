"use client";
import React, { Suspense, useEffect, useMemo } from 'react';
import { useProfileStore } from '@/lib/yullfit/store';
import Dashboard from './components/Dashboard';

export default function KontoPage() {
  const setProfile = useProfileStore((s) => s.setProfile);
  useEffect(() => {
    let alive = true;
    // Load profile from API (empty history, only targets) so new accounts start at 0 values
    fetch('/api/profile')
      .then((r) => r.json())
      .then((data: { profile: any }) => { if (alive && data?.profile) setProfile(data.profile); })
      .catch(() => { /* noop */ });
    return () => { alive = false; };
  }, [setProfile]);
  const bgStyles = useMemo(
    () => 'min-h-[calc(100dvh-4rem)] bg-[radial-gradient(1200px_600px_at_20%_-10%,rgba(168,85,247,0.25),transparent),radial-gradient(1200px_600px_at_80%_110%,rgba(124,58,237,0.25),transparent)] relative',
    [],
  );
  return (
    <main className={bgStyles}>
      <div className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{ backgroundImage: 'url("/window.svg")', backgroundSize: 'cover' }} />
      <div className="mx-auto max-w-7xl px-4 py-6">
        <Suspense fallback={<div className="text-white/70">Loading...</div>}>
          <Dashboard />
        </Suspense>
      </div>
    </main>
  );
}


