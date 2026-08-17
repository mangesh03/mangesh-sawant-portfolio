import React, { useState } from 'react';
import { 
  Code2, 
  LayoutTemplate, 
  Gauge, 
  Layers, 
  DatabaseZap, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  Sparkles,
  Megaphone,
  TrendingUp
} from 'lucide-react';
import { SERVICES } from '../../data/portfolioData';
import { Service } from '../../types';

interface ServicesScreenProps {
  onSelectService: (service: Service) => void;
  onOpenStartProject: () => void;
}

export const ServicesScreen: React.FC<ServicesScreenProps> = ({
  onSelectService,
  onOpenStartProject
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'dev' | 'ads'>('all');

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-5 h-5 text-[#ccff00]" />;
      case 'LayoutTemplate':
        return <LayoutTemplate className="w-5 h-5 text-[#ccff00]" />;
      case 'Gauge':
        return <Gauge className="w-5 h-5 text-[#ccff00]" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-[#ccff00]" />;
      case 'DatabaseZap':
        return <DatabaseZap className="w-5 h-5 text-[#ccff00]" />;
      case 'Megaphone':
        return <Megaphone className="w-5 h-5 text-[#ccff00]" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5 text-[#ccff00]" />;
      default:
        return <Code2 className="w-5 h-5 text-[#ccff00]" />;
    }
  };

  const filteredServices = SERVICES.filter((s) => {
    if (activeFilter === 'ads') {
      return s.id === 'facebook-ads' || s.id === 'google-ads';
    }
    if (activeFilter === 'dev') {
      return s.id !== 'facebook-ads' && s.id !== 'google-ads';
    }
    return true;
  });

  return (
    <div className="flex flex-col gap-8 pb-20 w-full max-w-7xl mx-auto px-4 lg:px-8 pt-6 lg:pt-12 text-slate-100">
      {/* Header */}
      <div>
        <span className="text-xs font-mono font-bold tracking-widest text-[#ccff00] uppercase">
          CAPABILITIES & SERVICES
        </span>
        <h1 className="text-3xl font-extrabold text-white tracking-tight mt-1">
          Development & Paid Ads Services
        </h1>
        <p className="text-slate-300 text-sm mt-2 leading-relaxed">
          High-performance frontend engineering and ROI-driven paid advertising (Facebook & Google Ads) to build, launch, and scale your business.
        </p>

        {/* Quick Filter Pills */}
        <div className="flex items-center gap-2 mt-4">
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer ${
              activeFilter === 'all'
                ? 'bg-[#ccff00] text-black font-bold'
                : 'bg-[#111720] text-slate-300 border border-[#202c3d] hover:text-white'
            }`}
          >
            All Services ({SERVICES.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter('dev')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer ${
              activeFilter === 'dev'
                ? 'bg-[#ccff00] text-black font-bold'
                : 'bg-[#111720] text-slate-300 border border-[#202c3d] hover:text-white'
            }`}
          >
            Frontend & UI (5)
          </button>
          <button
            type="button"
            onClick={() => setActiveFilter('ads')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer ${
              activeFilter === 'ads'
                ? 'bg-[#ccff00] text-black font-bold'
                : 'bg-[#111720] text-slate-300 border border-[#202c3d] hover:text-white'
            }`}
          >
            Facebook & Google Ads (2)
          </button>
        </div>
      </div>

      {/* Services List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            id={`service-card-${service.id}`}
            className={`p-6 rounded-2xl bg-[#0c1117] border transition-all flex flex-col gap-5 relative overflow-hidden group ${
              service.popular
                ? 'border-[#ccff00]/40 shadow-[0_0_24px_-10px_rgba(204,255,0,0.2)]'
                : 'border-[#1b2533] hover:border-[#2b3a4e]'
            }`}
          >
            {service.popular && (
              <div className="absolute top-0 right-0 px-3 py-1 bg-[#ccff00] text-black text-[10px] font-extrabold tracking-wider uppercase rounded-bl-xl flex items-center gap-1">
                <Sparkles className="w-3 h-3 fill-black" />
                <span>Most Requested</span>
              </div>
            )}

            {/* Icon & Title */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#142314] border border-[#213f20] flex items-center justify-center shrink-0 group-hover:border-[#ccff00]/70 transition-colors">
                {getServiceIcon(service.iconName)}
              </div>
              <div className="flex-1 pr-14">
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {service.title}
                </h3>
                <p className="text-slate-300 text-xs mt-1 leading-relaxed">
                  {service.shortDesc}
                </p>
              </div>
            </div>

            {/* Timeline Meta */}
            <div className="py-3 border-y border-[#18212d] text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <Clock className="w-4 h-4 text-slate-400" />
                <span>Timeline: <strong className="text-white">{service.estimatedTimeline}</strong></span>
              </div>
            </div>

            {/* Deliverables */}
            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider font-semibold">
                WHAT'S INCLUDED:
              </span>
              <ul className="flex flex-col gap-2">
                {service.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Badges */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {service.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-[#121922] border border-[#212d3e] text-slate-300 text-[11px] font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action button */}
            <button
              onClick={() => {
                onSelectService(service);
                onOpenStartProject();
              }}
              className="w-full mt-2 py-3 px-4 rounded-lg bg-[#121922] hover:bg-[#ccff00] text-white hover:text-black font-bold text-xs uppercase tracking-wider border border-[#232f42] hover:border-[#ccff00] flex items-center justify-center gap-2 transition-all cursor-pointer group-hover:bg-[#ccff00] group-hover:text-black"
            >
              <span>Inquire For This Service</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Custom Requirement Banner */}
      <div className="rounded-xl bg-[#0e141c] border border-[#1e2938] p-6 text-center flex flex-col items-center gap-3">
        <h3 className="text-lg font-bold text-white">
          Need a Custom Solution?
        </h3>
        <p className="text-slate-300 text-xs max-w-sm">
          Have an enterprise codebase or unique requirements? Let's tailor a bespoke agreement.
        </p>
        <button
          onClick={onOpenStartProject}
          className="mt-1 px-5 py-2.5 rounded-md bg-[#ccff00] hover:bg-[#b8e600] text-black text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
        >
          Discuss Custom Project
        </button>
      </div>
    </div>
  );
};

