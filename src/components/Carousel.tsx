"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

export function Carousel({ children, className }: { children: ReactNode[]; className?: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = children.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const slides = track.querySelectorAll<HTMLElement>(".carousel-slide");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Array.prototype.indexOf.call(slides, entry.target);
            if (idx !== -1) setActive(idx);
          }
        }
      },
      { root: track, threshold: 0.6 },
    );

    slides.forEach((slide) => {
      observer.observe(slide);
    });
    return () => {
      observer.disconnect();
    };
  }, [count]);

  const scrollTo = useCallback((idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const slides = track.querySelectorAll<HTMLElement>(".carousel-slide");
    const target = slides[idx];
    if (target) {
      target.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    }
  }, []);

  return (
    <div className={className}>
      <div ref={trackRef} className="carousel-track">
        {children.map((child, i) => (
          <div key={i} className="carousel-slide">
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
                scrollTo(i);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
