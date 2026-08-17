import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, Sparkles, Filter } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import { Project } from '../../types';

interface WorkScreenProps {
  onSelectProject: (project: Project) => void;
  onOpenStartProject: () => void;
}

const CATEGORIES = ['All', 'Dashboards', 'E-Commerce', 'Web Apps', 'Mobile UI'] as const;

export const WorkScreen: React.FC<WorkScreenProps> = ({
  onSelectProject,
  onOpenStartProject
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="flex flex-col gap-8 pb-20 w-full max-w-7xl mx-auto px-4 lg:px-8 pt-6 lg:pt-12 text-slate-100">
      {/* Header */}
      <div>
        <span className="text-xs font-mono font-bold tracking-widest text-[#ccff00] uppercase">
          SELECTED CASE STUDIES
        </span>
        <h1 className="text-3xl font-extrabold text-white tracking-tight mt-1">
          Featured Projects
        </h1>
        <p className="text-slate-300 text-sm mt-2 leading-relaxed">
          A curated collection of production web applications, enterprise dashboards, and digital experiences delivered for global clients.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-tight transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#ccff00] text-black shadow-sm font-bold'
                  : 'bg-[#0f151d] text-slate-400 border border-[#1e2837] hover:text-white hover:border-slate-600'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            id={`project-card-${project.id}`}
            onClick={() => onSelectProject(project)}
            className="group rounded-2xl bg-[#0c1117] border border-[#1b2533] hover:border-[#ccff00]/50 transition-all overflow-hidden cursor-pointer shadow-lg flex flex-col"
          >
            {/* Image Preview Container */}
            <div className="relative aspect-[16/10] overflow-hidden bg-[#0a0e13]">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-90 group-hover:brightness-100"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c1117] via-transparent to-transparent opacity-80" />

              {/* Category pill */}
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-[10px] font-mono text-slate-200 uppercase tracking-wider">
                {project.category}
              </div>

              {/* View case study hover hint */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#ccff00] text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </div>
            </div>

            {/* Content Details */}
            <div className="p-5 flex flex-col gap-4">
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1">
                  <span>{project.client}</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-[#ccff00] transition-colors flex items-center justify-between">
                  <span>{project.title}</span>
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Highlight Metrics */}
              <div className="grid grid-cols-3 gap-2 py-2.5 px-3 rounded-lg bg-[#111720] border border-[#1c2634]">
                {project.metrics.map((m, idx) => (
                  <div key={idx} className="flex flex-col">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                      {m.label}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#ccff00]">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded bg-[#131a24] border border-[#212c3b] text-[11px] font-mono text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 4 && (
                  <span className="px-2 py-0.5 rounded bg-[#131a24] border border-[#212c3b] text-[11px] font-mono text-slate-400">
                    +{project.tags.length - 4} more
                  </span>
                )}
              </div>

              <div className="pt-2 text-xs font-semibold text-[#ccff00] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                <span>View Full Case Study & Tech Architecture</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Box */}
      <div className="rounded-xl bg-[#0e141c] border border-[#1e2938] p-6 text-center flex flex-col items-center gap-3">
        <h3 className="text-lg font-bold text-white">
          Have a Project in Mind?
        </h3>
        <p className="text-slate-300 text-xs max-w-sm">
          Let's build a fast, scalable frontend tailored to your specific product roadmap.
        </p>
        <button
          onClick={onOpenStartProject}
          className="mt-1 px-5 py-2.5 rounded-md bg-[#ccff00] hover:bg-[#b8e600] text-black text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
        >
          Start A Project
        </button>
      </div>
    </div>
  );
};
