import React from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  MapPin, 
  Mail, 
  Sparkles, 
  Download, 
  Quote, 
  CheckCircle2, 
  Terminal,
  Calendar
} from 'lucide-react';
import { EXPERIENCES, PERSONAL_INFO, SKILL_CATEGORIES, TESTIMONIALS } from '../../data/portfolioData';

interface AboutScreenProps {
  onOpenStartProject: () => void;
  onOpenContact: () => void;
}

export const AboutScreen: React.FC<AboutScreenProps> = ({
  onOpenStartProject,
  onOpenContact
}) => {
  const handleDownloadResume = () => {
    // Generate an authentic printable summary or trigger simulated download
    const element = document.createElement('a');
    const resumeContent = `MANGESH SAWANT — Senior UI & Frontend Developer
Location: Mumbai, IN | Email: hi@mangesh.dev | Experience: 15+ Years

SUMMARY:
Senior UI & Frontend Developer with 15+ years of experience architecting high-performance web applications, responsive user interfaces, and scalable design systems.

CORE COMPETENCIES:
• Frontend: React 19, Next.js, TypeScript, JavaScript (ES6+), HTML5, CSS3/SCSS, Tailwind CSS
• State & APIs: Zustand, Redux Toolkit, REST APIs, GraphQL, TanStack Query
• Architecture: Design Systems, Micro-frontends, Web Performance Optimization, Core Web Vitals, WCAG AA Accessibility

EXPERIENCE HIGHLIGHTS:
• Lead UI & Frontend Consultant (2019 - Present) — Delivered 40+ production web apps with 99.8% satisfaction.
• Senior Frontend Architect @ TechMatrix (2015 - 2019) — Re-architected core banking portals.
• UI/UX Developer @ PixelCraft (2010 - 2015) — Built 50+ brand websites with rich animations.
`;
    const file = new Blob([resumeContent], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'Mangesh_Sawant_Senior_Frontend_CV.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="flex flex-col gap-10 pb-20 w-full max-w-7xl mx-auto px-4 lg:px-8 pt-6 lg:pt-12 text-slate-100">
      {/* Header & Bio Summary */}
      <div className="flex flex-col gap-4">
        <div>
          <span className="text-xs font-mono font-bold tracking-widest text-[#ccff00] uppercase">
            ABOUT THE DEVELOPER
          </span>
          <h1 className="text-3xl font-extrabold text-white tracking-tight mt-1">
            Mangesh Sawant
          </h1>
          <p className="text-[#ccff00] text-sm font-semibold mt-0.5">
            Senior UI & Frontend Developer · 15+ Years in Mumbai, IN
          </p>
        </div>

        <p className="text-slate-300 text-sm leading-relaxed">
          Over the past 15+ years, I have seen the web evolve from simple static pages to complex, reactive web applications. Throughout this journey, my core philosophy has remained unchanged: <strong>deliver uncompromising performance, elegant design fidelity, and accessible user experiences</strong>.
        </p>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {PERSONAL_INFO.stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-[#0c1117] border border-[#1b2533] flex flex-col"
            >
              <span className="text-xl sm:text-2xl font-extrabold text-[#ccff00]">
                {stat.value}
              </span>
              <span className="text-xs text-slate-400 font-medium mt-0.5">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Action button */}
        <div className="flex gap-2.5 pt-1">
          {/* <button
            onClick={handleDownloadResume}
            className=" py-3 px-4 rounded-lg bg-[#111822] hover:bg-[#1a2434] border border-[#223044] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#ccff00]" />
            <span>Download Resume</span>
          </button> */}

          <button
            onClick={onOpenContact}
            className="py-3 px-4 rounded-lg bg-[#ccff00] hover:bg-[#b8e600] text-black text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>Get in Touch</span>
          </button>
        </div>
      </div>

      {/* Experience Timeline */}
      <section className="flex flex-col gap-5">
        <div>
          <span className="text-xs font-mono font-bold tracking-widest text-[#ccff00] uppercase">
            CAREER MILESTONES
          </span>
          <h2 className="text-2xl font-extrabold text-white tracking-tight mt-1">
            Work Experience
          </h2>
        </div>

        <div className="relative pl-6 border-l border-[#1f2c3d] flex flex-col gap-8">
          {EXPERIENCES.map((exp, idx) => (
            <div key={idx} className="relative flex flex-col gap-2">
              {/* Timeline Dot */}
              <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#080b0e] border-2 border-[#ccff00]" />

              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-xs font-mono font-bold text-[#ccff00]">
                  {exp.period}
                </span>
                <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {exp.location}
                </span>
              </div>

              <h3 className="text-base font-bold text-white tracking-tight">
                {exp.role} <span className="text-slate-400 font-normal">at {exp.company}</span>
              </h3>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                {exp.description}
              </p>

              {/* Highlights */}
              <ul className="flex flex-col gap-1.5 mt-1">
                {exp.highlights.map((h, hIdx) => (
                  <li key={hIdx} className="text-xs text-slate-300 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00] shrink-0 mt-1.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5 mt-2">
                {exp.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded bg-[#101721] border border-[#1e2a3b] text-[11px] font-mono text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Skill Matrix */}
      <section className="flex flex-col gap-5">
        <div>
          <span className="text-xs font-mono font-bold tracking-widest text-[#ccff00] uppercase">
            COMPETENCY MATRIX
          </span>
          <h2 className="text-2xl font-extrabold text-white tracking-tight mt-1">
            Skills & Expertise
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div key={idx} className="p-5 rounded-xl bg-[#0c1117] border border-[#1b2533] flex flex-col gap-4">
              <h3 className="text-sm font-bold text-white tracking-wider uppercase font-mono text-[#ccff00]">
                {cat.category}
              </h3>

              <div className="flex flex-col gap-3">
                {cat.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-200">{skill.name}</span>
                      <span className="font-mono text-slate-400 text-[11px]">{skill.experience}</span>
                    </div>
                    {/* Progress Bar */}
                    <div className="w-full h-1.5 rounded-full bg-[#151e2a] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#ccff00] transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="flex flex-col gap-5">
        <div>
          <span className="text-xs font-mono font-bold tracking-widest text-[#ccff00] uppercase">
            ENDORSEMENTS
          </span>
          <h2 className="text-2xl font-extrabold text-white tracking-tight mt-1">
            Client Testimonials
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className="p-5 rounded-xl bg-[#0c1117] border border-[#1b2533] flex flex-col gap-3 relative"
            >
              <Quote className="w-6 h-6 text-[#ccff00]/20 absolute top-4 right-4" />
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed italic">
                "{test.quote}"
              </p>

              <div className="flex items-center gap-3 pt-2 border-t border-[#16202c]">
                <img
                  src={test.avatar}
                  alt={test.author}
                  className="w-10 h-10 rounded-full object-cover border border-[#212d3e]"
                />
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-white">
                    {test.author}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {test.role} · {test.company}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
