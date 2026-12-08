'use client';

import { useState, useRef, KeyboardEvent } from 'react';

interface ChatMessage {
  text: string;
  isUser: boolean;
}

interface ChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Chatbot({ isOpen, onClose }: ChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { text: '> k_engine_init: online', isUser: false },
    {
      text: "Hello. I'm the K.ENGINE assistant. Ask me about our growth infrastructure, services, workflow, or how to connect.",
      isUser: false,
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const chatContentRef = useRef<HTMLDivElement>(null);

  const addMessage = (text: string, isUser: boolean) => {
    setMessages((prev) => [...prev, { text, isUser }]);
    setTimeout(() => {
      if (chatContentRef.current) {
        chatContentRef.current.scrollTop = chatContentRef.current.scrollHeight;
      }
    }, 100);
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim() !== '') {
      const input = inputValue.toLowerCase();
      addMessage(inputValue, true);
      setInputValue('');

      // Simulated AI Responses
      setTimeout(() => {
        if (
          input.includes('service') ||
          input.includes('skill') ||
          input.includes('infrastructure') ||
          input.includes('offer') ||
          input.includes('dental')
        ) {
          addMessage(
            'We engineer patient acquisition for modern dental practices: Meta Advertising, GoHighLevel, Appointwise, AI workflows, CRM automation, and missed-call recovery.',
            false
          );
        } else if (
          input.includes('ad') ||
          input.includes('meta') ||
          input.includes('demand') ||
          input.includes('lead')
        ) {
          addMessage(
            'Demand Generation & Lead Conversion: Meta Ads Manager, creative strategy, AI qualification workflows, and automated follow-ups so no inquiry goes unanswered.',
            false
          );
        } else if (
          input.includes('book') ||
          input.includes('appoint') ||
          input.includes('calendar') ||
          input.includes('crm') ||
          input.includes('reactivat') ||
          input.includes('review') ||
          input.includes('workflow') ||
          input.includes('automation')
        ) {
          addMessage(
            'Patient Lifecycle & Appointment Infrastructure: calendar integration, automated booking, treatment follow-ups, patient reactivation, and review automation.',
            false
          );
        } else if (
          input.includes('about') ||
          input.includes('journey') ||
          input.includes('mindset') ||
          input.includes('kore')
        ) {
          addMessage(
            'KORE ENGINE builds the engine behind your growth — turning every inquiry into a welcomed, booked patient so your team can finally breathe.',
            false
          );
        } else if (
          input.includes('contact') ||
          input.includes('email') ||
          input.includes('connect') ||
          input.includes('reach')
        ) {
          addMessage(
            "Reach us at korecrafts1@gmail.com or submit your brief in the Let's Connect form below.",
            false
          );
        } else if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
          addMessage('Hello! How can KORE ENGINE help grow your dental practice today?', false);
        } else {
          addMessage(
            "Command not recognized. Try: 'services', 'ads', 'automation', 'about', or 'contact'.",
            false
          );
        }
      }, 600);
    }
  };

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 md:inset-auto md:bottom-24 md:right-8 w-full md:w-[400px] h-[100dvh] md:h-[500px] bg-[#0a0a0a]/95 md:bg-[#0a0a0a]/90 backdrop-blur-xl border border-white/20 z-[60] rounded-none md:rounded-2xl flex flex-col overflow-hidden shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isOpen
          ? 'translate-y-0 opacity-100 pointer-events-auto visible'
          : 'translate-y-full opacity-0 pointer-events-none invisible'
      }`}
    >
      <div className="pt-[max(1rem,env(safe-area-inset-top))] pb-3 px-4 md:p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-50">
          K.ENGINE Console v1.0
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="hover-target w-11 h-11 -mr-2 flex items-center justify-center rounded-full text-2xl leading-none opacity-70 hover:opacity-100 active:scale-95 transition-all touch-manipulation"
        >
          ×
        </button>
      </div>

      <div
        ref={chatContentRef}
        className="flex-1 overflow-y-auto p-5 md:p-6 font-mono text-sm space-y-4 scroll-smooth"
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chat-msg ${
              msg.isUser ? 'text-white/40 text-right' : msg.text.startsWith('>') ? 'text-white/40 italic' : 'text-white/90'
            }`}
          >
            {!msg.isUser && !msg.text.startsWith('>') && '> '}
            {msg.text}
          </div>
        ))}
      </div>

      <div className="px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] md:p-4 border-t border-white/10 bg-white/5 flex gap-3">
        <span className="font-mono text-white/40 self-center tracking-tighter">CMD_&gt;</span>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message..."
          className="bg-transparent border-none outline-none flex-1 font-mono text-base md:text-xs uppercase tracking-widest text-white placeholder:opacity-20"
        />
      </div>
    </div>
  );
}
