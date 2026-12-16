'use client';

import { useEffect, useState } from 'react';

// Portada que pasa sola por las imágenes (fundido). Se pausa al pasar el ratón
// y no se mueve si el usuario tiene activada la opción "reducir movimiento".
export default function CoverSlider({ images, interval = 3000 }: { images: string[]; interval?: number }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = images.length;

  useEffect(() => {
    if (n < 2 || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % n), interval);
    return () => clearInterval(t);
  }, [n, paused, interval]);

  return (
    <div className="relative w-full h-full" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {images.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={src} src={src} alt="" loading={i === 0 ? 'eager' : 'lazy'}
          className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-700 ${i === idx ? 'opacity-100' : 'opacity-0'}`} />
      ))}
      {n > 1 && (
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5" aria-hidden="true">
          {images.map((_, i) => (
            <span key={i} className={`h-1 rounded-full transition-all duration-500 ${i === idx ? 'w-4 bg-champagne' : 'w-1.5 bg-white/35'}`} />
          ))}
        </span>
      )}
    </div>
  );
}
