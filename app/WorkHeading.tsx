"use client";

import { useEffect, useRef } from "react";

export default function WorkHeading({ title, count }: { title: string; count: number }) {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const element = heading.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.classList.toggle("in-view", entry.isIntersecting);
    }, { threshold: .5 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <h2 className="work-heading" ref={heading}>
      {title}<sup aria-hidden="true">{count}</sup>
      <svg viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="1" d="M3 12 Q74 -2 197 6 Q118 5 67 13" />
      </svg>
    </h2>
  );
}
