"use client";

import { useCallback, useRef, type ReactNode } from "react";

type Tag = "div" | "section" | "header";

export function ColorSpotlight({
  children,
  as: Tag = "div",
  className,
  ...rest
}: {
  children: ReactNode;
  as?: Tag;
  className?: string;
} & Omit<React.HTMLAttributes<HTMLElement>, "as">) {
  const ref = useRef<HTMLElement>(null);

  const onMove = useCallback((e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  }, []);

  const onLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.removeProperty("--spot-x");
    el.style.removeProperty("--spot-y");
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      {...rest}
    >
      {children}
    </Tag>
  );
}
