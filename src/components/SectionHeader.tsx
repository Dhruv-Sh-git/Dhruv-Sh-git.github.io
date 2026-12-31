import type { ReactNode } from 'react';

interface SectionHeaderProps {
  title: string;
  lede?: ReactNode;
  aside?: ReactNode;
}

export function SectionHeader({ title, lede, aside }: SectionHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h2 className="h-section">{title}</h2>
        {lede && <p className="lede">{lede}</p>}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  );
}
