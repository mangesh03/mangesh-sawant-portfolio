import React from 'react';
import { X, CheckCircle2, ArrowUpRight, Sparkles, Layers, ShieldCheck } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenStartProject: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onOpenStartProject
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0b1016] border border-[#1e2a3b] shadow-2xl p-6 text-slate-100 flex flex-col gap-6">
        {/* Close Button */}
        <button
          id="close-project-detail-modal"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-[#141b24] hover:bg-[#202b3a] text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Hero Image */}
        <div className="relative aspect-[16/10] -mx-6 -mt-6 rounded-t-2xl overflow-hidden bg-[#080b0e]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1016] via-transparent to-transparent opacity-90" />
          <div className="absolute bottom-4 left-6">
            <span className="px-2.5 py-1 rounded-full bg-[#ccff00] text-black text-[10px] font-mono font-bold uppercase tracking-wider">
              {project.category}
            </span>
          </div>
        </div>

        {/* Title & Metadata */}
        <div>
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1">
            <span>Client: <strong className="text-white">{project.client}</strong></span>
            <span>Year: <strong className="text-white">{project.year}</strong></span>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">
            {project.title}
          </h2>
          <div className="text-xs font-mono text-[#ccff00] font-semibold mt-1">
            Role: {project.role}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-3 gap-2.5 p-3 rounded-xl bg-[#111720] border border-[#1c2738]">
          {project.metrics.map((m, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                {m.label}
              </span>
              <span className="text-base font-extrabold text-[#ccff00]">
                {m.value}
              </span>
            </div>
          ))}
        </div>

        {/* Overview & Architecture */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-mono font-bold text-[#ccff00] uppercase tracking-wider">
            PROJECT OVERVIEW
          </span>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            {project.longDescription}
          </p>
        </div>

        {/* Key Architectural Highlights */}
        <div className="flex flex-col gap-2.5">
          <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
            KEY IMPLEMENTATIONS
          </span>
          <ul className="flex flex-col gap-2">
            {project.features.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
            TECHNOLOGIES UTILIZED
          </span>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-md bg-[#131b26] border border-[#223043] text-slate-200 text-xs font-mono"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <button
            onClick={() => {
              onClose();
              onOpenStartProject();
            }}
            className="flex-1 py-3 px-4 rounded-lg bg-[#ccff00] hover:bg-[#b8e600] text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          >
            <span>Request Similar Solution</span>
          </button>
        </div>
      </div>
    </div>
  );
};
