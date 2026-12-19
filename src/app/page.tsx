'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Bot,
  BrainCircuit,
  Check,
  Copy,
  Database,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { getContentData } from '@/lib/content';
import { ProjectCard } from '@/components/ProjectCard';
import { ProjectModal } from '@/components/ProjectModal';
import { EventsSection } from '@/components/EventsSection';
import { ContactSection } from '@/components/ContactSection';
import type {
  CertificateItem,
  EducationItem,
  EventItem,
  ProfileData,
  ProjectItem,
  ResumeItem,
  SkillCategory,
} from '@/types/portfolio';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certificates' },
  { label: 'Events', href: '#events' },
  { label: 'Resume', href: '#resumes' },
  { label: 'Contact', href: '#contact' },
];

const CORE_PILLARS = [
  {
    icon: Bot,
    title: 'Agentic AI & RAG',
    desc: 'Multi-agent workflows, pgvector & Qdrant semantic search, LoRA/QLoRA fine-tuning, and hallucination guardrails.',
  },
  {
    icon: BrainCircuit,
    title: 'Data Science & Deep Learning',
    desc: 'PyTorch, Hugging Face Transformers, time-series forecasting, XGBoost, NLP, and RL optimization.',
  },
  {
    icon: Database,
    title: 'Big Data & Production APIs',
    desc: 'Distributed PySpark, Medallion ETL lakehouses, PostgreSQL, FastAPI, Docker, and Power BI / React dashboards.',
  },
];

const emptySubscribe = () => () => {};

function subscribeTheme(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener('portfolio-theme-change', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('portfolio-theme-change', callback);
  };
}

function getThemeSnapshot(): 'dark' | 'light' {
  const saved = localStorage.getItem('theme');
  return saved === 'light' ? 'light' : 'dark';
}

export default function PortfolioPage() {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, () => 'dark');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [heroEmailCopied, setHeroEmailCopied] = useState(false);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', nextTheme);
    window.dispatchEvent(new Event('portfolio-theme-change'));
  };

  const profile = getContentData<ProfileData>('profile');
  const socials = getContentData<Record<string, string>>('socials');
  const skills = getContentData<SkillCategory[]>('skills');
  const projects = getContentData<ProjectItem[]>('projects');
  const education = getContentData<EducationItem[]>('education');
  const certificates = getContentData<CertificateItem[]>('certificates');
  const gallery = getContentData<EventItem[]>('gallery');
  const resumesList = getContentData<ResumeItem[]>('resumes');

  const isDark = theme === 'dark';

  const featuredProjects = useMemo(
    () => projects.filter((p) => p.featured),
    [projects]
  );

  const filterCategories = useMemo(() => {
    const groups = Array.from(new Set(projects.map((p) => p.filterGroup)));
    return ['All', ...groups];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((p) => p.filterGroup === activeFilter);
  }, [projects, activeFilter]);

  const handleCopyHeroEmail = async () => {
    try {
      await navigator.clipboard.writeText(socials.Email);
      setHeroEmailCopied(true);
      setTimeout(() => setHeroEmailCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const sectionBorder = isDark ? 'border-slate-800/80' : 'border-slate-200';
  const surfaceCard = isDark
    ? 'bg-slate-900/60 border-slate-800/90'
    : 'bg-white border-slate-200 shadow-sm';

  return (
    <main
      className={`min-h-screen font-sans antialiased relative overflow-x-hidden transition-colors duration-300 ${
        isDark
          ? 'bg-[#060913] text-slate-100 selection:bg-blue-600 selection:text-white'
          : 'bg-[#F8FAFC] text-slate-900 selection:bg-blue-600 selection:text-white'
      }`}
    >
      {/* Subtle Ambient Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className={`absolute inset-0 ${
            isDark
              ? 'bg-[radial-gradient(#1e293b_1px,transparent_1px)] opacity-35'
              : 'bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] opacity-45'
          } [background-size:28px_28px]`}
        />
        <div
          className={`absolute -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[380px] rounded-full blur-3xl ${
            isDark ? 'bg-blue-600/15' : 'bg-blue-400/15'
          }`}
        />
      </div>

      {/* Floating Quick-Connect Pill (Desktop/Tablet) */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:block">
        <a
          href="#contact"
          className={`backdrop-blur-md px-4 py-2.5 rounded-2xl border shadow-xl flex items-center gap-3 transition group ${
            isDark
              ? 'bg-slate-900/90 border-slate-700/80 hover:border-blue-500/50'
              : 'bg-white/95 border-slate-200 hover:border-blue-400'
          }`}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span
            className={`text-xs font-medium ${
              isDark ? 'text-slate-300 group-hover:text-white' : 'text-slate-600 group-hover:text-slate-900'
            }`}
          >
            {profile.recruiterStatus}
          </span>
          <span className="bg-blue-600 group-hover:bg-blue-500 text-white font-semibold text-xs px-3 py-1 rounded-lg transition">
            Connect
          </span>
        </a>
      </div>

      {/* STICKY NAVBAR */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-300 ${
          isDark ? 'bg-[#060913]/85 border-slate-800/80' : 'bg-[#F8FAFC]/85 border-slate-200'
        }`}
      >
        <nav className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#home"
            className={`text-base font-bold tracking-tight flex items-center gap-2 transition ${
              isDark ? 'text-white hover:text-blue-400' : 'text-slate-900 hover:text-blue-600'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span>{profile.name}</span>
          </a>

          <div
            className={`hidden md:flex items-center space-x-7 text-sm font-medium ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={isDark ? 'hover:text-white transition' : 'hover:text-slate-900 transition'}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            {mounted && (
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle Dark and Light Mode"
                className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition ${
                  isDark
                    ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                    : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
                <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
              </button>
            )}

            <a
              href="#contact"
              className="hidden sm:inline-flex bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-2 rounded-full transition shadow-sm"
            >
              Hire / Contact
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className={`md:hidden p-2 rounded-xl border transition ${
                isDark
                  ? 'bg-slate-900 border-slate-800 text-slate-300'
                  : 'bg-white border-slate-200 text-slate-700'
              }`}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden border-t px-6 py-4 space-y-3 ${
              isDark ? 'bg-[#060913] border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex flex-col space-y-2.5 text-sm font-medium">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-1 ${isDark ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-slate-900'}`}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex w-full justify-center bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition"
            >
              Hire / Contact Me
            </a>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        className={`relative z-10 max-w-[1200px] mx-auto px-6 py-20 md:py-28 border-b ${sectionBorder}`}
      >
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          <div className="flex-1 space-y-6">
            <div
              className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border text-xs font-medium ${
                isDark
                  ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-700'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{profile.recruiterStatus}</span>
            </div>

            <div className="space-y-3">
              <p className={`text-xs font-mono uppercase tracking-widest ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                {profile.heroSubtitle}
              </p>
              <h1
                className={`text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.08] ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                {profile.name}
              </h1>
            </div>

            <div className="flex flex-wrap gap-2">
              {profile.titles.map((title, idx) => (
                <span
                  key={idx}
                  className={`text-xs sm:text-sm font-semibold px-3.5 py-1.5 rounded-xl border ${
                    isDark
                      ? 'bg-slate-900/80 border-slate-800 text-slate-200'
                      : 'bg-white border-slate-200 text-slate-800 shadow-sm'
                  }`}
                >
                  {title}
                </span>
              ))}
            </div>

            <p className={`text-base md:text-lg max-w-2xl leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {profile.heroSummary}
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm px-5 py-3 rounded-xl transition shadow-lg shadow-blue-600/20"
              >
                <Sparkles className="w-4 h-4" />
                <span>Explore Flagship Projects</span>
              </a>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 border font-semibold text-sm px-5 py-3 rounded-xl transition ${
                  isDark
                    ? 'bg-slate-900/80 hover:bg-slate-800 border-slate-700 text-white'
                    : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-900 shadow-sm'
                }`}
              >
                <FileText className="w-4 h-4 text-blue-500" />
                <span>View CV</span>
              </a>

              <a
                href={socials.GitHub}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 border font-medium text-sm px-4 py-3 rounded-xl transition ${
                  isDark
                    ? 'border-slate-800 text-slate-300 hover:text-white hover:border-slate-600'
                    : 'bg-white border-slate-200 text-slate-700 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={socials.LinkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 border font-medium text-sm px-4 py-3 rounded-xl transition ${
                  isDark
                    ? 'border-slate-800 text-slate-300 hover:text-white hover:border-slate-600'
                    : 'bg-white border-slate-200 text-slate-700 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyHeroEmail}
                className={`inline-flex items-center gap-1.5 border font-medium text-sm px-4 py-3 rounded-xl transition ${
                  isDark
                    ? 'border-slate-800 text-slate-300 hover:text-white hover:border-slate-600'
                    : 'bg-white border-slate-200 text-slate-700 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {heroEmailCopied ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>{heroEmailCopied ? 'Email Copied!' : 'Copy Email'}</span>
              </button>
            </div>
          </div>

          {/* Portrait Frame */}
          <div className="w-full md:w-80 shrink-0 flex flex-col items-center gap-4">
            <div className="relative">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-emerald-500 opacity-30 blur-md" />
              <div
                className={`relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-2xl overflow-hidden border p-2 shadow-2xl ${
                  isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'
                }`}
              >
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  width={288}
                  height={288}
                  priority
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-14">
          {profile.stats.map((stat, idx) => (
            <div
              key={idx}
              className={`border rounded-2xl p-5 transition ${surfaceCard}`}
            >
              <div className={`text-2xl md:text-3xl font-extrabold font-mono ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {stat.value}
              </div>
              <div className={`text-xs font-medium uppercase tracking-wider mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className={`relative z-10 max-w-[1200px] mx-auto px-6 py-24 border-b ${sectionBorder}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs text-blue-500 font-semibold uppercase tracking-widest">
              Background &amp; Focus
            </p>
            <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              About Me
            </h2>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Curious problem-solver turning data, machine learning, and intelligent agents into practical, human-centered solutions.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <div className={`space-y-4 text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? `text-lg font-medium leading-relaxed ${isDark ? 'text-white' : 'text-slate-900'}`
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* 3 Core Engineering Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {CORE_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={idx}
                    className={`border rounded-2xl p-5 space-y-2.5 ${surfaceCard}`}
                  >
                    <div className="p-2 w-fit rounded-xl bg-blue-500/10 text-blue-500">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {pillar.title}
                    </h3>
                    <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section
        id="skills"
        className={`relative z-10 max-w-[1200px] mx-auto px-6 py-24 border-b ${sectionBorder}`}
      >
        <div className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs text-blue-500 font-semibold uppercase tracking-widest">
                Technical Stack
              </p>
              <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Core Capabilities &amp; Tools
              </h2>
            </div>
            <p className={`text-sm max-w-md ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Focused on production LLMs, RAG, PyTorch, PySpark lakehouses, vector databases, and containerized APIs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((cat, idx) => (
              <div
                key={idx}
                className={`border rounded-2xl p-6 space-y-4 ${
                  idx === 0 ? 'md:col-span-2' : ''
                } ${surfaceCard}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className={`text-sm font-bold uppercase tracking-wider ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {cat.category}
                  </h3>
                  <span className="text-xs font-mono text-blue-500">{cat.items.length} skills</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item, i) => (
                    <span
                      key={i}
                      className={`text-xs sm:text-sm px-3.5 py-1.5 rounded-xl border font-medium transition ${
                        isDark
                          ? 'bg-slate-950/60 border-slate-800 text-slate-200 hover:border-blue-500/40'
                          : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-blue-400'
                      }`}
                    >
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section
        id="projects"
        className={`relative z-10 max-w-[1200px] mx-auto px-6 py-24 border-b ${sectionBorder}`}
      >
        {/* Flagship Spotlight */}
        <div className="space-y-10 mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs text-blue-500 font-semibold uppercase tracking-widest">
                Featured Work
              </p>
              <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Flagship AI &amp; Data Systems
              </h2>
            </div>
            <p className={`text-sm max-w-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Production-grade Agentic AI platforms, Big Data PySpark lakehouses, and cloud analytics systems. Click{' '}
              <strong className={isDark ? 'text-white' : 'text-slate-900'}>Details</strong> on any card to inspect the full engineering highlights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isDark={isDark}
                onSelect={setSelectedProject}
                featuredVariant
              />
            ))}
          </div>
        </div>

        {/* All Projects with Filter Tabs */}
        <div className="space-y-8 pt-8 border-t border-slate-500/15">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Complete Project Archive
              </h3>
              <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Filter by domain across {projects.length} projects from GitHub &amp; academic research
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {filterCategories.map((cat) => {
                const count =
                  cat === 'All'
                    ? projects.length
                    : projects.filter((p) => p.filterGroup === cat).length;
                const isActive = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveFilter(cat)}
                    className={`text-xs font-semibold px-3.5 py-2 rounded-xl border transition ${
                      isActive
                        ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                        : isDark
                        ? 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isDark={isDark}
                onSelect={setSelectedProject}
              />
            ))}
          </div>

          {/* GitHub Profile Links Banner */}
          <div
            className={`border rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${surfaceCard}`}
          >
            <div className="space-y-1">
              <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Explore Full Repositories &amp; Notebooks on GitHub
              </h4>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Includes primary engineering repositories, academic ML coursework, and data analytics experiments.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href={socials.GitHub}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition"
              >
                <span>@Abikrishnanms</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              {socials.GitHubAlt && (
                <a
                  href={socials.GitHubAlt}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-xl border transition ${
                    isDark
                      ? 'border-slate-700 text-slate-200 hover:bg-slate-800'
                      : 'border-slate-200 text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  <span>@Ak123-pro</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section
        id="education"
        className={`relative z-10 max-w-[1200px] mx-auto px-6 py-24 border-b ${sectionBorder}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs text-blue-500 font-semibold uppercase tracking-widest">
              Academic Foundation
            </p>
            <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Education
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-6">
            {education.map((edu, idx) => (
              <div key={idx} className={`border p-6 md:p-7 rounded-2xl space-y-4 ${surfaceCard}`}>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-blue-500 shrink-0" />
                      <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {edu.degree}
                      </h3>
                    </div>
                    <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                      {edu.institution}
                    </p>
                    <p className={`text-xs font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {edu.period}
                    </p>
                  </div>
                  <span className="w-fit shrink-0 text-xs text-white bg-blue-600 px-3 py-1 rounded-full font-semibold">
                    {edu.score}
                  </span>
                </div>

                {edu.courses && edu.courses.length > 0 && (
                  <div className="pt-3 border-t border-slate-500/15 space-y-2">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-500">
                      Relevant Coursework
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {edu.courses.map((course, cIdx) => (
                        <span
                          key={cIdx}
                          className={`text-xs px-2.5 py-1 rounded-lg border ${
                            isDark
                              ? 'bg-slate-950/60 border-slate-800 text-slate-300'
                              : 'bg-slate-50 border-slate-200 text-slate-700'
                          }`}
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS SECTION */}
      <section
        id="certificates"
        className={`relative z-10 max-w-[1200px] mx-auto px-6 py-24 border-b ${sectionBorder}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs text-blue-500 font-semibold uppercase tracking-widest">
              Verified Credentials
            </p>
            <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Certifications
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {certificates.map((cert, idx) => (
              <a
                key={idx}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group border p-6 rounded-2xl flex flex-col justify-between space-y-4 transition duration-200 hover:-translate-y-0.5 ${
                  isDark
                    ? 'bg-slate-900/60 border-slate-800 hover:border-blue-500/40'
                    : 'bg-white border-slate-200 hover:border-blue-400 shadow-sm'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <Award className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                    <span className={`text-xs font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {cert.date}
                    </span>
                  </div>
                  <h4
                    className={`text-base font-bold group-hover:text-blue-500 transition ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {cert.title}
                  </h4>
                  <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{cert.issuer}</p>
                  {cert.credentialId && (
                    <p className={`text-[11px] font-mono ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-semibold transition ${
                    isDark ? 'text-blue-400 group-hover:text-blue-300' : 'text-blue-600 group-hover:text-blue-700'
                  }`}
                >
                  <span>{cert.link.startsWith('/') ? 'View Certificate' : 'Verify Credential'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS & HIGHLIGHTS SECTION */}
      <EventsSection events={gallery} isDark={isDark} />

      {/* RESUME SECTION */}
      <section
        id="resumes"
        className={`relative z-10 max-w-[1200px] mx-auto px-6 py-24 border-b ${sectionBorder}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs text-blue-500 font-semibold uppercase tracking-widest">
              Curriculum Vitae
            </p>
            <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Resume
            </h2>
            <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Updated for Data Science, AI/ML &amp; Agentic AI roles. Open View to inspect or print directly to PDF.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-4">
            {resumesList.map((resItem) => (
              <div
                key={resItem.id}
                className={`border p-6 md:p-7 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-6 transition ${surfaceCard}`}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {resItem.title}
                    </h3>
                    {resItem.isPrimary && (
                      <span className="text-[11px] font-semibold uppercase bg-blue-500/15 text-blue-400 border border-blue-500/30 px-2.5 py-0.5 rounded-full">
                        Updated {resItem.date}
                      </span>
                    )}
                  </div>
                  <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {resItem.description}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={resItem.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 border font-semibold text-xs px-4 py-3 rounded-xl transition ${
                      isDark
                        ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-white'
                        : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-900'
                    }`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>View / Print PDF</span>
                  </a>
                  <a
                    href={resItem.fileUrl}
                    download={resItem.fileName}
                    className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs px-4 py-3 rounded-xl transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <div className="relative z-10">
        <ContactSection
          socials={socials}
          availability={profile.availability}
          isDark={isDark}
        />
      </div>

      {/* FOOTER */}
      <footer
        className={`relative z-10 border-t py-10 px-6 transition-colors duration-300 ${
          isDark ? 'border-slate-800/80 bg-[#060913] text-slate-400' : 'border-slate-200 bg-[#F8FAFC] text-slate-600'
        }`}
      >
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium">
          <p>© 2026 {profile.name}. Built with Next.js &amp; Tailwind CSS.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-1 hover:text-blue-500 transition"
          >
            <span>Back to top</span>
            <ArrowDown className="w-3.5 h-3.5 rotate-180" />
          </a>
        </div>
      </footer>

      {/* PROJECT DETAIL MODAL */}
      <ProjectModal
        project={selectedProject}
        isDark={isDark}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}
