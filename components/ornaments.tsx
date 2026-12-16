// Elementos de línea minimalista (estilo "minimalist line aesthetic"). Todo decorativo: aria-hidden.
import { cn } from '@/lib/utils';

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1, vectorEffect: 'non-scaling-stroke' as const };
const STAR = 'M12 0C12.7 7.4 16.6 11.3 24 12C16.6 12.7 12.7 16.6 12 24C11.3 16.6 7.4 12.7 0 12C7.4 11.3 11.3 7.4 12 0Z';

/** estrella de 4 puntas; twinkle = parpadeo suave */
export function Sparkle({ className, twinkle = false }: { className?: string; twinkle?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={cn('inline-block text-champagne', twinkle && 'orn-twinkle', className)}>
      <path d={STAR} fill="currentColor" />
    </svg>
  );
}

const wrap = 'pointer-events-none select-none text-champagne';

/** línea — estrella — línea, como separador */
export function SparkDivider({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 400 24" preserveAspectRatio="xMidYMid meet" className={cn(wrap, 'w-full h-6 opacity-60', className)}>
      <path d="M0 12H176M224 12H400" {...line} />
      <circle cx="186" cy="12" r="1.6" fill="currentColor" /><circle cx="214" cy="12" r="1.6" fill="currentColor" />
      <g transform="translate(188 0)"><path d={STAR} fill="currentColor" /></g>
    </svg>
  );
}

/** tres líneas con estrellas */
export function LineSparks({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 300 70" className={cn(wrap, 'opacity-70', className)}>
      <path d="M62 14H290M20 36H220M30 58H250" {...line} />
      <g transform="translate(46 2) scale(.55)"><path d={STAR} fill="currentColor" /></g>
      <g transform="translate(4 26) scale(.7)"><path d={STAR} fill="currentColor" /></g>
      <g transform="translate(14 48) scale(.5)"><path d={STAR} fill="currentColor" /></g>
    </svg>
  );
}

/** elipse en órbita con dos estrellas */
export function Orbit({ className, twinkle = true }: { className?: string; twinkle?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 400 220" className={cn(wrap, 'opacity-60', className)}>
      <ellipse cx="200" cy="110" rx="190" ry="62" transform="rotate(-16 200 110)" {...line} />
      <g transform="translate(330 22) scale(1.1)" className={twinkle ? 'orn-twinkle' : ''}><path d={STAR} fill="currentColor" /></g>
      <g transform="translate(60 150) scale(.65)"><path d={STAR} fill="currentColor" /></g>
      <g transform="translate(352 6) scale(.4)"><path d={STAR} fill="currentColor" /></g>
    </svg>
  );
}

/** marco de arco con órbita */
export function ArchFrame({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 200 250" className={cn(wrap, 'opacity-55', className)}>
      <path d="M40 240V100a60 60 0 0 1 120 0V228a12 12 0 0 1-12 12H40" {...line} />
      <path d="M30 220V108" {...line} />
      <path d="M132 144c26-14 44-6 40 4-22 8-40 8-50 14" {...line} opacity=".0" />
      <path d="M100 160C128 148 152 140 168 120" {...line} />
      <g transform="translate(150 96) scale(.8)"><path d={STAR} fill="currentColor" /></g>
      <path d="M10 232c10-22 38-30 60-24" {...line} />
      <g transform="translate(62 196) scale(.45)"><path d={STAR} fill="currentColor" /></g>
      <g transform="translate(52 36) scale(.4)" className="orn-twinkle"><path d={STAR} fill="currentColor" /></g>
    </svg>
  );
}

/** esquina en L con estrella */
export function CornerLines({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 160 160" className={cn(wrap, 'opacity-60', className)}>
      <path d="M14 150V14H150" {...line} />
      <path d="M26 150V26H140" {...line} opacity=".5" />
      <g transform="translate(2 2) scale(.9)"><path d={STAR} fill="currentColor" /></g>
      <g transform="translate(70 4) scale(.4)"><path d={STAR} fill="currentColor" /></g>
    </svg>
  );
}

/** remolino */
export function Swirl({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 320 180" className={cn(wrap, 'opacity-50', className)}>
      <path d="M4 170C110 170 260 168 300 120C330 80 290 40 240 52C190 64 200 120 250 122C290 124 318 96 312 62C306 30 260 8 200 14" {...line} />
      <g transform="translate(190 2) scale(.55)" className="orn-twinkle"><path d={STAR} fill="currentColor" /></g>
      <g transform="translate(176 6) scale(.25)"><path d={STAR} fill="currentColor" /></g>
    </svg>
  );
}

/** círculo fino con puntos */
export function DotCircle({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 120 120" className={cn(wrap, 'opacity-50', className)}>
      <circle cx="60" cy="60" r="56" {...line} />
      <circle cx="46" cy="5" r="2.6" fill="currentColor" /><circle cx="60" cy="4.4" r="1.6" fill="currentColor" />
      <g transform="translate(82 2) scale(.4)"><path d={STAR} fill="currentColor" /></g>
    </svg>
  );
}

/** marco cápsula con líneas (para etiquetas) */
export function PillLines({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 300 54" preserveAspectRatio="none" className={cn(wrap, 'opacity-45', className)}>
      <rect x="2" y="6" width="296" height="40" rx="20" {...line} />
      <path d="M180 2H260M284 2H292" {...line} opacity=".6" />
      <path d="M10 52H90" {...line} opacity=".6" />
    </svg>
  );
}

/** cabecera de sección: título + línea fina + estrella */
export function SectionRule({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('flex items-center gap-3 text-champagne/60', className)}>
      <span className="h-px flex-1 bg-current opacity-40" />
      <Sparkle className="w-3.5 h-3.5" twinkle />
    </div>
  );
}
