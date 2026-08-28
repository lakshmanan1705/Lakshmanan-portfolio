import React from 'react';
import { GraduationCap, Calendar, Award, MapPin, Sparkles, School } from 'lucide-react';
import { educationList } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-widest">
            <GraduationCap className="w-3.5 h-3.5" />
            Academic Background
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education &amp; Qualifications
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Consistent academic progression in Computer Science &amp; Engineering with a focus on core software foundations and technical practicals.
          </p>
        </div>

        {/* Education Grid Cards */}
        <div className="max-w-4xl mx-auto space-y-6">
          {educationList.map((edu, idx) => (
            <div
              key={idx}
              className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-slate-800 flex flex-col md:flex-row md:items-start justify-between gap-6 shadow-xl"
            >
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shrink-0">
                  {idx === 0 ? <GraduationCap className="w-6 h-6" /> : <School className="w-6 h-6" />}
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-medium px-2.5 py-0.5 rounded-md bg-cyan-950/80 border border-cyan-500/30 text-cyan-300">
                      {edu.status}
                    </span>
                    <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {edu.degree}
                  </h3>

                  <p className="text-sm font-semibold text-cyan-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {edu.institution}
                  </p>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">
                    {edu.details}
                  </p>
                </div>
              </div>

              {/* Right Side: Score Card */}
              <div className="shrink-0 md:text-right border-t md:border-t-0 md:border-l border-slate-800 pt-4 md:pt-0 md:pl-6 flex md:flex-col justify-between items-center md:items-end">
                <span className="text-xs font-mono uppercase text-slate-400">Score</span>
                <div className="text-base sm:text-lg font-black text-cyan-300 font-mono px-3 py-1.5 rounded-xl bg-navy-900 border border-cyan-500/30 shadow-inner">
                  {edu.score}
                </div>
                <span className="text-[11px] text-emerald-400 font-mono hidden md:block mt-2">
                  Official Record
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
