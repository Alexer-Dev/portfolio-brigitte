'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Video } from '@/lib/types';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import { useI18n } from '@/lib/i18n';
import { Play, X, Film, Clapperboard } from 'lucide-react';
import { cn } from '@/lib/utils';

const videoCategoryKeys = [
  { value: 'all', key: 'videos.all', icon: Film },
  { value: 'reel', key: 'videos.reels', icon: Clapperboard },
  { value: 'tiktok', key: 'videos.tiktok', icon: Play },
  { value: 'youtube', key: 'videos.youtube', icon: Play },
];

export default function VideosSection() {
  const { t } = useI18n();
  const [videos, setVideos] = useState<Video[]>([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const revealRef = useScrollReveal();

  useEffect(() => {
    const fetchVideos = async () => {
      const { data } = await supabase
        .from('videos')
        .select('*')
        .order('sort_order', { ascending: true });
      if (data) setVideos(data);
    };
    fetchVideos();
  }, []);

  const filtered = activeCategory === 'all'
    ? videos
    : videos.filter((v) => v.category === activeCategory);

  const featured = videos.find((v) => v.is_featured);

  return (
    <section id="videos" className="relative py-32 px-6" ref={revealRef}>
      <div className="max-w-7xl mx-auto">
        <div className="scroll-reveal mb-12">
          <span className="font-mono text-xs tracking-widest text-violet uppercase">
            {t('videos.tag')}
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display mt-3">
            {t('videos.title1')} <span className="text-violet italic">{t('videos.title2')}</span>
          </h2>
        </div>

        {featured && (
          <div
            className="scroll-reveal relative aspect-video rounded-2xl overflow-hidden mb-16 group cursor-pointer retro-border"
            onClick={() => setSelectedVideo(featured)}
          >
            <img
              src={featured.thumbnail_url}
              alt={featured.title}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-violet/20 backdrop-blur flex items-center justify-center group-hover:bg-violet/40 transition-all duration-500 animate-pulse-violet">
                <Play className="w-8 h-8 text-white ml-1" fill="white" />
              </div>
            </div>
            <div className="absolute bottom-6 left-6 right-6">
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-violet/20 text-violet border border-violet/20 mb-3 inline-block">
                {t('videos.featured')}
              </span>
              <h3 className="text-2xl font-display text-white">{featured.title}</h3>
              <p className="text-sm text-white/60 font-body mt-1">{featured.description}</p>
            </div>
          </div>
        )}

        <div className="scroll-reveal flex flex-wrap gap-2 mb-8">
          {videoCategoryKeys.map(({ value, key, icon: Icon }) => (
            <button
              key={value}
              onClick={() => setActiveCategory(value)}
              className={cn(
                'flex items-center gap-2 px-5 py-2 rounded-full text-sm font-body transition-all duration-300',
                activeCategory === value
                  ? 'bg-violet text-white violet-glow-sm'
                  : 'border border-white/10 text-muted-foreground hover:border-violet/30 hover:text-foreground'
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              {t(key)}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((video, i) => (
            <div
              key={video.id}
              className="scroll-reveal group cursor-pointer"
              style={{ transitionDelay: `${i * 100}ms` }}
              onClick={() => setSelectedVideo(video)}
            >
              <div className="relative aspect-video rounded-xl overflow-hidden retro-border">
                <img
                  src={video.thumbnail_url}
                  alt={video.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-all duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-violet/30 backdrop-blur flex items-center justify-center">
                    <Play className="w-5 h-5 text-white ml-0.5" fill="white" />
                  </div>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-black/50 backdrop-blur text-violet uppercase">
                    {video.category}
                  </span>
                </div>
              </div>
              <div className="mt-3 px-1">
                <h4 className="font-display text-base text-foreground group-hover:text-violet transition-colors">
                  {video.title}
                </h4>
                <p className="text-xs text-muted-foreground font-body mt-1 line-clamp-1">
                  {video.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedVideo(null)}
          />
          <div className="relative w-full max-w-4xl animate-scale-in">
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute -top-12 right-0 p-2 rounded-full text-white hover:text-violet transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="aspect-video rounded-2xl overflow-hidden bg-card border border-white/10">
              <img
                src={selectedVideo.thumbnail_url}
                alt={selectedVideo.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-violet/20 backdrop-blur flex items-center justify-center mx-auto mb-4 animate-pulse-violet">
                    <Play className="w-8 h-8 text-white ml-1" fill="white" />
                  </div>
                  <p className="font-display text-xl text-white">{selectedVideo.title}</p>
                  <p className="text-sm text-white/60 font-body mt-2">{selectedVideo.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
