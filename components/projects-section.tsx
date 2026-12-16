'use client';

import { useEffect, useRef, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Project, ProjectImage } from '@/lib/types';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import { useI18n } from '@/lib/i18n';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const CATEGORY_FILTERS = [
  { value: 'all',          key: 'projects.all' },
  { value: 'branding',     key: 'projects.branding' },
  { value: 'social-media', key: 'projects.social' },
  { value: 'campaigns',    key: 'projects.campaigns' },
  { value: 'content',      key: 'projects.content' },
] as const;

const SCROLL_AMOUNT = 400;

export default function ProjectsSection() {
  const { t } = useI18n();
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projectImages, setProjectImages] = useState<ProjectImage[]>([]);
  const [currentImageIdx, setCurrentImageIdx] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const revealRef = useScrollReveal();

  // Load all projects on mount
  useEffect(() => {
    supabase
      .from('projects')
      .select('*')
      .order('sort_order', { ascending: true })
      .then(({ data }) => { if (data) setProjects(data); });
  }, []);

  // Load images whenever a project is opened
  useEffect(() => {
    if (!selectedProject) return;

    supabase
      .from('project_images')
      .select('*')
      .eq('project_id', selectedProject.id)
      .order('sort_order', { ascending: true })
      .then(({ data }) => {
        if (data) setProjectImages(data);
        setCurrentImageIdx(0);
      });
  }, [selectedProject]);

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const scrollHorizontal = (direction: 'left' | 'right') => {
    scrollContainerRef.current?.scrollBy({
      left: direction === 'left' ? -SCROLL_AMOUNT : SCROLL_AMOUNT,
      behavior: 'smooth',
    });
  };

  const closeModal = () => setSelectedProject(null);

  const currentImage = projectImages[currentImageIdx];

  return (
    <section id="projects" className="relative py-32" ref={revealRef}>
      {/* Section header */}
      <div className="px-6 max-w-7xl mx-auto mb-12">
        <div className="scroll-reveal">
          <span className="font-mono text-xs tracking-widest text-violet uppercase">
            {t('projects.tag')}
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display mt-3">
            {t('projects.title1')} <span className="text-violet italic">{t('projects.title2')}</span>
          </h2>
        </div>

        {/* Category filter buttons */}
        <div className="scroll-reveal flex flex-wrap gap-2 mt-8">
          {CATEGORY_FILTERS.map(({ value, key }) => (
            <button
              key={value}
              onClick={() => setActiveCategory(value)}
              className={cn(
                'px-5 py-2 rounded-full text-sm font-body transition-all duration-300',
                activeCategory === value
                  ? 'bg-violet text-white violet-glow-sm'
                  : 'border border-white/10 text-muted-foreground hover:border-violet/30 hover:text-foreground'
              )}
            >
              {t(key)}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal scroll carousel */}
      <div className="relative scroll-reveal">
        <div className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-10">
          <button
            onClick={() => scrollHorizontal('left')}
            aria-label="Scroll left"
            className="p-2 rounded-full bg-card/80 backdrop-blur border border-white/10 text-foreground hover:border-violet/30 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>
        <div className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-10">
          <button
            onClick={() => scrollHorizontal('right')}
            aria-label="Scroll right"
            className="p-2 rounded-full bg-card/80 backdrop-blur border border-white/10 text-foreground hover:border-violet/30 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto px-6 pb-6 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none' }}
        >
          {filteredProjects.map((project, i) => (
            <div
              key={project.id}
              className="flex-shrink-0 w-[85vw] sm:w-[400px] lg:w-[450px] snap-start group cursor-pointer"
              style={{ transitionDelay: `${i * 100}ms` }}
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden retro-border">
                <img
                  src={project.thumbnail_url}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display text-xl text-white">{project.title}</p>
                      <p className="text-sm text-white/60 font-body mt-1">{project.client_name}</p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-violet" />
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-black/50 backdrop-blur text-violet border border-violet/20">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="mt-4 px-1">
                <h3 className="font-display text-lg text-foreground">{project.title}</h3>
                <p className="text-sm text-muted-foreground font-body mt-1 line-clamp-2">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project detail modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={closeModal}
          />

          <div className="relative bg-card border border-white/10 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
            <button
              onClick={closeModal}
              aria-label="Close project"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image gallery or single thumbnail */}
            {projectImages.length > 0 ? (
              <div className="relative aspect-video">
                <img
                  src={currentImage?.image_url ?? selectedProject.thumbnail_url}
                  alt={currentImage?.caption ?? selectedProject.title}
                  className="w-full h-full object-cover rounded-t-2xl"
                />
                {/* Dot navigation for multiple images */}
                {projectImages.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {projectImages.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIdx(idx)}
                        aria-label={`View image ${idx + 1}`}
                        className={cn(
                          'h-2 rounded-full transition-all',
                          idx === currentImageIdx ? 'w-6 bg-violet' : 'w-2 bg-white/40'
                        )}
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="aspect-video">
                <img
                  src={selectedProject.thumbnail_url}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover rounded-t-2xl"
                />
              </div>
            )}

            {/* Project details */}
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-violet/10 text-violet border border-violet/20">
                  {selectedProject.category}
                </span>
                <span className="text-xs text-muted-foreground font-mono">
                  {selectedProject.project_date}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display text-foreground mb-2">
                {selectedProject.title}
              </h3>
              <p className="text-sm text-violet font-body mb-4">
                {t('projects.client')}: {selectedProject.client_name}
              </p>
              <p className="text-muted-foreground font-body leading-relaxed">
                {selectedProject.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
