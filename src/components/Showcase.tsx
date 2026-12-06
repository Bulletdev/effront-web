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
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const originRef = useRef(0);
  const draggingRef = useRef(false);
  const [trackWidth, setTrackWidth] = useState(800);
  const trackRef = useRef<HTMLDivElement>(null);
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

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      setTrackWidth(track.offsetWidth);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(track);
    return () => {
      ro.disconnect();
    };
  }, []);

  const beginDrag = useCallback(
    (x: number) => {
      originRef.current = x;
      draggingRef.current = true;
      setIsDragging(true);
      setDragOffset(0);
      if (trackRef.current) setTrackWidth(trackRef.current.offsetWidth);
      pause();
    },
    [pause],
  );

  const finishDrag = useCallback(
    (endX: number) => {
      draggingRef.current = false;
      setIsDragging(false);
      const dx = endX - originRef.current;
      setDragOffset(0);
      if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
      startTimer();
    },
    [go, active, startTimer],
  );

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (e.button !== 0) return;
      beginDrag(e.clientX);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    },
    [beginDrag],
  );

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    setDragOffset(e.clientX - originRef.current);
  }, []);

  const onPointerUp = useCallback(
    (e: React.PointerEvent) => {
      if (!draggingRef.current) return;
      finishDrag(e.clientX);
    },
    [finishDrag],
  );

  const onTouchStart = useCallback(
    (e: TouchEvent) => {
      beginDrag(e.touches[0].clientX);
    },
    [beginDrag],
  );

  const onTouchMove = useCallback((e: TouchEvent) => {
    if (!draggingRef.current) return;
    setDragOffset(e.touches[0].clientX - originRef.current);
  }, []);

  const onTouchEnd = useCallback(
    (e: TouchEvent) => {
      if (!draggingRef.current) return;
      finishDrag(e.changedTouches[0].clientX);
    },
    [finishDrag],
  );

  const onMouseLeave = useCallback(
    (e: React.MouseEvent) => {
      if (draggingRef.current) finishDrag(e.clientX);
      else startTimer();
    },
    [finishDrag, startTimer],
  );

  const getStyle = (i: number): React.CSSProperties => {
    let diff = i - active;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;

    const dragPct = (dragOffset / trackWidth) * 100;

    const absDiff = Math.abs(diff);
    const scale = Math.max(0.4, 1 - absDiff * 0.22);
    const opacity = Math.max(0, 1 - absDiff * 0.4);
    const tx = diff * 62 + dragPct;
    const z = 10 - absDiff;

    return {
      transform: `translateX(${tx}%) scale(${scale})`,
      opacity,
      zIndex: z,
      pointerEvents: diff === 0 ? "auto" : "none",
      transition: isDragging ? "none" : "transform 0.5s var(--ease), opacity 0.5s var(--ease)",
    };
  };

  return (
    <div
      className={`showcase ${className ?? ""}`}
      style={{ cursor: isDragging ? "grabbing" : "grab", userSelect: "none" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onMouseEnter={pause}
      onMouseLeave={onMouseLeave}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <div ref={trackRef} className="showcase-track">
        {children.map((child, i) => (
          <div
            key={i}
            className="showcase-card"
            style={getStyle(i)}
            onDragStart={(e) => {
              e.preventDefault();
            }}
            onClick={(e) => {
              if (Math.abs(e.clientX - originRef.current) > 10) return;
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
