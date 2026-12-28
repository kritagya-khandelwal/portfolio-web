'use client';

import { useEffect } from 'react';

// Follows the system theme until the visitor picks one here.
export default function ThemeToggle() {
  useEffect(() => {
    const system = matchMedia('(prefers-color-scheme: dark)');
    const sync = () => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem('theme');
      } catch {}
      const dark = saved === 'dark' || (saved !== 'light' && system.matches);
      document.documentElement.classList.toggle('dark', dark);
    };
    system.addEventListener('change', sync);
    window.addEventListener('storage', sync);
    return () => {
      system.removeEventListener('change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const toggle = () => {
    const dark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {}
  };

  // Both labels are rendered and CSS shows the right one, so the server and
  // browser always agree.
  return (
    <button type="button" onClick={toggle} className="theme-toggle">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
      </svg>
      <span className="to-dark">Dark</span>
      <span className="to-light">Light</span>
      <span className="sr-only"> theme</span>
    </button>
  );
}
