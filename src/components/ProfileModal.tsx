import React from 'react';
import { X, MapPin, Mail, Sparkles, ExternalLink, Download, Clock, ShieldCheck, Check } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenStartProject: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  onOpenStartProject
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md rounded-2xl bg-[#0b1016] border border-[#1e2a3b] shadow-2xl p-6 text-slate-100 flex flex-col gap-5">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#141b24] hover:bg-[#202b3a] text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Profile Avatar & Info */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-[#142314] border-2 border-[#ccff00] flex items-center justify-center text-xl font-extrabold text-[#ccff00]">
              MS
            </div>
            <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-[#ccff00] ring-2 ring-[#0b1016]" />
          </div>

          <div className="flex flex-col">
            <h3 className="text-lg font-bold text-white">
              {PERSONAL_INFO.name}
            </h3>
            <span className="text-xs text-[#ccff00] font-medium">
              {PERSONAL_INFO.title}
            </span>
            <span className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 text-slate-500" />
              {PERSONAL_INFO.location}
            </span>
          </div>
        </div>

        {/* Status indicator */}
        <div className="p-3 rounded-xl bg-[#111720] border border-[#1d2737] flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ccff00] animate-pulse" />
            <span className="text-slate-200 font-medium">Open to new contracts</span>
          </div>
          <span className="text-[10px] font-mono text-[#ccff00] font-bold">Q3 / Q4 2024</span>
        </div>

        {/* Core Stats */}
        <div className="grid grid-cols-2 gap-2.5 text-center">
          <div className="p-3 rounded-lg bg-[#0f151e] border border-[#1b2533]">
            <span className="text-lg font-bold text-[#ccff00]">15+ Years</span>
            <span className="block text-[10px] text-slate-400">Experience</span>
          </div>
          <div className="p-3 rounded-lg bg-[#0f151e] border border-[#1b2533]">
            <span className="text-lg font-bold text-[#ccff00]">95+ Apps</span>
            <span className="block text-[10px] text-slate-400">Delivered</span>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-2 text-xs">
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-lg bg-[#111720] hover:bg-[#1a2330] border border-[#1f2c3d] flex items-center justify-between transition-colors"
          >
            <span className="text-slate-300">LinkedIn Profile</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-lg bg-[#111720] hover:bg-[#1a2330] border border-[#1f2c3d] flex items-center justify-between transition-colors"
          >
            <span className="text-slate-300">GitHub Repositories</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
        </div>

        {/* Action button */}
        <button
          onClick={() => {
            onClose();
            onOpenStartProject();
          }}
          className="w-full py-3 rounded-lg bg-[#ccff00] hover:bg-[#b8e600] text-black font-extrabold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md"
        >
          Start A Project With Mangesh
        </button>
      </div>
    </div>
  );
};
