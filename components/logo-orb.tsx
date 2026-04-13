'use client';

import Image from 'next/image';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';

export default function LogoOrb() {
  const ref = useScrollReveal();

  return (
    <div
      ref={ref}
      className="scroll-reveal relative py-12"
    >
      <div className="flex items-center justify-center">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="relative group"
          aria-label="Go to top"
        >
          <div className="absolute -inset-4 bg-violet/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <Image
            src="/milogo.png"
            alt="Brigitte Logo"
            width={160}
            height={64}
            className="relative brightness-0 invert opacity-80 group-hover:opacity-100 transition-opacity duration-300"
            priority
          />
        </a>
      </div>
    </div>
  );
}
