import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Zap,
  X,
  Phone,
  Mail,
  Clock,
  Sun,
  Building2,
  Factory,
  Home,
  Layers,
  CheckCircle2,
  Maximize2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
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
  megawatt: 'bg-emerald-500 text-white border-emerald-400/50',
  commercial: 'bg-blue-600 text-white border-blue-400/50',
  industrial: 'bg-amber-500 text-white border-amber-300/50',
  residential: 'bg-teal-600 text-white border-teal-400/50',
};

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  megawatt: 'Megawatt-Scale',
  commercial: 'Commercial',
  industrial: 'Industrial',
  residential: 'Residential',
};

const ORDERED_SECTIONS: ProjectCategory[] = [
  'megawatt',
  'commercial',
  'industrial',
  'residential',
];

const formatTotalCapacity = (items: Project[]): string => {
  const totalKw = items.reduce((sum, p) => sum + p.capacityKw, 0);
  if (totalKw >= 1000) {
    return `${(totalKw / 1000).toFixed(2)} MW`;
  }
  return `${totalKw} kW`;
};

const OurProjects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  const activeMeta = useMemo(
    () => PROJECT_CATEGORIES.find((c) => c.id === activeCategory) ?? PROJECT_CATEGORIES[0],
    [activeCategory]
  );

  const getCategoryCount = (catId: 'all' | ProjectCategory) =>
    catId === 'all'
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.categories.includes(catId)).length;

  const renderProjectCard = (project: Project, index: number) => (
    <motion.article
      key={project.id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onClick={() => setSelectedProject(project)}
      className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-2xl hover:border-emerald-200 transition-all duration-300 flex flex-col hover:-translate-y-1.5"
    >
      {/* Image Container */}
      <div className="relative h-60 overflow-hidden bg-slate-100">
        <img
          src={project.image}
          alt={`${project.title} at ${project.location}`}
          loading="lazy"
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/15 to-transparent" />

        {/* Category Badge */}
        <span
          className={`absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase backdrop-blur-md border shadow-sm ${
            CATEGORY_BADGE_STYLES[project.primaryCategory]
          }`}
        >
          {CATEGORY_LABELS[project.primaryCategory]}
        </span>

        {/* Capacity Pill */}
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-extrabold text-slate-900 shadow-md flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          {project.capacity}
        </div>

        {/* Hover Expand Hint */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900/75 text-white text-xs font-semibold backdrop-blur-md border border-white/20 shadow-lg">
            <Maximize2 className="w-3.5 h-3.5" />
            Inspect Project
          </span>
        </div>

        {/* Bottom Image Overlay */}
        <div className="absolute bottom-3.5 left-4 right-4 text-white">
          <div className="flex items-center gap-1.5 text-xs text-white/85 font-medium mb-1">
            <MapPin className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
            <span className="truncate">{project.location}</span>
          </div>
          <h3 className="text-xl font-bold leading-snug text-white group-hover:text-emerald-300 transition-colors">
            {project.title}
            {project.client ? ` · ${project.client}` : ''}
          </h3>
        </div>
      </div>

      {/* Content Container */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between text-xs font-semibold mb-3">
          <span className="inline-flex items-center gap-1.5 text-slate-700">
            <Zap className="w-4 h-4 text-amber-500" />
            {project.type}
          </span>
          <span className="text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md">
            {project.scope}
          </span>
        </div>

        <p className="text-slate-600 leading-relaxed text-sm mb-5">
          {project.description}
        </p>

        <div className="mt-auto pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
          {project.highlights.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-700"
            >
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );

  return (
    <section className="min-h-screen bg-slate-50 pt-20 pb-20">
      {/* Premium Hero Banner */}
      <div className="relative bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 text-white py-20 overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="container relative mx-auto px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-emerald-300 text-xs font-semibold tracking-widest uppercase mb-5 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" />
              Ok Solar EPC Portfolio
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-5 text-white">
              Clean Energy.{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                Smart Execution.
              </span>
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-8">
              Ground-mount PM-KUSUM plants, I&C installations, commercial rooftops, and
              residential community systems engineered from design to O&M.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
            {PORTFOLIO_STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + idx * 0.05 }}
                className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5"
              >
                <div className="text-2xl md:text-3xl font-extrabold text-white">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-emerald-300 mt-1">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-300 mt-0.5">{stat.sublabel}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl -mt-7 relative z-10">
        {/* Sticky-style Category Filter Bar */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200/90 p-3 md:p-4 mb-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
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
                  className={`relative inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-tab-pill"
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

          <div className="flex items-center justify-between lg:justify-end gap-3 px-2 text-sm">
            <span className="text-slate-500 font-medium">Showing Capacity:</span>
            <span className="px-3.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 font-extrabold border border-emerald-200">
              {formatTotalCapacity(filteredProjects)}
            </span>
          </div>
        </div>

        {/* Projects Content */}
        <AnimatePresence mode="wait">
          {activeCategory === 'all' ? (
            <motion.div
              key="all-grouped"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-16"
            >
              {ORDERED_SECTIONS.map((catId) => {
                const catMeta = PROJECT_CATEGORIES.find((c) => c.id === catId)!;
                const sectionProjects = PROJECTS.filter(
                  (p) => p.primaryCategory === catId
                );
                if (sectionProjects.length === 0) return null;

                return (
                  <div key={catId}>
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 pb-4 border-b border-slate-200">
                      <div>
                        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-700 mb-1">
                          {CATEGORY_ICONS[catId]}
                          <span>{catMeta.label}</span>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                          {catMeta.label} Projects
                        </h2>
                        <p className="text-sm text-slate-600 mt-1">{catMeta.tagline}</p>
                      </div>
                      <div className="flex items-center gap-2 self-start sm:self-end">
                        <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-sm">
                          {sectionProjects.length}{' '}
                          {sectionProjects.length === 1 ? 'Project' : 'Projects'} ·{' '}
                          {formatTotalCapacity(sectionProjects)}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                      {sectionProjects.map((project, idx) =>
                        renderProjectCard(project, idx)
                      )}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                  {activeMeta.label} Projects
                </h2>
                <p className="text-slate-600 mt-1">{activeMeta.tagline}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredProjects.map((project, idx) =>
                  renderProjectCard(project, idx)
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Contact Details Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-24 bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="bg-gradient-to-br from-blue-600 to-emerald-700 p-10 md:p-14 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-4 text-white">
                  Start Your Solar Project
                </h3>
                <p className="text-blue-50 text-lg mb-8 leading-relaxed">
                  Planning a megawatt-scale, commercial, industrial, or residential solar
                  installation? Connect with our EPC engineering team.
                </p>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <Phone className="w-6 h-6 mr-4 text-amber-300 mt-1" />
                    <div>
                      <p className="font-semibold text-lg">Call Us</p>
                      <p className="text-blue-50">+91 99935 11331</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Mail className="w-6 h-6 mr-4 text-amber-300 mt-1" />
                    <div>
                      <p className="font-semibold text-lg">Email Us</p>
                      <p className="text-blue-50">care@oksolar.in</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Clock className="w-6 h-6 mr-4 text-amber-300 mt-1" />
                    <div>
                      <p className="font-semibold text-lg">Working Hours</p>
                      <p className="text-blue-50">Mon - Sat: 9:00 AM - 6:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-10 md:p-14 bg-slate-50 flex flex-col justify-center">
              <div className="flex items-start mb-6">
                <MapPin className="w-7 h-7 mr-4 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">
                    Head / Corporate Office
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    37-A, Bhagat Watika, Main Rajbhawan Road, Civil Lines, Jaipur,
                    Rajasthan 302006
                  </p>
                </div>
              </div>

              <div className="flex items-start mb-6">
                <MapPin className="w-7 h-7 mr-4 text-emerald-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">
                    Registered Office
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    57, Harvansh Vihar, Danish Nagar Road, Bagmugalia, Bhopal, MP 462043
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.568469376175!2d75.7905!3d26.912!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db47000000001%3A0x0!2zMjbCsDU0JzQzLjIiTiA3NcKwNDcnMjUuOCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                  width="100%"
                  height="230"
                  style={{ border: 0, borderRadius: '1rem' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location"
                ></iframe>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Project Lightbox / Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 md:p-8 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200"
            >
              <button
                className="absolute top-4 right-4 z-20 text-white hover:bg-black/75 transition-colors bg-black/50 p-2 rounded-full"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-72 sm:h-80 bg-slate-100">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 text-white">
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
                  <h3 className="text-2xl sm:text-3xl font-bold">
                    {selectedProject.title}
                    {selectedProject.client ? ` — ${selectedProject.client}` : ''}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5 text-sm">
                  <div className="flex items-center gap-2 text-slate-700 bg-slate-50 px-4 py-3 rounded-xl">
                    <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span className="font-medium">{selectedProject.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700 bg-slate-50 px-4 py-3 rounded-xl">
                    <Zap className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    <span className="font-medium">{selectedProject.type}</span>
                  </div>
                </div>

                <p className="text-slate-600 leading-relaxed mb-6">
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
                    Execution Scope: {selectedProject.scope}
                  </span>
                  <a
                    href="https://wa.me/919993511331?text=Hello%2C%20I'm%20interested%20in%20a%20solar%20project%20similar%20to%20your%20portfolio."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
                  >
                    Discuss Similar Project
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

export default OurProjects;
