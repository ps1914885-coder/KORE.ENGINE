'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    period: 'DEC 2025 – PRESENT',
    title: 'A POLISHED ENGINE',
    description:
      'Every part refined into one smooth engine: inquiries welcomed, follow-ups handled, clients always cared for.',
    company: 'KORE ENGINE',
  },
  {
    period: 'APR 2025 – DEC 2025',
    title: 'THE CORE PILLARS',
    description:
      'The idea took shape. We defined the offer, built the systems and brought in the people to carry it forward.',
    company: 'TAKING SHAPE',
  },
  {
    period: 'MAY 2023 – APR 2025',
    title: 'A SIMPLE IDEA',
    description:
      'We began with one idea: to help businesses grow by making sure no opportunity ever goes unanswered.',
    company: 'THE BEGINNING',
  },
];

export default function ExperienceSection() {
  useEffect(() => {
    const isMobile = window.innerWidth <= 768;
    // Set initial state
    gsap.set('.exp-item', isMobile ? { y: 24, opacity: 0 } : { x: -50, opacity: 0 });
    
    // Animate to visible
    gsap.to('.exp-item', {
      scrollTrigger: {
        trigger: '#experience',
        start: isMobile ? 'top 90%' : 'top 70%',
      },
      x: 0,
      y: 0,
      opacity: 1,
      duration: isMobile ? 0.8 : 1.2,
      stagger: isMobile ? 0.15 : 0.3,
      ease: 'power4.out',
    });
  }, []);

  return (
    <section
      id="experience"
      className="w-full px-6 md:px-20 py-20 md:py-32 bg-void border-t border-white/5"
    >
      <div className="flex flex-col md:flex-row gap-10 md:gap-20">
        <div className="md:w-1/3">
          <h2 className="font-syne text-4xl sm:text-5xl md:text-7xl font-bold uppercase sticky top-32">
            The
            <br />
            <span className="text-outline">Journey</span>
          </h2>
        </div>

        <div className="md:w-2/3 md:pl-12 lg:pl-20 xl:pl-32 flex flex-col">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="exp-item group border-b border-white/10 py-8 md:py-12 flex flex-col md:flex-row md:items-center justify-between hover-target"
            >
              <div className="flex flex-col">
                <span className="font-mono text-xs text-white/40 mb-2 uppercase tracking-widest">
                  {exp.period}
                </span>
                <h3 className="font-syne text-2xl sm:text-3xl md:text-5xl font-bold uppercase group-hover:text-outline transition-all duration-300 break-words">
                  {exp.title}
                </h3>
                <p className="text-base md:text-lg opacity-60 mt-3 md:mt-4 max-w-lg">{exp.description}</p>
              </div>
              <div className="mt-4 md:mt-0 text-left md:text-right">
                <span className="font-syne text-base md:text-xl font-semibold opacity-40 uppercase">
                  {exp.company}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
