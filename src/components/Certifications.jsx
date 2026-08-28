import React from 'react';
import { Award, CheckCircle2, Sparkles, FileBadge } from 'lucide-react';
import { certifications } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 bg-navy-950/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-widest">
            <Award className="w-3.5 h-3.5" />
            Verified Credentials
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Certifications &amp; Training
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Specialized technical credentials awarded by premier national programs and global IT leaders.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-slate-800 flex flex-col justify-between shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                    <FileBadge className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-lg bg-navy-900 border border-slate-700 text-cyan-300">
                    {cert.issuer}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">
                  {cert.title}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {cert.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Certified &amp; Verified
                </span>
                <span className="text-slate-400">Issuing Body: {cert.issuer}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
