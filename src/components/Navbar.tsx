import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

const NAV_ITEMS = [
  { label: 'Open source', href: '#open-source' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#systems' },
  { label: 'Game', href: '#game' },
  { label: 'Competitive', href: '#competitive' },
  { label: 'Blog', href: '#blogs' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${window.scrollY / max})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/70 backdrop-blur-md">
      <div ref={progressRef} className="progress" aria-hidden="true" />
      <div className="shell flex h-14 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 text-base font-medium leading-none text-fg">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[linear-gradient(135deg,var(--color-accent),var(--color-pink),var(--color-violet))] font-mono text-xs font-medium text-deep">
            DS
          </span>
          <span>Dhruv Shaswat</span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Sections">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm leading-5 text-fg2 transition-colors duration-150 ease-out hover:text-fg"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="hidden h-8 items-center gap-2 rounded-lg px-2 text-sm leading-5 text-fg2 transition-colors duration-150 ease-out hover:text-fg sm:flex"
            aria-label="Open command palette"
          >
            <span>Search</span>
            <span className="flex items-center gap-1">
              <kbd className="kbd">Ctrl</kbd>
              <kbd className="kbd">K</kbd>
            </span>
          </button>

          <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-primary">
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-fg2 lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-line bg-page lg:hidden" aria-label="Sections">
          <div className="shell flex flex-col py-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center text-[15px] leading-5 text-fg2"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
