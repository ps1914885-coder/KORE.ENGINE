'use client';

import { useEffect, useState, FormEvent } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  useEffect(() => {
    
    const textarea = document.querySelector('textarea');
    if (textarea) {
      textarea.addEventListener('input', function (this: HTMLTextAreaElement) {
        this.style.height = 'auto';
        this.style.height = this.scrollHeight + 'px';
      });
    }

    // Set initial state
    const formDivs = document.querySelectorAll('#contact-form > div');
    gsap.set(formDivs, { y: 30, opacity: 0 });
    
    // Animate to visible
    gsap.to(formDivs, {
      scrollTrigger: { trigger: '#contact-form', start: 'top 80%' },
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out',
    });
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const btn = form.querySelector('button');

    setStatus('sending');
    setErrorMessage('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/korecrafts1@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `New KORE ENGINE Inquiry from ${name || 'Website Visitor'}`,
          _replyto: email,
        }),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success === 'false' || result?.success === false) {
        throw new Error(result?.message || 'Unable to send message right now.');
      }

      setStatus('sent');
      form.reset();
      const textarea = form.querySelector('textarea');
      if (textarea) {
        textarea.style.height = 'auto';
      }
      if (btn) {
        gsap.to(btn, { scale: 1.05, duration: 0.2, yoyo: true, repeat: 1 });
      }
      setTimeout(() => setStatus('idle'), 3000);
    } catch {
      setStatus('error');
      setErrorMessage('Could not send automatically. Please email korecrafts1@gmail.com directly.');
    }
  };

  return (
    <footer
      id="contact"
      className="min-h-screen flex flex-col items-center justify-center relative px-6 pt-16 pb-28 md:py-32 text-center"
    >
      <div className="w-full max-w-4xl mx-auto">
        <h2 className="font-syne text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold uppercase leading-none mb-16 md:mb-20">
          Let&apos;s
          <br />
          <span className="text-outline">Connect</span>
        </h2>

        <form
          id="contact-form"
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 text-left mb-24"
        >
          <div className="relative border-b border-white/20 pb-4 focus-within:border-white transition-colors">
            <label htmlFor="name" className="block font-syne text-xs uppercase opacity-40 mb-2">
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              placeholder="JOHN DOE"
              className="bg-transparent w-full font-syne text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl uppercase outline-none placeholder:opacity-40 focus:placeholder:opacity-0 transition-all text-light"
            />
          </div>
          <div className="relative border-b border-white/20 pb-4 focus-within:border-white transition-colors">
            <label htmlFor="email" className="block font-syne text-xs uppercase opacity-40 mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              placeholder="HELLO@DOMAIN.COM"
              className="bg-transparent w-full font-syne text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl uppercase outline-none placeholder:opacity-40 focus:placeholder:opacity-0 transition-all text-light"
            />
          </div>
          <div className="relative border-b border-white/20 pb-4 focus-within:border-white transition-colors md:col-span-2">
            <label htmlFor="message" className="block font-syne text-xs uppercase opacity-40 mb-2">
              Project Brief
            </label>
            <textarea
              id="message"
              name="message"
              rows={1}
              required
              placeholder="TELL ME ABOUT THE PROJECT"
              className="bg-transparent w-full font-syne text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl uppercase outline-none placeholder:opacity-40 focus:placeholder:opacity-0 transition-all resize-none text-light"
            ></textarea>
          </div>
          <div className="md:col-span-2 flex flex-col items-center mt-8">
            <button
              type="submit"
              className="hover-target group relative overflow-hidden px-12 py-6 border border-white/20 rounded-full transition-all hover:border-white disabled:opacity-60"
              disabled={status === 'sending' || status === 'sent'}
            >
              <span className="relative z-10 font-syne text-base sm:text-xl uppercase font-bold group-hover:text-void transition-colors duration-300">
                {status === 'sending'
                  ? 'Sending...'
                  : status === 'sent'
                    ? 'Message Sent'
                    : 'Send Message'}
              </span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
            </button>
            {status === 'error' && errorMessage && (
              <p className="mt-4 text-xs font-mono uppercase tracking-widest text-white/60">
                {errorMessage}
              </p>
            )}
          </div>
        </form>

        <div className="flex flex-col items-center gap-4 pt-12 border-t border-white/10">
          <a 
            href="https://www.instagram.com/kore.engine/" 
            target="_blank"
            rel="noopener noreferrer"
            className="hover-target font-syne text-sm sm:text-base md:text-xl lg:text-3xl font-bold uppercase hover:text-outline transition-all break-all max-w-full overflow-auto"
          >
            KORE.ENGINE
          </a>
          <div className="flex gap-8 text-sm uppercase tracking-widest opacity-60 mt-2 mb-16">
            <a 
              href="https://mail.google.com/mail/?view=cm&fs=1&to=korecrafts1@gmail.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="hover-target hover:opacity-100"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
