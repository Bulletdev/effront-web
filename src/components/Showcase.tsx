"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";

interface Props {
  children: ReactNode[];
  className?: string;
  autoplay?: number;
}

export function Showcase({ children, className, autoplay = 5000 }: Props) {
  const count = children.length;
  const [active, setActive] = useState(0);
  const touchRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback(
    (idx: number) => {
      setActive(((idx % count) + count) % count);
    },
    [count],
  );

  const startTimer = useCallback(() => {
    if (!autoplay) return;
    timerRef.current = setInterval(() => {
      setActive((p) => (p + 1) % count);
    }, autoplay);
  }, [autoplay, count]);

  const pause = useCallback(() => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    startTimer();
    return pause;
  }, [startTimer, pause]);

  const onTouchStart = useCallback(
    (e: TouchEvent) => {
      touchRef.current = e.touches[0].clientX;
      pause();
    },
    [pause],
  );

  const onTouchEnd = useCallback(
    (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - touchRef.current;
      if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
    },
    [go, active],
  );

  const getStyle = (i: number): React.CSSProperties => {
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
      pointerEvents: diff === 0 ? "auto" : "none",
    };
  };

  return (
    <div
      className={`showcase ${className ?? ""}`}
      onMouseEnter={pause}
      onMouseLeave={startTimer}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="showcase-track">
        {children.map((child, i) => (
          <div
            key={i}
            className="showcase-card"
            style={getStyle(i)}
            onClick={() => {
              if (i !== active) go(i);
            }}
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
