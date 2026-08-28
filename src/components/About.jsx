import React from 'react';
import { 
  Brain, 
  Code2, 
  Cpu, 
  Database, 
  Zap, 
  Users, 
  CheckCircle2, 
  Sparkles, 
  Target,
  BookOpen
} from 'lucide-react';
import { personalInfo, whatIBring } from '../data/portfolioData';

const iconMap = {
  Brain: Brain,
  Code2: Code2,
  Cpu: Cpu,
  Database: Database,
  Zap: Zap,
  Users: Users
};

export default function About() {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            About Me
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Driven by Engineering &amp; Problem Solving
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Final-year Computer Science and Engineering student focused on building reliable, scalable software solutions with strong programming and web development foundations.
          </p>
        </div>

        {/* Two-Column About Core */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Left Column: Objective & Summary Card */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-slate-800 shadow-xl">
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Career Objective &amp; Ambition</h3>
                  <p className="text-xs font-mono text-cyan-400">Campus Placement &amp; Entry-Level SE Roles</p>
                </div>
              </div>

              <blockquote className="text-slate-300 text-base sm:text-lg leading-relaxed italic border-l-2 border-cyan-500/50 pl-4 py-1">
                "{personalInfo.objective}"
              </blockquote>

              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                As an engineering undergraduate at <strong className="text-slate-200">{personalInfo.college}</strong> (CGPA: 8.07/10), I have continually honed my core programming skills in <strong className="text-cyan-300">Java</strong>, <strong className="text-blue-300">Python</strong>, and full-stack web applications using <strong className="text-emerald-300">Flask</strong> and <strong className="text-indigo-300">MySQL</strong>.
              </p>

              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Through practical internships at <strong className="text-slate-200">KICE INFOSYSTEMS</strong>, I engaged in end-to-end web development and Python software fundamentals, reinforcing my passion for writing clean, structured code and solving real-world engineering challenges.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6 mt-6 border-t border-slate-800">
              <div className="p-3 rounded-xl bg-navy-900/80 border border-slate-800/80">
                <span className="text-[11px] font-mono text-slate-400 uppercase">Degree</span>
                <p className="text-xs sm:text-sm font-semibold text-white mt-0.5">B.E. CSE (2027)</p>
              </div>
              <div className="p-3 rounded-xl bg-navy-900/80 border border-slate-800/80">
                <span className="text-[11px] font-mono text-slate-400 uppercase">Academic Score</span>
                <p className="text-xs sm:text-sm font-semibold text-cyan-400 mt-0.5">8.07 / 10 CGPA</p>
              </div>
              <div className="p-3 rounded-xl bg-navy-900/80 border border-slate-800/80 col-span-2 sm:col-span-1">
                <span className="text-[11px] font-mono text-slate-400 uppercase">Internships</span>
                <p className="text-xs sm:text-sm font-semibold text-emerald-400 mt-0.5">2x at KICE</p>
              </div>
            </div>
          </div>

          {/* Right Column: Key Pillars */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            
            <div className="p-6 rounded-2xl bg-gradient-to-br from-navy-900/90 to-navy-850/90 border border-cyan-500/20 shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <BookOpen className="w-5 h-5 text-cyan-400" />
                <h4 className="font-bold text-white text-base">Academic &amp; Core Rigor</h4>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Comprehensive training in computer science foundations: Object-Oriented Programming (OOP), Data Structures, Database Architecture, and System Principles.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-navy-900/90 to-navy-850/90 border border-blue-500/20 shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <Code2 className="w-5 h-5 text-blue-400" />
                <h4 className="font-bold text-white text-base">Practical Implementation</h4>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Hands-on building of web applications like the Expense Tracker system with user categorization, multiple account ledgers, and Python data backend logic.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-navy-900/90 to-navy-850/90 border border-emerald-500/20 shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <Zap className="w-5 h-5 text-emerald-400" />
                <h4 className="font-bold text-white text-base">Continuous Learning Mindset</h4>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Completed NPTEL certification in C Programming and Wipro certification in Data Science, with ongoing algorithmic practice on LeetCode.
              </p>
            </div>

          </div>

        </div>

        {/* "What I Bring" Section Cards */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              What I Bring to Your Engineering Team
            </h3>
            <span className="text-xs font-mono text-slate-400 hidden sm:block">
              Core Competencies &amp; Work Ethic
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {whatIBring.map((item, idx) => {
              const IconComp = iconMap[item.icon] || Brain;
              return (
                <div 
                  key={idx}
                  className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 group-hover:bg-cyan-500/20 group-hover:text-cyan-300 transition-colors">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-400 border border-slate-700/60">
                        {item.tag}
                      </span>
                    </div>
                    
                    <h4 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {item.title}
                    </h4>
                    
                    <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Verified Skill Area</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
