'use client';

import { useEffect, useLayoutEffect, useState, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';

type PanelDropdownProps = {
  open: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLElement | null>;
  width?: number;
  id: string;
  labelledBy?: string;
  role?: 'menu' | 'dialog';
  children: ReactNode;
};

export default function PanelDropdown({
  open,
  onClose,
  triggerRef,
  width = 340,
  id,
  labelledBy,
  role = 'dialog',
  children,
}: PanelDropdownProps) {
  const [coords, setCoords] = useState<{ top: number; left: number; width: number } | null>(null);

  useLayoutEffect(() => {
    if (!open) {
      setCoords(null);
      return;
    }

    function place() {
      const trigger = triggerRef.current;
      if (!trigger) return;
      const rect = trigger.getBoundingClientRect();
      const gutter = 12;
      const menuWidth = Math.min(width, Math.max(220, window.innerWidth - gutter * 2));
      let left = rect.right - menuWidth;
      left = Math.min(Math.max(left, gutter), window.innerWidth - menuWidth - gutter);
      let top = rect.bottom + 8;
      const estimatedHeight = 320;
      if (top + estimatedHeight > window.innerHeight - gutter && rect.top > estimatedHeight) {
        top = Math.max(gutter, rect.top - estimatedHeight - 8);
      }
      setCoords({ top, left, width: menuWidth });
    }

    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [open, triggerRef, width]);

  useEffect(() => {
    if (!open) return;

    function onPointer(event: MouseEvent) {
      const target = event.target as Node | null;
      if (triggerRef.current?.contains(target)) return;
      const menu = document.getElementById(id);
      if (menu?.contains(target)) return;
      onClose();
    }

    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
        triggerRef.current?.focus();
      }
    }

    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [id, onClose, open, triggerRef]);

  if (!open || !coords || typeof document === 'undefined') return null;

  return createPortal(
    <div
      id={id}
      role={role}
      aria-labelledby={labelledBy}
      className="panel-chrome-dropdown"
      style={{
        position: 'fixed',
        top: coords.top,
        left: coords.left,
        width: coords.width,
        zIndex: 80,
      }}
    >
      {children}
    </div>,
    document.body,
  );
}
