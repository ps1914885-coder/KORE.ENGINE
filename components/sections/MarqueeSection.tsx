'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';

export default function MarqueeSection() {
  useEffect(() => {
    gsap.to('.marquee-wrapper', {
      xPercent: -50,
      ease: 'none',
      duration: 15,
      repeat: -1,
    });
  }, []);

  return (
    <section className="py-12 md:py-32 overflow-hidden border-y border-white/10">
      <div className="marquee-wrapper flex whitespace-nowrap opacity-80">
        <h1 className="font-syne text-[12vw] md:text-[10vw] font-bold uppercase text-outline pr-10">
          Meta Advertising • GoHighLevel • Appointwise • AI-Powered Workflows • Lead Conversion • CRM Automation • Patient Acquisition •
        </h1>
        <h1 className="font-syne text-[12vw] md:text-[10vw] font-bold uppercase text-outline pr-10">
          Meta Advertising • GoHighLevel • Appointwise • AI-Powered Workflows • Lead Conversion • CRM Automation • Patient Acquisition •
        </h1>
      </div>
    </section>
  );
}
