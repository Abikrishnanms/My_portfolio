'use client';

import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, ExternalLink, FileCode2, Sparkles, X } from 'lucide-react';
import type { ProjectItem } from '@/types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  isDark: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, isDark, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border p-6 md:p-8 shadow-2xl ${
          isDark
            ? 'bg-slate-900 border-slate-700 text-slate-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className={`absolute top-5 right-5 p-2 rounded-lg border transition ${
            isDark
              ? 'border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800'
              : 'border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-6 pr-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-500">
                {project.category}
              </span>
              {project.status && (
                <span
                  className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${
                    isDark
                      ? 'bg-slate-800 border-slate-700 text-slate-300'
                      : 'bg-slate-100 border-slate-200 text-slate-700'
                  }`}
                >
                  {project.status}
                </span>
              )}
            </div>

            <h3 id="project-modal-title" className="text-2xl font-extrabold leading-tight">
              {project.title}
            </h3>

            {project.impactMetric && (
              <div
                className={`inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-lg border ${
                  isDark
                    ? 'bg-blue-500/10 border-blue-500/30 text-blue-300'
                    : 'bg-blue-50 border-blue-200 text-blue-700'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{project.impactMetric}</span>
              </div>
            )}
          </div>

          <p className={`text-sm md:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {project.description}
          </p>

          {project.features && project.features.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-blue-500">
                Engineering Highlights &amp; Results
              </h4>
              <ul className="space-y-2.5">
                {project.features.map((feat, idx) => (
                  <li
                    key={idx}
                    className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                      isDark ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-blue-500">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t, idx) => (
                <span
                  key={idx}
                  className={`text-xs font-mono px-3 py-1 rounded-md border ${
                    isDark
                      ? 'bg-slate-800 border-slate-700 text-slate-200'
                      : 'bg-slate-100 border-slate-200 text-slate-800'
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-500/20">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl border transition ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-white hover:bg-slate-700'
                  : 'bg-slate-100 border-slate-200 text-slate-900 hover:bg-slate-200'
              }`}
            >
              <FileCode2 className="w-4 h-4" />
              <span>View GitHub Repo</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open Live App</span>
              </a>
            )}

            {project.apiDocsUrl && (
              <a
                href={project.apiDocsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl border transition ${
                  isDark
                    ? 'border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/10'
                    : 'border-emerald-300 text-emerald-700 hover:bg-emerald-50'
                }`}
              >
                <span>Swagger API Docs</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
