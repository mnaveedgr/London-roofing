import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import { PROJECTS, type RoofingProject } from '../data/roofingData';

const CATEGORIES = ['All Projects', 'New Roofs', 'Slate & Tile', 'Flat Roofs', 'Commercial'] as const;
type FilterCategory = (typeof CATEGORIES)[number];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All Projects');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredProjects: RoofingProject[] =
    activeCategory === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredProjects.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredProjects.length) % filteredProjects.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredProjects.length]);

  const currentLightboxProject =
    lightboxIndex !== null ? filteredProjects[lightboxIndex] : null;

  return (
    <section id="projects" className="py-20 sm:py-24 bg-[#F8F8F6] border-b border-neutral-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#A6760A] mb-2.5">Our Projects</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              Completed Roofing Installations Across London
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 mt-3 leading-relaxed">
              Every roof is finished with close attention to lead detailing, ridge alignment, and
              weatherproof durability. Select a project to inspect the finish up close.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter roofing projects by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-neutral-200/80 rounded-lg self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89216] ${
                    isActive
                      ? 'bg-white text-[#111827] shadow-xs'
                      : 'text-neutral-600 hover:text-[#111827]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="group relative rounded-lg border border-neutral-200 bg-white overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-[#C89216]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${project.title}`}
                  className="w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89216]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-neutral-900">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-200"
                    />
                    <span className="absolute top-3 right-3 w-9 h-9 rounded-md bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Expand className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center gap-1.5 text-xs text-neutral-500 mb-1.5">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{project.location}</span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-[#111827] leading-snug group-hover:text-[#A6760A] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-neutral-600 mt-1.5 line-clamp-2 leading-relaxed">
                      {project.scope}
                    </p>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {currentLightboxProject && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={currentLightboxProject.title}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#11151C] border border-white/15 rounded-lg overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close project lightbox"
                className="absolute top-3 right-3 z-20 w-10 h-10 rounded-md bg-black/70 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] bg-black">
                <img
                  src={currentLightboxProject.image}
                  alt={currentLightboxProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 text-white">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#E0AB2B] font-medium mb-1">
                    <span>{currentLightboxProject.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentLightboxProject.location}</span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold">
                    {currentLightboxProject.title}
                  </h3>
                  <p className="text-sm text-neutral-300 mt-1">{currentLightboxProject.scope}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs text-neutral-400 tabular-nums mr-1">
                    {lightboxIndex + 1} / {filteredProjects.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredProjects.length) % filteredProjects.length
                      )
                    }
                    aria-label="Previous project"
                    className="w-10 h-10 rounded-md border border-white/20 hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredProjects.length)}
                    aria-label="Next project"
                    className="w-10 h-10 rounded-md border border-white/20 hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
