import React from 'react';
import { 
  ArrowRight, 
  Download, 
  Code2, 
  Mail, 
  CheckCircle2, 
  GraduationCap, 
  Sparkles,
  Terminal
} from 'lucide-react';
import { LinkedinIcon, GithubIcon, LeetCodeIcon } from './BrandIcons';
import { personalInfo, socialLinks } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background Decorative Gradients */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-cyan-600/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column - Headline & Information */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-medium shadow-sm shadow-emerald-500/10 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>{personalInfo.status}</span>
            </div>

            {/* Main Greeting & Heading */}
            <div className="space-y-3">
              <p className="text-cyan-400 font-mono text-base sm:text-lg font-medium tracking-wide">
                Hi, I'm <span className="text-white font-bold">{personalInfo.name}</span>
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
                Computer Science Engineer <br />
                <span className="text-gradient">&amp; Aspiring Software Engineer</span>
              </h1>
            </div>

            {/* Supporting Text */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              {personalInfo.objective}
            </p>

            {/* Key Skill Highlights Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1 pb-2">
              <span className="px-3 py-1 text-xs font-mono rounded-lg bg-navy-900 border border-slate-700/80 text-cyan-300">
                ☕ Java
              </span>
              <span className="px-3 py-1 text-xs font-mono rounded-lg bg-navy-900 border border-slate-700/80 text-blue-300">
                🐍 Python
              </span>
              <span className="px-3 py-1 text-xs font-mono rounded-lg bg-navy-900 border border-slate-700/80 text-emerald-300">
                🌶️ Flask Backend
              </span>
              <span className="px-3 py-1 text-xs font-mono rounded-lg bg-navy-900 border border-slate-700/80 text-indigo-300">
                🗄️ MySQL
              </span>
              <span className="px-3 py-1 text-xs font-mono rounded-lg bg-navy-900 border border-slate-700/80 text-amber-300">
                ⚡ OOP &amp; Problem Solving
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-200 bg-slate-800/80 hover:bg-slate-700/90 border border-slate-600/60 hover:border-cyan-400/50 hover:text-white shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>Contact Me</span>
              </a>

              <a
                href={personalInfo.resumeUrl}
                download="LAKSHMANAN_RESUME.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-cyan-300 bg-cyan-950/40 hover:bg-cyan-950/80 border border-cyan-500/40 hover:border-cyan-400 hover:text-white transition-all duration-200"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social & Professional Links */}
            <div className="pt-4 border-t border-slate-800/80 flex items-center gap-4">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Connect:
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={socialLinks.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-blue-600/20 border border-slate-800 hover:border-blue-500/50 text-slate-300 hover:text-blue-400 transition-all"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn - Lakshmanan S"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>

                <a
                  href={socialLinks.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-600 text-slate-300 hover:text-white transition-all"
                  aria-label="GitHub Profile"
                  title="GitHub - lakshmanan1705"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>

                <a
                  href={socialLinks.leetcode.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-amber-600/20 border border-slate-800 hover:border-amber-500/50 text-slate-300 hover:text-amber-400 transition-all"
                  aria-label="LeetCode Profile"
                  title="LeetCode - LAKSHMANANSATHASIVAM"
                >
                  <LeetCodeIcon className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column - Official Profile Photo Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group max-w-sm sm:max-w-md w-full">
              
              {/* Backlight Ambient Glow */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 rounded-3xl blur-xl opacity-40 group-hover:opacity-60 transition duration-500"></div>
              
              {/* Card Container */}
              <div className="relative rounded-2xl bg-navy-900/90 border border-white/15 p-3 sm:p-4 shadow-2xl backdrop-blur-xl">
                
                {/* Photo Aspect Ratio Box */}
                <div className="relative overflow-hidden rounded-xl bg-navy-950 aspect-[3/4] border border-white/10">
                  <img
                    src={personalInfo.photoUrl}
                    alt="Lakshmanan - Professional Profile"
                    className="w-full h-full object-cover object-top filter brightness-[1.02] contrast-[1.02] transition-transform duration-500 group-hover:scale-[1.02]"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent"></div>
                  
                  {/* Floating Micro Badge in Image */}
                  <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-navy-950/90 backdrop-blur-md border border-white/10 text-xs flex items-center justify-between text-slate-200">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-cyan-400" />
                      <span className="font-semibold text-white">B.E. CSE • 2027</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 font-mono font-bold text-[11px] border border-cyan-500/30">
                      CGPA {personalInfo.cgpa.split('/')[0]}
                    </span>
                  </div>
                </div>

                {/* Card Sub-Info Bar */}
                <div className="mt-3 px-2 py-1.5 flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    Verified Resume Profile
                  </span>
                  <span className="text-cyan-400">VSB CET, Coimbatore</span>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
