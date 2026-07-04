import React from 'react';
import {
  Calculator, Sparkles, BookOpen, Star, ArrowRight, ShieldCheck,
  Compass, Sun, Hash, CalendarDays, Home, Layers, Wind, Hand, Book,
  Brain, FileText, Settings, Key, Lock
} from 'lucide-react';
import { Button } from './ui/Button';

interface CalculatorsViewProps {
  onNavigate: (tab: string) => void;
}

const CATEGORY_TABS = [
  { name: 'All Calculators', icon: Compass },
  { name: 'Astrology', icon: Sun },
  { name: 'Numerology', icon: Hash },
  { name: 'Panchang', icon: CalendarDays },
  { name: 'Vastu', icon: Home },
  { name: 'Tarot', icon: Layers },
  { name: 'Swar Vigyan', icon: Wind },
  { name: 'Palmistry', icon: Hand },
  { name: 'Lal Kitab', icon: Book }
];

const POPULAR_CALCULATORS = [
  {
    id: 'astrology-kundli',
    title: 'Kundli Calculator',
    description: 'Generate your detailed birth chart (Kundli) based on your date, time and place of birth.',
    image: 'https://images.unsplash.com/photo-1532968961962-8a0cb3a2d4f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Janam Kundli', 'Graha Positions', 'Manglik Check'],
    badge: 'MOST USED',
    bg: 'bg-[#1A1A1A]'
  },
  {
    id: 'numerology',
    title: 'Birth Number Calculator',
    description: 'Find your Birth Number and know your life path, personality, strengths and challenges.',
    image: 'https://images.unsplash.com/photo-1614729939124-03290b56c9ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Birth Number', 'Life Path Number', 'Lucky Number'],
    badge: 'POPULAR',
    bg: 'bg-[#2A1810]'
  },
  {
    id: 'tarot',
    title: 'Tarot Card Calculator',
    description: 'Get instant answers and guidance through the wisdom of Tarot cards.',
    image: 'https://images.unsplash.com/photo-1627341398863-71ab5e5eb803?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['One Card Reading', 'Three Card Spread', 'Daily Guidance'],
    badge: 'TRENDING',
    bg: 'bg-[#111827]'
  }
];

const FEATURES = [
  { title: 'Ancient Wisdom', desc: 'with Modern Accuracy', icon: Star },
  { title: 'AI-Powered', desc: 'Smart Analysis', icon: Brain },
  { title: 'Easy to Use', desc: 'Instant Results', icon: ShieldCheck },
  { title: 'Trusted', desc: 'by Millions', icon: Star },
  { title: 'Private & Secure', desc: '100% Confidential', icon: Lock }
];

const STEPS = [
  { num: 1, title: 'Select Calculator', desc: 'Choose the calculator you want to use.', icon: FileText },
  { num: 2, title: 'Enter Details', desc: 'Fill in your accurate details.', icon: BookOpen },
  { num: 3, title: 'Calculate', desc: 'Click on calculate button.', icon: Settings },
  { num: 4, title: 'Get Results', desc: 'Receive instant and accurate insights.', icon: Key }
];

export function CalculatorsView({ onNavigate }: CalculatorsViewProps) {
  return (
    <div className="w-full bg-[var(--color-cream-bg)] min-h-screen pb-20 font-sans">

      {/* 1. Premium Hero Banner */}
      <section className="relative w-full h-[550px] lg:h-[600px] bg-[#FAF3E6] flex flex-col justify-center overflow-hidden border-b border-[var(--color-border-light)]">
        <div className="absolute inset-0 z-0 flex justify-end">
          <div
            className="w-full relative overflow-hidden bg-[var(--color-cream-bg)] -mt-30"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(253, 247, 236, 0.95) 0%, rgba(253, 247, 236, 0.7) 50%, rgba(253, 247, 236, 0.1) 100%), url("/bg%20image.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
          backgroundRepeat: 'no-repeat'
        }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF3E6] via-[#FAF3E6]/95 to-transparent z-0"></div>

        {/* Decorative Golden Orbs */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className=" mx-auto px-6 relative z-10 w-full pt-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[var(--color-text-heading)] leading-[1.1] mb-2 tracking-tight">
              Powerful Calculators.
            </h1>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-[1.2] mb-6 tracking-tight bg-gradient-to-r from-[#B46714] via-[#D4A017] to-[#F59E0B] bg-clip-text text-transparent pb-2">
              Ancient Wisdom. Instant Answers.
            </h2>

            <p className="text-[var(--color-text-heading)]/80 text-base md:text-lg mb-10 max-w-lg leading-relaxed font-medium">
              Accurate, easy-to-use and AI enhanced calculators to guide you in every aspect of life.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-6 max-w-xl">
              {[
                { title: '100% Accurate', subtitle: 'Calculations' },
                { title: 'AI-Powered', subtitle: 'Results' },
                { title: 'Ancient Knowledge', subtitle: '+ Modern Technology' }
              ].map((badge, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full border border-[var(--color-gold-primary)]/30 bg-white/50 backdrop-blur-sm flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-[var(--color-gold-primary)]" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[var(--color-text-heading)]">{badge.title}</div>
                    <div className="text-xs text-[var(--color-text-body)]">{badge.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 2. Category Tabs */}
      <div className=" mx-auto px-6 relative z-20 -mt-14">
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.15)] border border-white p-2 flex overflow-x-auto gap-2 no-scrollbar snap-x snap-mandatory scroll-smooth">
          {CATEGORY_TABS.map((cat, idx) => (
            <button
              key={idx}
              className={`group snap-start shrink-0 flex flex-col items-center justify-center min-w-[110px] sm:min-w-[120px] py-5 rounded-2xl transition-all duration-300 relative overflow-hidden ${idx === 0
                ? 'bg-gradient-to-b from-[#FFF8ED] to-white border-b-[3px] border-[var(--color-gold-primary)] shadow-[0_4px_15px_-3px_rgba(212,160,23,0.15)]'
                : 'hover:bg-white hover:shadow-[0_4px_20px_-5px_rgba(0,0,0,0.08)] hover:-translate-y-1 text-gray-500 bg-transparent'
                }`}
            >
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-[var(--color-gold-primary)]/5 to-transparent ${idx === 0 ? 'opacity-100' : ''}`}></div>
              <cat.icon className={`w-8 h-8 mb-2.5 stroke-1 transition-transform duration-300 group-hover:scale-110 relative z-10 ${idx === 0 ? 'text-[var(--color-gold-primary)] drop-shadow-sm' : 'text-[var(--color-gold-hover)]'}`} />
              <span className={`text-xs font-bold uppercase tracking-wider relative z-10 ${idx === 0 ? 'text-[var(--color-text-heading)]' : 'text-gray-500 group-hover:text-[var(--color-text-heading)]'}`}>
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Popular Calculators Grid */}
      <section className=" mx-auto px-6 mt-20 mb-16 relative">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-3">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[var(--color-gold-primary)]"></div>
            <Sparkles className="w-5 h-5 text-[var(--color-gold-primary)]" />
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[var(--color-gold-primary)]"></div>
          </div>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-[var(--color-text-heading)]">Our Most Popular Calculators</h3>
          <p className="text-[var(--color-text-body)] mt-3">Designed to provide you accurate insights and clarity</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {POPULAR_CALCULATORS.map((calc, idx) => (
            <div
              key={idx}
              onClick={() => onNavigate(calc.id)}
              className="bg-white rounded-[24px] border border-[var(--color-border-light)] overflow-hidden hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] transition-all duration-500 hover:-translate-y-2 cursor-pointer flex flex-col group h-full"
            >
              <div className={`relative h-64 w-full overflow-hidden ${calc.bg} p-6 flex items-center justify-center`}>
                {/* Fallback image styling for premium feel */}
                <div className="absolute inset-0 opacity-60 mix-blend-overlay group-hover:scale-110 transition-transform duration-700">
                  <img src={calc.image} alt={calc.title} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <div className="absolute top-4 left-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-md backdrop-blur-md z-10">
                  {calc.badge}
                </div>
                <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 z-10">
                  <Calculator className="w-4 h-4" />
                </div>
              </div>

              <div className="p-8 flex flex-col flex-1">
                <h4 className="font-serif font-bold text-2xl text-[var(--color-text-heading)] mb-3 group-hover:text-[var(--color-gold-primary)] transition-colors">
                  {calc.title}
                </h4>
                <p className="text-[var(--color-text-body)] text-sm mb-6 leading-relaxed line-clamp-2">
                  {calc.description}
                </p>

                <div className="grid grid-cols-2 gap-y-3 gap-x-2 mb-8">
                  {calc.tags.map((tag, tIdx) => (
                    <div key={tIdx} className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-orange-50 flex items-center justify-center shrink-0">
                        <FileText className="w-2.5 h-2.5 text-[var(--color-gold-primary)]" />
                      </div>
                      <span className="text-xs text-[var(--color-text-body)] font-medium truncate">{tag}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto">
                  <button className="w-full py-4 bg-gradient-to-r from-[#D4A017] to-[#F59E0B] text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-[0_8px_20px_-6px_rgba(212,160,23,0.4)] group-hover:shadow-[0_12px_25px_-6px_rgba(212,160,23,0.5)] transition-all">
                    Calculate Now <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Why Use Our Calculators Strip */}
      <section className="  mx-auto px-6 mb-20">
        <div className="bg-[#FAF3E6] border border-[#f0e4cf] rounded-[32px] p-8 lg:p-12 relative overflow-hidden shadow-sm">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[url('/bg%20image.png')] bg-cover opacity-5 pointer-events-none mix-blend-multiply"></div>

          <h3 className="text-center font-serif font-bold text-2xl md:text-3xl text-[var(--color-text-heading)] mb-10 relative z-10">
            Why Use Our Calculators?
          </h3>

          <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 relative z-10">
            {FEATURES.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-[var(--color-gold-primary)]/30 flex items-center justify-center bg-white shrink-0">
                  <feature.icon className="w-5 h-5 text-[var(--color-gold-primary)]" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[var(--color-text-heading)]">{feature.title}</h4>
                  <p className="text-xs text-[var(--color-text-body)] mt-0.5">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. How It Works Steps */}
      <section className="  mx-auto px-6 mb-24 relative">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-3">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[var(--color-gold-primary)]"></div>
            <Sparkles className="w-5 h-5 text-[var(--color-gold-primary)]" />
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[var(--color-gold-primary)]"></div>
          </div>
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-[var(--color-text-heading)]">How It Works?</h3>
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-12 left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-border-light)] to-transparent border-t-2 border-dashed border-[#ECE3D4] z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center group">
                <div className="w-24 h-24 bg-white rounded-3xl shadow-lg border border-[#ECE3D4] flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center relative">
                    <step.icon className="w-7 h-7 text-[var(--color-gold-primary)]" />
                    <div className="absolute -top-3 -right-3 w-7 h-7 bg-white rounded-full shadow-sm border border-[#ECE3D4] flex items-center justify-center text-[10px] font-bold text-[var(--color-text-heading)]">
                      0{step.num}
                    </div>
                  </div>
                </div>
                <h4 className="font-bold text-lg text-[var(--color-text-heading)] mb-2">{step.title}</h4>
                <p className="text-sm text-[var(--color-text-body)] max-w-[200px] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Bottom CTA Banner */}
      <section className="  mx-auto px-6 mb-24">
        <div className="bg-gradient-to-r from-[#B46714] via-[#D4A017] to-[#F59E0B] rounded-[32px] p-8 lg:p-12 flex flex-col md:flex-row items-center justify-between relative overflow-hidden text-white shadow-2xl min-h-[220px]">
          {/* Meditating Figure Overlay */}
          <div className="absolute left-0 bottom-0 opacity-40 mix-blend-overlay h-[300px] w-[300px] pointer-events-none">
            <img src="/bg%20image.png" alt="Decoration" loading="lazy" className="w-full h-full object-cover" />
          </div>

          <div className="absolute top-0 right-0 opacity-30 mix-blend-overlay h-full w-[400px] pointer-events-none">
            <img src="/bg%20image.png" alt="Decoration" loading="lazy" className="w-full h-full object-cover" />
          </div>

          <div className="relative z-10 flex-1 md:pr-10 text-center md:text-left mb-8 md:mb-0">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4 text-white leading-tight">
              Get Deeper Insights with <br /> Personalized Guidance!
            </h2>
            <p className="text-white/90 text-sm md:text-base max-w-xl font-medium">
              Talk to our expert astrologers for more clarity and remedies.
            </p>
          </div>

          <div className="relative z-10 shrink-0">
            <button className="px-8 py-4 bg-white text-[var(--color-gold-hover)] hover:bg-gray-50 rounded-xl font-bold shadow-xl transition-all duration-300 hover:scale-105 flex items-center gap-2">
              Consult Now <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
