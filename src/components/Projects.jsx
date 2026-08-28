import React from 'react';
import { 
  FolderGit2, 
  Layers, 
  CheckCircle2, 
  Sparkles, 
  Terminal, 
  ShieldCheck,
  Server,
  Layout,
  PieChart
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import ExpenseTrackerPreview from './ExpenseTrackerPreview';

export default function Projects() {
  const project = projects[0];

  return (
    <section id="projects" className="py-20 bg-navy-950/90 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-widest">
            <FolderGit2 className="w-3.5 h-3.5" />
            Engineering Showcase
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Featured Projects
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Full-stack web application engineered with practical Python Flask backend architecture, relational data management, and intuitive user experiences.
          </p>
        </div>

        {/* Project Card Layout */}
        <div className="max-w-6xl mx-auto">
          <div className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl space-y-8">
            
            {/* Top Bar: Title & Tags */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  {project.status}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 mt-1 font-medium">
                  {project.subtitle}
                </p>
              </div>

              {/* Tech Badges */}
              <div className="flex flex-wrap items-center gap-2">
                {project.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-xl bg-navy-900 border border-slate-700/80 text-xs font-mono font-semibold text-cyan-300 shadow-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Main Content Grid: Description/Features on Left, Interactive Preview on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Details & Feature Breakdown */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Project Overview
                  </h4>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Core Technical Features
                  </h4>
                  <ul className="space-y-2.5">
                    {project.keyFeatures.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Architecture Badges */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-navy-900 border border-slate-800">
                    <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold">
                      <Layout className="w-4 h-4" />
                      <span>Responsive UI</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      HTML5, CSS3 &amp; JS client
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-navy-900 border border-slate-800">
                    <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                      <Server className="w-4 h-4" />
                      <span>Python Backend</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Flask routing &amp; computation
                    </p>
                  </div>
                </div>

              </div>

              {/* Right Column: Live Interactive Mockup */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                    <PieChart className="w-3.5 h-3.5" />
                    Interactive Application UI Preview
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">
                    Click tabs to preview modules
                  </span>
                </div>
                <ExpenseTrackerPreview />
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
