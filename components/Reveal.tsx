"use client";

import React, { useEffect, useRef } from "react";

type BaseProps = {
  className?: string;
  children: React.ReactNode;
  delay?: number;
};

type RevealProps<E extends React.ElementType = 'div'> = BaseProps & {
  as?: E;
} & Omit<React.ComponentPropsWithoutRef<E>, 'as' | 'className' | 'children' | 'ref'>;

export default function Reveal<E extends React.ElementType = 'div'>({ as, className = "", children, delay = 0, ...rest }: RevealProps<E>) {
  const Tag = (as || 'div') as React.ElementType;
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = `opacity 600ms ease-out ${delay}ms, transform 600ms ease-out ${delay}ms`;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("reveal-in");
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);
  return (
    <Tag ref={ref as unknown as React.Ref<HTMLElement>} className={`reveal-start ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
