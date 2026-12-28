'use client';

import { useEffect, useRef } from 'react';

// Links inside this wrapper jump to a work scene or an entry on the page, opening
// the "Show more" list that holds an entry and marking where you landed.
export default function JumpLinks({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const go = (hash: string) => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target?.matches('.entry, .scene')) return false;
      const list = target.closest('details');
      if (list && !list.open) {
        // Open at once: scrolling to something still unfolding would miss it.
        list.classList.add('instant');
        list.open = true;
        requestAnimationFrame(() => requestAnimationFrame(() => list.classList.remove('instant')));
      }
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: still ? 'instant' : 'smooth', block: 'start' });
      target.focus({ preventScroll: true });
      document.querySelectorAll('.entry.landed').forEach((el) => el.classList.remove('landed'));
      void target.offsetWidth; // restart the highlight if it is the same entry
      target.classList.add('landed');
      return true;
    };

    const onClick = (event: MouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const hash = link?.getAttribute('href');
      if (!hash || !go(hash)) return;
      event.preventDefault();
      history.pushState(null, '', hash);
    };

    if (location.hash) go(location.hash);
    root.addEventListener('click', onClick);
    return () => root.removeEventListener('click', onClick);
  }, []);

  return <div ref={ref}>{children}</div>;
}
