'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  {
    id: '01',
    title: 'DEMAND GENERATION',
    description:
      'Meta Ads Manager · Meta Business Suite · Creative Strategy · Video Editing',
  },
  {
    id: '02',
    title: 'LEAD CONVERSION SYSTEMS',
    description:
      'GoHighLevel · Appointwise · AI Workflows · Lead Qualification',
  },
  {
    id: '03',
    title: 'PATIENT LIFECYCLE MANAGEMENT',
    description:
      'CRM Automation · Patient Reactivation · Treatment Follow-ups · Review Automation',
  },
  {
    id: '04',
    title: 'APPOINTMENT INFRASTRUCTURE',
    description:
      'Calendar Integration · Automated Booking · Missed-Call Recovery · Lead Routing',
  },
];

export default function SkillsSection() {
  useEffect(() => {
    const isMobile = window.innerWidth <= 768;
    // Set initial state
    gsap.set('.skill-item', { y: isMobile ? 24 : 50, opacity: 0 });
    
    // Animate to visible
    gsap.to('.skill-item', {
      scrollTrigger: { trigger: '#skills', start: isMobile ? 'top 90%' : 'top 80%' },
      y: 0,
      opacity: 1,
      duration: isMobile ? 0.7 : 1,
      stagger: isMobile ? 0.12 : 0.2,
      ease: 'power4.out',
    });

    // Tablet touch interaction
    if (window.innerWidth >= 769 && window.innerWidth <= 1024) {
      const skillItems = document.querySelectorAll('.skill-item');
      skillItems.forEach((item) => {
        let isExpanded = false;
        item.addEventListener('click', () => {
          const content = item.querySelector('div:last-child') as HTMLElement;
          if (isExpanded) {
            content.style.maxHeight = '0';
            content.style.opacity = '0';
            isExpanded = false;
          } else {
            content.style.maxHeight = '10rem';
            content.style.opacity = '1';
            isExpanded = true;
          }
        });
      });
    }
  }, []);

  return (
    <section id="skills" className="w-full overflow-x-hidden px-6 md:px-20 py-16 md:py-32 bg-void">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-14 md:mb-20">
        <h2 className="font-syne text-[5.2vw] sm:text-[5.2vw] md:text-[4.8vw] lg:text-[3.3vw] xl:text-[3.7vw] 2xl:text-6xl font-bold uppercase leading-none">
          GROWTH
          <br />
          <span className="text-outline">INFRASTRUCTURE</span>
        </h2>
        <p className="max-w-xs lg:max-w-[280px] xl:max-w-xs text-xs sm:text-sm opacity-50 uppercase tracking-widest mt-2 lg:mt-0 shrink-0">
          ENGINEERED PATIENT ACQUISITION FOR MODERN DENTAL PRACTICES.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 border-t border-white/10">
        {skills.map((skill, index) => (
          <div
            key={skill.id}
            className={`skill-item group border-b border-white/10 py-8 md:py-10 flex flex-col hover-target ${
              index % 2 === 1 ? 'md:pl-10' : ''
            }`}
          >
            <div className="flex justify-between items-center gap-4 md:gap-6">
              <span className="text-xs opacity-40 font-mono shrink-0">{skill.id}</span>
              <h3 className="font-syne text-xl sm:text-2xl md:text-3xl lg:text-4xl uppercase text-right group-hover:italic transition-all duration-300">
                {skill.title}
              </h3>
            </div>
            <div className="mt-4 md:mt-6 max-h-40 md:max-h-0 opacity-100 md:opacity-0 overflow-hidden md:group-hover:max-h-40 md:group-hover:opacity-100 lg:group-hover:max-h-40 lg:group-hover:opacity-100 transition-all duration-500">
              <p className="text-sm md:text-xs lg:text-[13px] opacity-60">{skill.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
