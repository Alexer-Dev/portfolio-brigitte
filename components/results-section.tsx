'use client';

import { useEffect, useState, useRef } from 'react';
import { supabase } from '@/lib/supabase';
import { Result, Testimonial } from '@/lib/types';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import { useCounter } from '@/hooks/use-counter';
import { useI18n } from '@/lib/i18n';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Single animated metric card */
function MetricCard({ metric }: { metric: Result }) {
  const { count, ref } = useCounter(metric.metric_value, 2000);

  return (
    <div
      ref={ref}
      className="relative flex-shrink-0 w-72 p-6 rounded-xl border border-white/5 bg-white/[0.02] hover:border-violet/20 transition-all duration-500 group"
    >
      {/* Highlight line that appears on hover */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-violet/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <p className="text-4xl font-display text-violet violet-glow-text mb-2">{count}</p>
      <p className="font-body text-foreground text-sm font-medium">{metric.metric_label}</p>
      <p className="text-xs text-muted-foreground mt-1 font-body">{metric.description}</p>
    </div>
  );
}

export default function ResultsSection() {
  const { t } = useI18n();
  const [results, setResults] = useState<Result[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const revealRef = useScrollReveal();
  const marqueeRef = useRef<HTMLDivElement>(null);

  // Fetch results and testimonials in parallel
  useEffect(() => {
    Promise.all([
      supabase.from('results').select('*').order('sort_order', { ascending: true }),
      supabase.from('testimonials').select('*').order('sort_order', { ascending: true }),
    ]).then(([resultsRes, testimonialsRes]) => {
      if (resultsRes.data) setResults(resultsRes.data);
      if (testimonialsRes.data) setTestimonials(testimonialsRes.data);
    });
  }, []);

  const goToNext = () =>
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);

  const goToPrev = () =>
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="results" className="relative py-32" ref={revealRef}>
      {/* Section header */}
      <div className="px-6 max-w-7xl mx-auto mb-16">
        <div className="scroll-reveal">
          <span className="font-mono text-xs tracking-widest text-violet uppercase">
            {t('results.tag')}
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display mt-3">
            {t('results.title1')} <span className="text-violet italic">{t('results.title2')}</span>
          </h2>
        </div>
      </div>

      {/* Scrolling metrics marquee */}
      <div className="scroll-reveal overflow-hidden mb-20">
        <div ref={marqueeRef} className="flex gap-6 px-6">
          <div className="flex gap-6 animate-marquee">
            {/* Duplicate the list so the marquee loops seamlessly */}
            {[...results, ...results].map((r, i) => (
              <MetricCard key={`${r.id}-${i}`} metric={r} />
            ))}
          </div>
        </div>
      </div>

      {/* Photo grid + testimonials */}
      <div className="px-6 max-w-7xl mx-auto scroll-reveal">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* 2×2 image grid from the first 4 results */}
          <div className="grid grid-cols-2 gap-3">
            {results.slice(0, 4).map((r) => (
              <div
                key={r.id}
                className="relative aspect-square rounded-xl overflow-hidden group"
              >
                <img
                  src={r.image_url}
                  alt={r.metric_label}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="font-display text-lg text-violet">{r.metric_value}</p>
                  <p className="text-xs text-white/70 font-body">{r.metric_label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Testimonial carousel */}
          {testimonials.length > 0 && (
            <div className="flex flex-col justify-center">
              <Quote className="w-10 h-10 text-violet/30 mb-6" />

              <div className="relative min-h-[200px]">
                {testimonials.map((testimonial, i) => (
                  <div
                    key={testimonial.id}
                    className={cn(
                      'absolute top-0 left-0 transition-all duration-500',
                      i === activeTestimonial
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-4 pointer-events-none'
                    )}
                  >
                    <p className="text-xl sm:text-2xl font-display text-foreground leading-relaxed mb-6">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <img
                        src={testimonial.client_avatar_url}
                        alt={testimonial.client_name}
                        className="w-10 h-10 rounded-full object-cover grayscale"
                      />
                      <span className="font-body text-sm text-muted-foreground">
                        {testimonial.client_name}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Prev / Next controls */}
              <div className="flex items-center gap-3 mt-8">
                <button
                  onClick={goToPrev}
                  aria-label="Previous testimonial"
                  className="p-2 rounded-full border border-white/10 hover:border-violet/30 transition-all"
                >
                  <ChevronLeft className="w-4 h-4 text-muted-foreground" />
                </button>
                <div className="flex gap-1.5">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveTestimonial(i)}
                      aria-label={`Go to testimonial ${i + 1}`}
                      className={cn(
                        'h-1.5 rounded-full transition-all duration-300',
                        i === activeTestimonial ? 'w-6 bg-violet' : 'w-1.5 bg-white/20'
                      )}
                    />
                  ))}
                </div>
                <button
                  onClick={goToNext}
                  aria-label="Next testimonial"
                  className="p-2 rounded-full border border-white/10 hover:border-violet/30 transition-all"
                >
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
