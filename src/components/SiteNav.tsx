'use client';

import { useEffect, useRef, useState } from 'react';
import ThemeToggle from '@/components/ThemeToggle';
import { nav } from '@/lib/anchors';

// The bar that takes over once the navigation in the hero has scrolled away.
export default function SiteNav({ name }: { name: string }) {
  const list = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  const [current, setCurrent] = useState('');

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const hero = document.getElementById('hero-nav');
      setShown(!!hero && hero.getBoundingClientRect().bottom < 0);
      const line = window.innerHeight * 0.4;
      const passed = nav.filter(([, href]) => {
        const section = document.getElementById(href.slice(1));
        return section && section.getBoundingClientRect().top <= line;
      });
      setCurrent(passed.at(-1)?.[1] ?? '');
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(read);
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

  // On a phone the links scroll sideways: keep the current one in sight.
  useEffect(() => {
    const bar = list.current;
    const link = bar?.querySelector<HTMLElement>('[aria-current]');
    if (bar && link) bar.scrollLeft = link.offsetLeft - (bar.clientWidth - link.offsetWidth) / 2;
  }, [current]);

  return (
    <div className={`site-nav wrap ${shown ? 'shown' : ''}`} inert={!shown}>
      <a href="#top" className="font-semibold max-md:hidden">
        {name}
      </a>
      <nav ref={list} aria-label="Sections, always visible" className="site-nav-links">
        {nav.map(([label, href]) => (
          <a key={href} href={href} aria-current={current === href ? 'location' : undefined}>
            {label}
          </a>
        ))}
      </nav>
      <div className="max-md:hidden">
        <ThemeToggle />
      </div>
    </div>
  );
}
