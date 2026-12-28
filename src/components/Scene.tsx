'use client';

import { useEffect, useRef } from 'react';

// A pinned section. Scrolling through it moves --p from 0 to 1, and the figure
// inside is drawn entirely from that value, so it plays forwards and backwards.
// Without JavaScript or with reduced motion, --p stays at 1: the finished figure.
export default function Scene({
  id,
  text,
  figure,
}: {
  id: string;
  text: React.ReactNode;
  figure: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    let shown = -1;
    const count = el.querySelector<SVGTextElement>('[data-from]');

    const step = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const view = window.innerHeight;
      // Starts as the section fills most of the screen, ends with time to read.
      const raw = (view * 0.35 - box.top) / (box.height - view * 0.95);
      const goal = Math.min(1, Math.max(0, raw));
      const next = shown < 0 || Math.abs(goal - shown) < 0.001 ? goal : shown + (goal - shown) * 0.16;
      if (next !== shown) {
        shown = next;
        el.style.setProperty('--p', shown.toFixed(4));
        if (count) {
          const { from, to, start, length } = count.dataset;
          const t = Math.min(1, Math.max(0, (shown - Number(start)) / Number(length)));
          count.textContent = `${Math.round(Number(from) + (Number(to) - Number(from)) * t)}ms`;
        }
      }
      if (shown !== goal) queue();
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };

    queue();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);

  return (
    <section ref={ref} id={id} tabIndex={-1} className="scene">
      <div className="scene-pin wrap">
        <div className="scene-text">{text}</div>
        <div className="scene-figure">{figure}</div>
      </div>
    </section>
  );
}
