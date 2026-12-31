import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, CornerDownRight, ExternalLink, FileText, Search } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  category: string;
  action: () => void;
  hint?: string;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setCopiedEmail(false);
    }
  }, [open]);

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: 'nav-oss',
        label: 'Open source',
        category: 'Navigation',
        hint: '#open-source',
        action: () => {
          document.getElementById('open-source')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-exp',
        label: 'Experience',
        category: 'Navigation',
        hint: '#experience',
        action: () => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-sys',
        label: 'Projects and AgentflowAI',
        category: 'Navigation',
        hint: '#systems',
        action: () => {
          document.getElementById('systems')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-game',
        label: 'Play the gateway router game',
        category: 'Navigation',
        hint: '#game',
        action: () => {
          document.getElementById('game')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-comp',
        label: 'Competitive programming',
        category: 'Navigation',
        hint: '#competitive',
        action: () => {
          document.getElementById('competitive')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-blogs',
        label: 'Engineering blog',
        category: 'Navigation',
        hint: '#blogs',
        action: () => {
          document.getElementById('blogs')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'copy-email',
        label: `Copy email ${PROFILE.email}`,
        category: 'Contact',
        hint: 'Copy',
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          setCopiedEmail(true);
          setTimeout(() => onClose(), 650);
        },
      },
      {
        id: 'open-resume',
        label: 'Open resume',
        category: 'Links',
        hint: 'PDF',
        action: () => {
          window.open(PROFILE.resumeUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-github',
        label: 'GitHub profile',
        category: 'Links',
        hint: 'github.com',
        action: () => {
          window.open(PROFILE.links.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-linkedin',
        label: 'LinkedIn profile',
        category: 'Links',
        hint: 'linkedin.com',
        action: () => {
          window.open(PROFILE.links.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-agentflow',
        label: 'AgentflowAI live app',
        category: 'Links',
        hint: 'Live',
        action: () => {
          window.open(PROFILE.links.agentflow, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ],
    [onClose]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-deep/80 px-4 pt-24" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="w-full max-w-lg animate-rise overflow-hidden rounded-2xl border border-line2 bg-card shadow-[0_16px_48px_rgb(7_8_13/0.7)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex h-12 items-center gap-3 border-b border-line px-4">
          <Search className="h-4 w-4 shrink-0 text-fg3" strokeWidth={1.5} />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') filtered[0]?.action();
            }}
            placeholder="Search"
            aria-label="Search commands"
            className="h-full w-full bg-transparent text-[15px] leading-5 text-fg placeholder:text-fg3 focus:outline-none"
          />
          <kbd className="kbd">Esc</kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-sm leading-5 text-fg3">No matching commands</div>
          ) : (
            filtered.map((item) => {
              const Icon =
                item.id === 'copy-email'
                  ? copiedEmail
                    ? Check
                    : Copy
                  : item.id === 'open-resume'
                    ? FileText
                    : item.category === 'Links'
                      ? ExternalLink
                      : CornerDownRight;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  className="flex h-10 w-full items-center justify-between gap-3 rounded-lg px-3 text-left text-sm leading-5 text-fg2 transition-colors duration-150 ease-out hover:bg-raised hover:text-fg focus-visible:bg-raised focus-visible:text-fg"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0 text-fg3" strokeWidth={1.5} />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.hint && <span className="meta shrink-0">{item.hint}</span>}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
