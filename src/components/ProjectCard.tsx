'use client';

import { ArrowUpRight, ExternalLink, FileCode2, Layers, Sparkles } from 'lucide-react';
import type { ProjectItem } from '@/types/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  isDark: boolean;
  onSelect: (project: ProjectItem) => void;
  featuredVariant?: boolean;
}

const STATUS_STYLES: Record<string, { dark: string; light: string }> = {
  'Live Deployed': {
    dark: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    light: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  'Active Development': {
    dark: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    light: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  Research: {
    dark: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    light: 'bg-purple-50 text-purple-700 border-purple-200',
  },
  Completed: {
    dark: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    light: 'bg-sky-50 text-sky-700 border-sky-200',
  },
};

export function ProjectCard({ project, isDark, onSelect, featuredVariant = false }: ProjectCardProps) {
  const statusStyle = STATUS_STYLES[project.status || 'Completed'] || STATUS_STYLES.Completed;
  const maxBullets = featuredVariant ? 3 : 2;
  const maxTech = featuredVariant ? 6 : 5;
  const visibleFeatures = (project.features || []).slice(0, maxBullets);
  const visibleTech = project.tech.slice(0, maxTech);
  const extraTechCount = project.tech.length - visibleTech.length;

  return (
    <article
      className={`group relative rounded-2xl border p-6 md:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 ${
        isDark
          ? 'bg-slate-900/60 border-slate-800/90 hover:border-blue-500/50 hover:bg-slate-900/90 shadow-lg shadow-black/20'
          : 'bg-white border-slate-200 hover:border-blue-400 shadow-sm hover:shadow-md'
      }`}
    >
      <div className="space-y-4">
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-500">
            {project.category}
          </span>
          <div className="flex items-center gap-2">
            {project.status && (
              <span
                className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${
                  isDark ? statusStyle.dark : statusStyle.light
                }`}
              >
                {project.status === 'Live Deployed' && (
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse" />
                )}
                {project.status}
              </span>
            )}
          </div>
        </div>

        {/* Impact Metric Badge */}
        {project.impactMetric && (
          <div
            className={`inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-lg border ${
              isDark
                ? 'bg-blue-500/10 border-blue-500/20 text-blue-300'
                : 'bg-blue-50 border-blue-200 text-blue-700'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>{project.impactMetric}</span>
          </div>
        )}

        {/* Title & Description */}
        <div className="space-y-2">
          <h3
            onClick={() => onSelect(project)}
            className={`text-lg md:text-xl font-bold leading-snug cursor-pointer transition-colors group-hover:text-blue-500 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            {project.title}
          </h3>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {project.description}
          </p>
        </div>

        {/* Key Highlights / Metrics */}
        {visibleFeatures.length > 0 && (
          <ul className="space-y-1.5 pt-1">
            {visibleFeatures.map((feat, idx) => (
              <li
                key={idx}
                className={`text-xs leading-relaxed flex items-start gap-2 ${
                  isDark ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer: Tech + Action Links */}
      <div className="space-y-4 pt-5 mt-5 border-t border-slate-500/15">
        <div className="flex flex-wrap gap-1.5">
          {visibleTech.map((tech, idx) => (
            <span
              key={idx}
              className={`text-[11px] font-mono px-2.5 py-1 rounded-md ${
                isDark
                  ? 'bg-slate-800/80 text-slate-300 border border-slate-700/60'
                  : 'bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              {tech}
            </span>
          ))}
          {extraTechCount > 0 && (
            <span
              className={`text-[11px] font-mono px-2.5 py-1 rounded-md ${
                isDark ? 'bg-slate-800/50 text-slate-400' : 'bg-slate-100 text-slate-500'
              }`}
            >
              +{extraTechCount}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border transition ${
                isDark
                  ? 'bg-slate-800/80 border-slate-700 text-slate-200 hover:border-slate-500 hover:text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
              }`}
            >
              <FileCode2 className="w-3.5 h-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live App</span>
              </a>
            )}

            {project.apiDocsUrl && (
              <a
                href={project.apiDocsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition ${
                  isDark
                    ? 'border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/10'
                    : 'border-emerald-300 text-emerald-700 hover:bg-emerald-50'
                }`}
              >
                <span>API Docs</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className={`inline-flex items-center gap-1 text-xs font-semibold transition ${
              isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Details</span>
          </button>
        </div>
      </div>
    </article>
  );
}
