'use client';

import React from 'react';

export default function ToastHost(): React.JSX.Element | null {
  React.useEffect(() => {
    function onToast(e: Event) {
      const detail = (e as CustomEvent).detail as { message: string };
      const el = document.createElement('div');
      el.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-[1000] rounded-xl bg-white text-black px-4 py-2 shadow-lg opacity-0 transition-opacity duration-200';
      el.textContent = detail?.message ?? '';
      document.body.appendChild(el);
      requestAnimationFrame(() => { el.style.opacity = '1'; });
      setTimeout(() => { el.style.opacity = '0'; }, 1800);
      setTimeout(() => { try { document.body.removeChild(el); } catch { } }, 2100);
    }
    window.addEventListener('toast', onToast as EventListener);
    return () => window.removeEventListener('toast', onToast as EventListener);
  }, []);
  return null;
}


