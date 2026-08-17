import React from 'react';
import { Home, Compass, Briefcase, CircleUser, Send } from 'lucide-react';
import { TabType } from '../types';

interface BottomNavProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
}

interface NavItem {
  id: TabType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'HOME', icon: Home },
  { id: 'services', label: 'SERVICES', icon: Compass },
  { id: 'work', label: 'WORK', icon: Briefcase },
  { id: 'about', label: 'ABOUT', icon: CircleUser },
  { id: 'contact', label: 'CONTACT', icon: Send },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onChangeTab }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#080b0e]/95 backdrop-blur-lg border-t border-[#161d26] pb-safe">
      <div className="max-w-xl mx-auto px-2 flex items-center justify-around h-16">
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              id={`nav-tab-${item.id}`}
              onClick={() => {
                onChangeTab(item.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex-1 flex flex-col items-center justify-center py-1 transition-all duration-200 relative group select-none ${
                isActive ? 'text-[#ccff00]' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {/* Active subtle pill glow indicator at the top */}
              {isActive && (
                <div className="absolute top-0 w-8 h-0.5 bg-[#ccff00] rounded-full shadow-[0_0_8px_#ccff00]" />
              )}

              <div className="relative">
                <Icon
                  className={`w-5 h-5 transition-transform duration-200 ${
                    isActive ? 'scale-110 stroke-[2.2]' : 'stroke-[1.7] group-hover:scale-105'
                  }`}
                />
              </div>

              <span
                className={`text-[10px] tracking-wider font-semibold mt-1 transition-all ${
                  isActive ? 'text-[#ccff00] font-bold' : 'text-slate-400'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
