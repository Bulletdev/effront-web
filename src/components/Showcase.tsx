"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";

type Props = {
  children: ReactNode[];
  className?: string;
  autoplay?: number;
};

export function Showcase({ children, className, autoplay = 5000 }: Props) {
  const count = children.length;
  const [active, setActive] = useState(0);
  const touchRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval>>(undefined);

  const go = useCallback((idx: number) => setActive(((idx % count) + count) % count), [count]);

  useEffect(() => {
    if (!autoplay) return;
    timerRef.current = setInterval(() => setActive((p) => (p + 1) % count), autoplay);
    return () => clearInterval(timerRef.current);
  }, [autoplay, count]);

  const pause = () => clearInterval(timerRef.current);

  const onTouchStart = (e: TouchEvent) => {
    touchRef.current = e.touches[0].clientX;
    pause();
  };
  const onTouchEnd = (e: TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchRef.current;
    if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
  };

  const getStyle = (i: number) => {
    let diff = i - active;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;

    const absDiff = Math.abs(diff);
    const scale = Math.max(0.4, 1 - absDiff * 0.22);
    const opacity = Math.max(0, 1 - absDiff * 0.4);
    const tx = diff * 62;
    const z = 10 - absDiff;

    return {
      transform: `translateX(${tx}%) scale(${scale})`,
      opacity,
      zIndex: z,
      pointerEvents: (diff === 0 ? "auto" : "none") as "auto" | "none",
    };
  };

  return (
    <div
      className={`showcase ${className ?? ""}`}
      onMouseEnter={pause}
      onMouseLeave={() => {
        if (!autoplay) return;
        timerRef.current = setInterval(() => setActive((p) => (p + 1) % count), autoplay);
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="showcase-track">
        {children.map((child, i) => (
          <div
            key={i}
            className="showcase-card"
            style={getStyle(i)}
            onClick={() => i !== active && go(i)}
          >
            {child}
          </div>
        ))}
      </div>
      {count > 1 && (
        <div className="carousel-dots">
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              type="button"
              className="carousel-dot"
              aria-label={`Slide ${i + 1}`}
              style={{ opacity: i === active ? 1 : 0.4 }}
              onClick={() => {
                go(i);
                pause();
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
