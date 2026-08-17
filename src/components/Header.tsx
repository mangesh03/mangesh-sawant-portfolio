import React from 'react';
import { User, Code2, Sparkles, CheckCircle2 } from 'lucide-react';
import { TabType } from '../types';

interface HeaderProps {
  activeTab: TabType;
  onOpenProfile: () => void;
  onOpenStartProject: () => void;
  onChangeTab: (tab: TabType) => void;
}

const TAB_TITLES: Record<TabType, string> = {
  home: 'Home',
  services: 'Services',
  work: 'Featured Work',
  about: 'About Me',
  contact: 'Contact'
};

export const Header: React.FC<HeaderProps> = ({ activeTab, onOpenProfile, onOpenStartProject, onChangeTab }) => {
  // Desktop navigation items
  const desktopNavItems: { label: string; id: TabType }[] = [
    { label: 'Home', id: 'home' },
    { label: 'Services', id: 'services' },
    { label: 'Work', id: 'work' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#080b0e]/90 backdrop-blur-md border-b border-[#141b24] transition-all">
      {/* Mobile Header */}
      <div className="lg:hidden max-w-xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Left: Code badge + title */}
        <div className="flex items-center gap-2.5">
          <div 
            id="header-code-logo"
            className="w-8 h-8 rounded-lg bg-[#111720] border border-[#222d3d] flex items-center justify-center text-[#ccff00] font-mono text-sm font-semibold tracking-tighter shadow-inner"
          >
            &lt;/&gt;
          </div>
          <span className="font-semibold text-base text-white tracking-tight">
            {TAB_TITLES[activeTab]}
          </span>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <button
            id="header-hire-btn"
            onClick={onOpenStartProject}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#ccff00] text-black hover:bg-[#b8e600] active:scale-95 transition-all shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Hire Me</span>
          </button>

          <button
            id="header-profile-btn"
            onClick={onOpenProfile}
            aria-label="Open Profile & Quick Info"
            className="relative w-9 h-9 rounded-full bg-[#111720] hover:bg-[#1a2330] border border-[#222d3d] flex items-center justify-center text-slate-300 hover:text-white transition-all active:scale-95 group"
          >
            <User className="w-4 h-4 text-slate-300 group-hover:text-white" />
            <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-[#ccff00] ring-2 ring-[#080b0e]" />
          </button>
        </div>
      </div>

      {/* Desktop Header */}
      <div className="hidden lg:block">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          {/* Left: Logo */}
          <div className="flex items-center gap-3">
            <div 
              id="header-code-logo-desktop"
              className="w-10 h-10 rounded-lg bg-[#111720] border border-[#222d3d] flex items-center justify-center text-[#ccff00] font-mono text-base font-semibold tracking-tighter shadow-inner"
            >
              &lt;/&gt;
            </div>
            <span className="font-bold text-lg text-white tracking-tight">MS</span>
          </div>

          {/* Center: Navigation */}
          <nav className="flex items-center gap-1">
            {desktopNavItems.map((item) => (
              <button
                key={item.id}
                id={`nav-desktop-${item.id}`}
                onClick={() => onChangeTab(item.id)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === item.id
                    ? 'bg-[#ccff00] text-black'
                    : 'text-slate-300 hover:text-white hover:bg-[#111720]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-3">
            <button
              id="header-hire-btn-desktop"
              onClick={onOpenStartProject}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wider bg-[#ccff00] text-black hover:bg-[#b8e600] active:scale-95 transition-all shadow-sm"
            >
              <Sparkles className="w-4 h-4" />
              <span>Hire Me</span>
            </button>

            <button
              id="header-profile-btn-desktop"
              onClick={onOpenProfile}
              aria-label="Open Profile & Quick Info"
              className="relative w-10 h-10 rounded-full bg-[#111720] hover:bg-[#1a2330] border border-[#222d3d] flex items-center justify-center text-slate-300 hover:text-white transition-all active:scale-95 group"
            >
              <User className="w-4.5 h-4.5 text-slate-300 group-hover:text-white" />
              <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-[#ccff00] ring-2 ring-[#080b0e]" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
