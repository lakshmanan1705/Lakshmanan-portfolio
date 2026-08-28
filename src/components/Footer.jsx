import React from 'react';
import { ArrowUp, FileText } from 'lucide-react';
import { LinkedinIcon, GithubIcon, LeetCodeIcon } from './BrandIcons';
import { personalInfo, socialLinks } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-950 border-t border-slate-800/80 py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
          
          {/* Brand Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white font-extrabold text-sm">
                L
              </div>
              <span className="font-extrabold text-lg text-white tracking-wider">
                {personalInfo.name}
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono">
              Final-Year B.E. CSE • Aspiring Software Engineer
            </p>
          </div>

          {/* Social Profiles */}
          <div className="flex items-center gap-3">
            <a
              href={socialLinks.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-navy-900 hover:bg-blue-600/20 border border-slate-800 hover:border-blue-500/50 text-slate-400 hover:text-blue-400 transition-all"
              aria-label="LinkedIn"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <a
              href={socialLinks.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-navy-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-600 text-slate-400 hover:text-white transition-all"
              aria-label="GitHub"
              title="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href={socialLinks.leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-navy-900 hover:bg-amber-600/20 border border-slate-800 hover:border-amber-500/50 text-slate-400 hover:text-amber-400 transition-all"
              aria-label="LeetCode"
              title="LeetCode Profile"
            >
              <LeetCodeIcon className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.resumeUrl}
              download="LAKSHMANAN_RESUME.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-navy-900 hover:bg-cyan-500/20 border border-slate-800 hover:border-cyan-500/50 text-slate-400 hover:text-cyan-300 transition-all"
              aria-label="Resume PDF"
              title="Download Resume PDF"
            >
              <FileText className="w-4 h-4" />
            </a>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-navy-900 hover:bg-slate-800 border border-slate-800 text-xs font-mono text-slate-300 hover:text-cyan-400 transition-all group cursor-pointer"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

        </div>

        {/* Bottom copyright notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4 text-center sm:text-left">
          <p>© 2026 {personalInfo.name}. All rights reserved.</p>
          <p className="font-mono text-[11px] text-slate-400">
            Crafted for Campus Placements &amp; Software Engineering Interviews
          </p>
        </div>

      </div>
    </footer>
  );
}
