import React from 'react';
import { Briefcase, GraduationCap, Award, Code, Building, CheckCircle } from 'lucide-react';
import { recruiterHighlights } from '../data/portfolioData';

export default function RecruiterBanner() {
  const icons = [
    <Briefcase className="w-5 h-5 text-cyan-400" />,
    <GraduationCap className="w-5 h-5 text-blue-400" />,
    <Award className="w-5 h-5 text-amber-400" />,
    <CheckCircle className="w-5 h-5 text-emerald-400" />,
    <Code className="w-5 h-5 text-indigo-400" />,
    <Building className="w-5 h-5 text-teal-400" />
  ];

  return (
    <div className="w-full py-8 border-y border-slate-800/80 bg-navy-900/60 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
              Recruiter Quick Snapshot
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white mt-1">
              Key Candidate Qualifications at a Glance
            </h2>
          </div>
          <div className="text-xs text-slate-400 font-mono">
            Directly mapped to verified campus placement resume
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {recruiterHighlights.map((item, idx) => (
            <div 
              key={idx}
              className="p-3.5 sm:p-4 rounded-xl bg-navy-850/80 border border-slate-800/90 hover:border-cyan-500/40 hover:bg-navy-800/90 transition-all duration-200 group flex flex-col justify-between"
            >
              <div className="p-2 rounded-lg bg-navy-950/80 w-fit mb-2.5 border border-slate-800 group-hover:scale-105 transition-transform">
                {icons[idx % icons.length]}
              </div>
              <div>
                <p className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  {item.label}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-100 mt-1 leading-snug">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
