import React, { useState } from 'react';
import { ArrowRight, Rocket, Zap, MonitorSmartphone, Boxes, Check, Copy, ExternalLink, Sparkles } from 'lucide-react';
import { ADVANTAGES, PERSONAL_INFO, TECH_PILLS, WORK_PROCESS } from '../../data/portfolioData';
import { TabType } from '../../types';

interface HomeScreenProps {
  onNavigateTab: (tab: TabType) => void;
  onOpenStartProject: () => void;
  onOpenContact: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onNavigateTab,
  onOpenStartProject,
  onOpenContact
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const getAdvantageIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return <Zap className="w-5 h-5 text-[#ccff00]" />;
      case 'MonitorSmartphone':
        return <MonitorSmartphone className="w-5 h-5 text-[#ccff00]" />;
      case 'Boxes':
        return <Boxes className="w-5 h-5 text-[#ccff00]" />;
      default:
        return <Zap className="w-5 h-5 text-[#ccff00]" />;
    }
  };

  return (
    <div className="flex flex-col gap-6 lg:gap-8 pb-20 w-full max-w-7xl mx-auto px-4 lg:px-8 pt-6 lg:pt-8 text-slate-100">
      {/* 1. Hero Section - 2 Column Layout on Desktop */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-start">
        {/* Left Column: Content */}
        <div className="flex flex-col gap-5">
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111720] border border-[#212c3b] w-fit">
            <span className="w-2 h-2 rounded-full bg-[#ccff00] animate-pulse shadow-[0_0_8px_#ccff00]" />
            <span className="text-xs font-mono font-medium text-slate-300 tracking-tight">
              {PERSONAL_INFO.availability}
            </span>
          </div>

          {/* Hero Title */}
          <h1 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-[1.1]">
            {PERSONAL_INFO.title} <span className="text-[#ccff00]">{PERSONAL_INFO.tagline}</span>
          </h1>

          {/* Hero Description */}
          <p className="text-slate-300 text-sm lg:text-base leading-relaxed font-normal max-w-lg">
            {PERSONAL_INFO.heroBio}
          </p>

          {/* CTA Buttons - Side by side on desktop */}
          <div className="flex flex-col lg:flex-row gap-2 lg:gap-3 pt-2">
            <button
              id="hero-start-project-btn"
              onClick={onOpenStartProject}
              className="flex-1 lg:flex-initial py-3 px-5 lg:py-2.5 lg:px-5 rounded-md bg-[#ccff00] hover:bg-[#bbf000] active:scale-[0.99] text-black font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_-6px_rgba(204,255,0,0.3)] cursor-pointer"
            >
              <span>START A PROJECT</span>
              <ArrowRight className="w-3 h-3 stroke-[2.5]" />
            </button>

            <button
              id="hero-view-work-btn"
              onClick={() => onNavigateTab('work')}
              className="flex-1 lg:flex-initial py-3 px-5 lg:py-2.5 lg:px-5 rounded-md bg-[#0e141c] hover:bg-[#151e2a] active:scale-[0.99] border border-[#222d3d] text-white font-extrabold text-xs tracking-wider uppercase flex items-center justify-center transition-all cursor-pointer"
            >
              <span>VIEW MY WORK</span>
            </button>
          </div>

          {/* Tech Stack Pills */}
          <div className="pt-2">
            <div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-4 gap-1.5">
              {TECH_PILLS.slice(0, 8).map((pill) => (
                <span
                  key={pill}
                  className="px-2.5 py-1 rounded-md bg-[#0d1218] border border-[#1d2735] text-slate-300 text-[10px] lg:text-xs font-mono font-medium hover:border-[#ccff00]/40 transition-colors text-center"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Workspace Image */}
        <div className="relative rounded-2xl overflow-hidden border border-[#1d2735] bg-[#0c1015] aspect-video lg:aspect-[4/3] group shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop"
            alt="Mangesh Sawant Developer Workspace setup with laptop, code dashboard, keyboard and plants"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-100"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080b0e] via-transparent to-transparent opacity-50 pointer-events-none" />
          <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/10 text-[11px] font-mono text-slate-300 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00]" />
            <span>Dev Environment</span>
          </div>
        </div>
      </section>

      {/* 2. Advantage Section: Why Work With Me */}
      <section className="flex flex-col gap-3 lg:gap-4">
        <div>
          <span className="text-xs font-mono font-bold tracking-widest text-[#ccff00] uppercase">
            ADVANTAGE
          </span>
          <h2 className="text-xl lg:text-2xl font-extrabold text-white tracking-tight mt-1">
            Why Work With Me
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 lg:gap-3">
          {ADVANTAGES.map((adv) => (
            <div
              key={adv.id}
              id={`advantage-card-${adv.id}`}
              className="p-3.5 lg:p-4 rounded-lg bg-[#0c1117] border border-[#1c2634] hover:border-[#2b3a4e] transition-all flex flex-col gap-2 group"
            >
              {/* Icon Container */}
              <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-lg bg-[#142314] border border-[#213f20] flex items-center justify-center group-hover:border-[#ccff00]/60 transition-colors">
                {getAdvantageIcon(adv.iconName)}
              </div>

              {/* Advantage Content */}
              <div>
                <h3 className="text-sm lg:text-base font-bold text-white tracking-tight">
                  {adv.title}
                </h3>
                <p className="text-slate-300 text-xs leading-relaxed mt-1">
                  {adv.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Methodology Section: Work Process */}
      <section className="flex flex-col gap-3 lg:gap-4">
        <div>
          <span className="text-xs font-mono font-bold tracking-widest text-[#ccff00] uppercase">
            METHODOLOGY
          </span>
          <h2 className="text-xl lg:text-2xl font-extrabold text-white tracking-tight mt-1">
            Work Process
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
          {WORK_PROCESS.map((proc) => (
            <div key={proc.stepNumber} className="flex items-start gap-3">
              {/* Step Number Pill */}
              <div className="shrink-0 w-7 h-7 lg:w-8 lg:h-8 rounded-lg bg-[#111720] border border-[#263548] flex items-center justify-center text-[#ccff00] font-mono text-[10px] lg:text-xs font-bold shadow-inner">
                {proc.stepNumber}
              </div>

              {/* Step Details */}
              <div className="flex-1 flex flex-col gap-0.5 pt-0.5">
                <h3 className="text-sm lg:text-base font-bold text-white tracking-tight">
                  {proc.title}
                </h3>
                <p className="text-slate-300 text-xs leading-relaxed">
                  {proc.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Ready to build something amazing CTA Box */}
      <section className="rounded-2xl bg-gradient-to-r from-[#0e141c] to-[#151e2a] border border-[#202c3c] p-6 lg:p-8 flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-6 shadow-2xl">
        <div className="flex-1 text-center lg:text-left">
          <h2 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight mb-2">
            Ready to build something amazing?
          </h2>
          <p className="text-slate-300 text-xs lg:text-sm leading-relaxed">
            Let's discuss your project requirements and see how I can help bring your vision to life.
          </p>
        </div>

        <button
          id="cta-start-project-btn"
          onClick={onOpenStartProject}
          className="shrink-0 py-2.5 px-6 lg:py-2 lg:px-6 rounded-lg bg-[#ccff00] hover:bg-[#bbf000] active:scale-[0.99] text-black font-extrabold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_-4px_rgba(204,255,0,0.35)] cursor-pointer whitespace-nowrap"
        >
          <span>START A PROJECT</span>
          <Rocket className="w-3.5 h-3.5 text-black fill-black" />
        </button>
      </section>

      {/* 5. Footer */}
      <footer className="pt-6 lg:pt-8 border-t border-[#161f2c] flex flex-col gap-4 lg:gap-6">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {/* Brand Column */}
          <div className="flex flex-col gap-1">
            <h3 className="text-base lg:text-lg font-extrabold text-white tracking-tight">
              {PERSONAL_INFO.name}
            </h3>
            <p className="text-[11px] lg:text-xs text-slate-400">
              Senior UI & Frontend Developer
            </p>
          </div>

          {/* Socials Column */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] lg:text-[11px] font-mono text-slate-500 uppercase tracking-wider font-semibold">
              SOCIALS
            </span>
            <div className="flex flex-col gap-1">
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-[#ccff00] transition-colors flex items-center gap-1 w-fit text-xs lg:text-sm"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-2.5 h-2.5 lg:w-3 lg:h-3" />
              </a>
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-[#ccff00] transition-colors flex items-center gap-1 w-fit text-xs lg:text-sm"
              >
                <span>GitHub</span>
                <ExternalLink className="w-2.5 h-2.5 lg:w-3 lg:h-3" />
              </a>
              <a
                href={PERSONAL_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-[#ccff00] transition-colors flex items-center gap-1 w-fit text-xs lg:text-sm"
              >
                <span>WhatsApp</span>
                <ExternalLink className="w-2.5 h-2.5 lg:w-3 lg:h-3" />
              </a>
            </div>
          </div>

          {/* Contact Column */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] lg:text-[11px] font-mono text-slate-500 uppercase tracking-wider font-semibold">
              CONTACT
            </span>
            <div className="flex flex-col gap-1">
              <button
                onClick={handleCopyEmail}
                className="text-slate-300 hover:text-[#ccff00] transition-colors text-left flex items-center gap-1 group cursor-pointer text-xs lg:text-sm"
              >
                <span className="truncate">{PERSONAL_INFO.email}</span>
                {copiedEmail ? (
                  <Check className="w-2.5 h-2.5 lg:w-3 lg:h-3 text-[#ccff00] shrink-0" />
                ) : (
                  <Copy className="w-2.5 h-2.5 lg:w-3 lg:h-3 text-slate-500 group-hover:text-[#ccff00] shrink-0" />
                )}
              </button>
              <span className="text-slate-400 font-normal text-xs lg:text-sm">
                {PERSONAL_INFO.location}
              </span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="flex flex-col gap-2 hidden lg:flex">
            <span className="text-[10px] lg:text-[11px] font-mono text-slate-500 uppercase tracking-wider font-semibold">
              QUICK LINKS
            </span>
            <div className="flex flex-col gap-1">
              <button
                onClick={() => onNavigateTab('services')}
                className="text-slate-300 hover:text-[#ccff00] transition-colors text-left text-xs lg:text-sm"
              >
                Services
              </button>
              <button
                onClick={() => onNavigateTab('work')}
                className="text-slate-300 hover:text-[#ccff00] transition-colors text-left text-xs lg:text-sm"
              >
                Portfolio
              </button>
              <button
                onClick={() => onNavigateTab('about')}
                className="text-slate-300 hover:text-[#ccff00] transition-colors text-left text-xs lg:text-sm"
              >
                About
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-3 lg:pt-4 border-t border-[#161f2c] text-center text-[10px] font-mono text-slate-500 tracking-wider">
          © 2024 MANGESH SAWANT. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </div>
  );
};
