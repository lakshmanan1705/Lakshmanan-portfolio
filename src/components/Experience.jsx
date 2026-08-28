import React from 'react';
import { Briefcase, Calendar, Building2, CheckCircle2, ChevronRight, Sparkles, Layers } from 'lucide-react';
import { internships } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-widest">
            <Briefcase className="w-3.5 h-3.5" />
            Industry Exposure
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Internship Experience
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Hands-on technical internships in Web Development &amp; Python Programming at KICE INFOSYSTEMS, applying core computer science concepts to real-world software modules.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Connecting Line */}
          <div className="hidden md:block absolute left-8 top-6 bottom-6 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-indigo-500/20" />

          <div className="space-y-10">
            {internships.map((internship, index) => (
              <div 
                key={index}
                className="relative flex flex-col md:flex-row items-start gap-6 group"
              >
                {/* Timeline Icon Marker */}
                <div className="hidden md:flex items-center justify-center w-16 h-16 rounded-2xl bg-navy-900 border-2 border-cyan-500/40 text-cyan-400 shadow-lg shadow-cyan-500/20 z-10 group-hover:scale-110 group-hover:border-cyan-400 group-hover:bg-navy-850 transition-all duration-300">
                  <Building2 className="w-7 h-7" />
                </div>

                {/* Experience Card */}
                <div className="flex-1 w-full glass-card rounded-2xl p-6 sm:p-8 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 shadow-xl group-hover:-translate-y-1">
                  
                  {/* Header info */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="md:hidden p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                          <Building2 className="w-4 h-4" />
                        </span>
                        <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {internship.role}
                        </h3>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-1.5 text-xs sm:text-sm text-slate-300 font-medium">
                        <span className="text-cyan-400 font-bold tracking-wide flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5" />
                          {internship.company}
                        </span>
                        <span className="text-slate-600">•</span>
                        <span className="text-slate-300 font-mono">
                          {internship.focus}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-medium">
                        {internship.badge}
                      </span>
                    </div>
                  </div>

                  {/* Responsibilities list */}
                  <div className="mt-5 space-y-3">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Key Responsibilities &amp; Outcomes:
                    </h4>
                    <ul className="space-y-2.5">
                      {internship.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono text-slate-400 mr-1 flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5" /> Stack:
                    </span>
                    {internship.techStack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-lg bg-navy-900 border border-slate-700/80 text-xs font-mono text-cyan-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
