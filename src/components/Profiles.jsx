import React from 'react';
import { 
  ExternalLink, 
  Sparkles, 
  Globe2,
  Terminal,
  ArrowUpRight
} from 'lucide-react';
import { LinkedinIcon, GithubIcon, LeetCodeIcon } from './BrandIcons';
import { socialLinks } from '../data/portfolioData';

export default function Profiles() {
  const profileCards = [
    {
      title: "GitHub",
      tagline: "Code Repositories & Open Source",
      description: "View my projects, source code, commit history, and practical implementations.",
      url: socialLinks.github.url,
      handle: "@lakshmanan1705",
      icon: GithubIcon,
      accentColor: "hover:border-slate-500 hover:shadow-slate-500/20",
      iconBg: "bg-slate-800/80 text-white",
      buttonText: "View GitHub Profile"
    },
    {
      title: "LinkedIn",
      tagline: "Professional Network & Placement",
      description: "Connect with me professionally, explore my academic journey, and discuss software engineer openings.",
      url: socialLinks.linkedin.url,
      handle: "lakshmanan-s-0856a13a3",
      icon: LinkedinIcon,
      accentColor: "hover:border-blue-500/50 hover:shadow-blue-500/20",
      iconBg: "bg-blue-600/20 text-blue-400 border border-blue-500/30",
      buttonText: "Connect on LinkedIn"
    },
    {
      title: "LeetCode",
      tagline: "Algorithm & Data Structure Practice",
      description: "View my coding practice, solved problems, and ongoing algorithmic progress.",
      url: socialLinks.leetcode.url,
      handle: "LAKSHMANANSATHASIVAM",
      icon: LeetCodeIcon,
      accentColor: "hover:border-amber-500/50 hover:shadow-amber-500/20",
      iconBg: "bg-amber-600/20 text-amber-400 border border-amber-500/30",
      buttonText: "View LeetCode Profile"
    }
  ];

  return (
    <section id="connect" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-widest">
            <Globe2 className="w-3.5 h-3.5" />
            Online Presence
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Connect &amp; Code
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Direct access to my code repositories, professional LinkedIn profile, and problem-solving practice on LeetCode.
          </p>
        </div>

        {/* Profile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {profileCards.map((card, idx) => {
            const IconComp = card.icon;
            return (
              <a
                key={idx}
                href={card.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`glass-card rounded-2xl p-6 sm:p-8 border border-slate-800 flex flex-col justify-between group transition-all duration-300 shadow-xl hover:-translate-y-1.5 ${card.accentColor}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-3.5 rounded-2xl ${card.iconBg}`}>
                      <IconComp className="w-6 h-6" />
                    </div>
                    <div className="p-2 rounded-xl bg-navy-900 border border-slate-800 text-slate-400 group-hover:text-white group-hover:border-cyan-500/40 transition-colors">
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs font-mono text-cyan-400">
                      {card.handle}
                    </p>
                    <p className="text-sm text-slate-300 pt-2 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-200 group-hover:text-cyan-400 transition-colors flex items-center gap-1">
                    {card.buttonText}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-400" />
                </div>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}
