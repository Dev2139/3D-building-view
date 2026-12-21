import React from 'react';
import { PanelLeftClose, PanelRightClose } from 'lucide-react';

interface DesktopSidebarProps {
  side: 'left' | 'right';
  isOpen: boolean;
  title: string;
  subtitle: string;
  onClose: () => void;
  children: React.ReactNode;
}

export const DesktopSidebar: React.FC<DesktopSidebarProps> = ({
  side,
  isOpen,
  title,
  subtitle,
  onClose,
  children,
}) => {
  const isLeft = side === 'left';

  const expandedWidth = isLeft
    ? 'clamp(248px, 19vw, 288px)'
    : 'clamp(276px, 21vw, 320px)';

  return (
    <aside
      aria-label={title}
      aria-hidden={!isOpen}
      style={{ width: isOpen ? expandedWidth : '0px' }}
      className={`hidden xl:flex shrink-0 flex-col bg-white/95 backdrop-blur-md transition-[width,opacity] duration-200 ease-out overflow-hidden ${
        isOpen
          ? `${isLeft ? 'border-r' : 'border-l'} border-stone-200/80 opacity-100`
          : 'border-transparent opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex h-full min-h-0 w-full flex-col">
        <div className="flex shrink-0 items-center justify-between border-b border-stone-200/70 px-4 py-3">
          <div className="min-w-0">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              {title}
            </h2>
            <p className="text-[11px] text-stone-400">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Collapse ${title} sidebar`}
            title={`Collapse ${title}`}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-stone-400 transition hover:bg-stone-100 hover:text-stone-700"
          >
            {isLeft ? (
              <PanelLeftClose className="h-4 w-4" />
            ) : (
              <PanelRightClose className="h-4 w-4" />
            )}
          </button>
        </div>
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      </div>
    </aside>
  );
};
