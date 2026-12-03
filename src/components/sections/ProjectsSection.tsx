import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Zap,
  ArrowRight,
  Building2,
  Factory,
  Home,
  Sun,
  Layers,
  CheckCircle2,
  X,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  PORTFOLIO_STATS,
  Project,
  ProjectCategory,
} from '../../data/projects';

const CATEGORY_ICONS: Record<'all' | ProjectCategory, React.ReactNode> = {
  all: <Layers className="w-4 h-4" />,
  megawatt: <Sun className="w-4 h-4" />,
  commercial: <Building2 className="w-4 h-4" />,
  industrial: <Factory className="w-4 h-4" />,
  residential: <Home className="w-4 h-4" />,
};

const CATEGORY_BADGE_STYLES: Record<ProjectCategory, string> = {
  megawatt: 'bg-emerald-500/90 text-white border-emerald-400/40',
  commercial: 'bg-blue-600/90 text-white border-blue-400/40',
  industrial: 'bg-amber-500/95 text-white border-amber-300/40',
  residential: 'bg-teal-600/90 text-white border-teal-400/40',
};

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  megawatt: 'Megawatt-Scale',
  commercial: 'Commercial',
  industrial: 'Industrial',
  residential: 'Residential',
};

const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    const list =
      activeCategory === 'all'
        ? PROJECTS
        : PROJECTS.filter((p) => p.categories.includes(activeCategory));

    // In 'all' view on the home page, show up to 6 curated projects spanning all categories
    if (activeCategory === 'all') {
      return list.filter((p) => p.featured).slice(0, 6);
    }
    return list;
  }, [activeCategory]);

  const activeMeta = useMemo(
    () => PROJECT_CATEGORIES.find((c) => c.id === activeCategory) ?? PROJECT_CATEGORIES[0],
    [activeCategory]
  );

  const getCategoryCount = (catId: 'all' | ProjectCategory) =>
    catId === 'all'
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.categories.includes(catId)).length;

  return (
    <section
      id="projects"
      className="relative py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 overflow-hidden"
    >
      {/* Subtle architectural background accents */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-gradient-to-r from-emerald-100/50 via-blue-100/40 to-amber-100/40 blur-3xl opacity-70" />

      <div className="container relative mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 font-semibold text-xs tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Our Solar EPC Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">
            Engineered for{' '}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 bg-clip-text text-transparent">
              Every Scale of Power
            </span>
          </h2>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed">
            From utility-grade PM-KUSUM megawatt plants to precision commercial, industrial,
            and residential rooftop systems across India.
          </p>
        </motion.div>

        {/* Compact Experience Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          {PORTFOLIO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-white/90 backdrop-blur-sm border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-slate-800 mt-1">{stat.label}</div>
              <div className="text-xs text-slate-500 mt-0.5">{stat.sublabel}</div>
            </div>
          ))}
        </motion.div>

        {/* Interactive Category Tabs */}
        <div className="flex flex-col items-center mb-10">
          <div
            role="tablist"
            aria-label="Project categories"
            className="inline-flex flex-wrap justify-center gap-2 p-2 rounded-2xl bg-white border border-slate-200/90 shadow-sm"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              const count = getCategoryCount(cat.id);
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="home-project-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={`absolute inset-0 rounded-xl bg-gradient-to-r ${cat.accentGradient} shadow-md`}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    {CATEGORY_ICONS[cat.id]}
                    <span>{cat.label}</span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-sm text-slate-500 text-center max-w-2xl">
            {activeMeta.tagline}
          </p>
        </div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-2xl hover:border-emerald-200 transition-all duration-300 flex flex-col hover:-translate-y-1.5"
              >
                {/* Image Header */}
                <div className="relative h-56 overflow-hidden bg-slate-100">
                  <img
                    src={project.image}
                    alt={`${project.title} solar installation at ${project.location}`}
                    loading="lazy"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/15 to-transparent" />

                  {/* Category Badge */}
                  <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase backdrop-blur-md border shadow-sm ${
                        CATEGORY_BADGE_STYLES[project.primaryCategory]
                      }`}
                    >
                      {CATEGORY_LABELS[project.primaryCategory]}
                    </span>
                  </div>

                  {/* Capacity Badge */}
                  <div className="absolute top-3.5 right-3.5 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-extrabold text-slate-900 shadow-md border border-white/60 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    {project.capacity}
                  </div>

                  {/* Bottom Title Overlay */}
                  <div className="absolute bottom-3.5 left-4 right-4 text-white">
                    <div className="flex items-center gap-1.5 text-xs text-white/85 font-medium mb-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                      <span className="truncate">{project.location}</span>
                    </div>
                    <h3 className="text-lg font-bold leading-snug text-white group-hover:text-emerald-300 transition-colors">
                      {project.title}
                      {project.client ? ` · ${project.client}` : ''}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-slate-700">
                      <Zap className="w-4 h-4 text-amber-500" />
                      {project.type}
                    </span>
                    <span className="text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md">
                      {project.scope}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-4">
                    {project.description}
                  </p>

                  <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {project.highlights.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-bold text-blue-600 group-hover:text-emerald-600 inline-flex items-center gap-1 transition-colors">
                      Details
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View All CTA */}
        <div className="mt-14 text-center">
          <Link
            to="/our-projects"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-slate-900 hover:bg-emerald-600 text-white font-semibold text-sm md:text-base shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            <span>Explore Complete Portfolio ({PROJECTS.length} Projects)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Project Quick-View Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200"
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 hover:bg-black/75 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-64 sm:h-72 bg-slate-100">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span
                      className={`px-3 py-0.5 rounded-full text-xs font-bold uppercase ${
                        CATEGORY_BADGE_STYLES[selectedProject.primaryCategory]
                      }`}
                    >
                      {CATEGORY_LABELS[selectedProject.primaryCategory]}
                    </span>
                    <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-white text-slate-900">
                      {selectedProject.capacity}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold">
                    {selectedProject.title}
                    {selectedProject.client ? ` — ${selectedProject.client}` : ''}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5 text-sm">
                  <div className="flex items-center gap-2 text-slate-700 bg-slate-50 px-3.5 py-2.5 rounded-xl">
                    <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span className="font-medium">{selectedProject.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700 bg-slate-50 px-3.5 py-2.5 rounded-xl">
                    <Zap className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    <span className="font-medium">{selectedProject.type}</span>
                  </div>
                </div>

                <p className="text-slate-600 leading-relaxed mb-5">
                  {selectedProject.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-100"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Scope: {selectedProject.scope}
                  </span>
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
                  >
                    Get Similar Solar Quote
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
