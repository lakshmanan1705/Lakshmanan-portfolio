import React, { useState } from 'react';
import { 
  Code, 
  Globe, 
  Terminal, 
  Database, 
  Wrench, 
  Sparkles, 
  Check, 
  Cpu, 
  Layers
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

const categoryIcons = {
  Code: Code,
  Globe: Globe,
  Terminal: Terminal,
  Database: Database,
  Wrench: Wrench,
  Sparkles: Sparkles,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredCategories = selectedCategory === 'all' 
    ? skillCategories 
    : skillCategories.filter(cat => cat.category === selectedCategory);

  return (
    <section id="skills" className="py-20 bg-navy-950/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-widest">
            <Cpu className="w-3.5 h-3.5" />
            Technical &amp; Core Stack
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Skills &amp; Technologies
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Practical programming competencies, frameworks, database systems, and core computer science concepts backed by academic projects and internships.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'bg-cyan-500 text-navy-950 font-bold shadow-md shadow-cyan-500/25'
                  : 'bg-navy-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              All Skills ({skillCategories.reduce((acc, cat) => acc + cat.skills.length, 0)})
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.category}
                onClick={() => setSelectedCategory(cat.category)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  selectedCategory === cat.category
                    ? 'bg-cyan-500 text-navy-950 font-bold shadow-md shadow-cyan-500/25'
                    : 'bg-navy-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((categoryGroup, groupIdx) => {
            const IconComponent = categoryIcons[categoryGroup.icon] || Layers;
            return (
              <div 
                key={groupIdx}
                className="glass-card rounded-2xl p-6 border border-slate-800 flex flex-col justify-between hover:border-cyan-500/30 transition-all duration-300 shadow-lg"
              >
                <div>
                  <div className="flex items-center gap-3 pb-4 mb-4 border-b border-slate-800">
                    <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base">
                        {categoryGroup.category}
                      </h3>
                      <p className="text-[11px] font-mono text-slate-400">
                        {categoryGroup.skills.length} competencies
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {categoryGroup.skills.map((skill, sIdx) => (
                      <div 
                        key={sIdx}
                        className="p-3 rounded-xl bg-navy-900/90 border border-slate-800/80 hover:border-slate-700 hover:bg-navy-850 transition-all group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-slate-100 group-hover:text-cyan-300 transition-colors text-sm">
                            {skill.name}
                          </span>
                          <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-md bg-slate-800 text-cyan-400 border border-slate-700/60">
                            {skill.level}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1 leading-snug">
                          {skill.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="flex items-center gap-1 text-emerald-400">
                    <Check className="w-3.5 h-3.5" />
                    Resume Verified
                  </span>
                  <span>Practical Knowledge</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
