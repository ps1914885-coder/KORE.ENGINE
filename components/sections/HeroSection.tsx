'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Image from 'next/image';

export default function HeroSection() {
  const rafId = useRef<number | null>(null);
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Hero parallax effect - Desktop only
    if (window.innerWidth > 1024) {
      const heroText = document.querySelector('.hero-text-wrapper') as HTMLElement;
      if (!heroText) return;

      const updateParallax = () => {
        const x = mousePos.current.x;
        const y = mousePos.current.y;
        gsap.to(heroText, { 
          x: x, 
          y: y, 
          duration: 1, 
          ease: 'power1.out',
          force3D: true
        });
      };

      const handleMouseMove = (e: MouseEvent) => {
        mousePos.current = {
          x: (window.innerWidth / 2 - e.pageX) / 40,
          y: (window.innerHeight / 2 - e.pageY) / 40
        };

        if (rafId.current) {
          cancelAnimationFrame(rafId.current);
        }
        
        rafId.current = requestAnimationFrame(updateParallax);
      };

      window.addEventListener('mousemove', handleMouseMove, { passive: true });

      return () => {
        if (rafId.current) {
          cancelAnimationFrame(rafId.current);
        }
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }
  }, []);

  return (
    <header
      id="home"
      className="relative w-full h-[100svh] min-h-[100svh] flex flex-col items-center justify-center overflow-hidden bg-black"
    >
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          priority
          className="object-cover object-center opacity-45 contrast-110"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black"></div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-32 md:h-48 bg-gradient-to-b from-transparent to-black pointer-events-none z-20"></div>
      <div className="text-center z-10 hero-text-wrapper px-4 w-full">
        <h1 className="font-syne text-[7.8vw] sm:text-[8.5vw] md:text-[8vw] leading-none font-extrabold uppercase tracking-tighter whitespace-nowrap">
          KORE <span className="text-outline">ENGINE</span>
        </h1>
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] bg-white/5 rounded-full blur-[100px] -z-10"></div>
    </header>
  );
}
