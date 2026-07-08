import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Globe, ChevronDown, User, Search, Moon, Sun, ArrowRight, Gift, Clock, Sparkles } from 'lucide-react';
import { UserProfile, Notification } from '../types';
import { useAuthStore } from '../store/authStore';
import { Language, t } from '../localization';
import { Button } from './ui/Button';
import { IconCircle } from './ui/IconCircle';

interface HeaderProps {
  currentUser: UserProfile;
  notifications: Notification[];
  onSwitchRole: (role: 'student' | 'instructor' | 'admin') => void;
  onNavigate: (tab: string) => void;
  activeTab: string;
  onClearNotifications: () => void;
  onCartClick?: () => void;
  cartCount?: number;
  language: Language;
  theme?: string;
  onToggleTheme?: () => void;
  onLanguageChange: (lang: Language) => void;

}

export default function Header({
  currentUser,
  onNavigate,
  activeTab,
  onCartClick,
  cartCount,
  language,
  onLanguageChange,
  theme,
  onToggleTheme
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { openAuthModal } = useAuthStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isCalculatorTab = ['jyotish', 'astrology-kundli', 'astrology-planetary', 'astrology-panchang', 'numerology', 'ram-shalaka', 'tarot', 'calculators'].includes(activeTab);

  const navBtnClass = (active: boolean) => {
    return `text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${active ? 'text-[var(--color-gold-primary)] border-b-2 border-[var(--color-gold-primary)] pb-[22px] pt-[24px]' : 'text-[var(--color-text-body)] hover:text-[var(--color-gold-primary)] py-[23px]'
      }`;
  };

  const subNavBtnClass = (active: boolean) => {
    return `text-sm transition-colors cursor-pointer whitespace-nowrap ${active ? 'text-[var(--color-gold-primary)] font-semibold' : 'text-[var(--color-text-body)] hover:text-[var(--color-gold-primary)]'
      }`;
  };

  // Fake countdown for announcement bar
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 15, seconds: 10 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else {
          seconds = 59;
          if (minutes > 0) minutes--;
          else {
            minutes = 59;
            if (hours > 0) hours--;
          }
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-50 flex flex-col select-none">
      {/* Top Announcement Bar */}
      <div className="w-full bg-[var(--color-dark-brown)] text-[var(--color-cream-bg)] py-2 px-4 hidden sm:flex items-center justify-center text-sm font-medium">
        <div className="flex items-center justify-center   mx-auto w-full gap-4 md:gap-8">
          <div className="flex items-center gap-2">
            <Gift className="w-4 h-4 text-[var(--color-gold-primary)]" />
            <span>🔥 Guru Purnima Special Offer — <span className="font-bold">Flat 70% OFF</span> on All Courses! Ends in</span>
          </div>

          <div className="flex items-center gap-1.5 font-bold">
            <span className="bg-white/10 px-2 py-1 rounded text-[var(--color-gold-primary)]">{String(timeLeft.hours).padStart(2, '0')}</span>
            <span>:</span>
            <span className="bg-white/10 px-2 py-1 rounded text-[var(--color-gold-primary)]">{String(timeLeft.minutes).padStart(2, '0')}</span>
            <span>:</span>
            <span className="bg-white/10 px-2 py-1 rounded text-[var(--color-gold-primary)]">{String(timeLeft.seconds).padStart(2, '0')}</span>
          </div>

          <Button variant="primary" size="sm" className="h-8 text-xs bg-[var(--color-gold-primary)] hover:bg-[var(--color-gold-hover)] text-white ml-2 rounded-full hidden md:inline-flex" onClick={() => onNavigate('explore')}>
            Claim Offer <ArrowRight className="w-3 h-3 ml-1" />
          </Button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className={`w-full mx-auto px-6 h-[80px] flex items-center justify-between transition-all duration-300 ${isScrolled ? 'bg-[rgba(255,255,255,0.85)] backdrop-blur-[16px] shadow-[var(--shadow-md)] border-b border-transparent' : 'bg-[var(--color-card-white)] border-b border-[var(--color-border-light)]'}`}>

        {/* Brand Logo */}
        <div
          onClick={() => onNavigate('home')}
          className="flex items-center space-x-3 cursor-pointer shrink-0"
        >
          <div className="flex flex-col items-center">
            <span className="text-2xl font-serif font-bold text-[var(--color-text-heading)] leading-tight tracking-tight flex items-center gap-2">
              <img 
                src="/logo.png" 
                alt="Sanatan Gurukulam" 
                className="w-16 h-16 object-contain shrink-0" 
              />
              Sanatan<span className="text-[var(--color-gold-primary)]">Gurukulam</span>
            </span>
            <span className="text-[9px] uppercase tracking-[0.2em] text-[var(--color-text-body)] mt-0.5">Rise To The Elite</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-4 xl:space-x-8 h-full">
          <button onClick={() => onNavigate('home')} className={navBtnClass(activeTab === 'home')}>
            About Us
          </button>
          <button onClick={() => onNavigate('explore')} className={navBtnClass(activeTab === 'explore') + " flex items-center gap-1"}>
            Courses <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>
          <button onClick={() => onNavigate('calculators')} className={navBtnClass(isCalculatorTab)}>
            Calculators
          </button>
          <button onClick={() => onNavigate('home')} className={navBtnClass(activeTab === 'free-masterclass')}>
            Free Masterclass
          </button>

          {/* More Features Mega Menu Dropdown */}
          <div className="relative h-full flex items-center group">
            <button className={navBtnClass(false) + " flex items-center gap-1"}>
              More Features <ChevronDown className="w-4 h-4 text-gray-400 group-hover:rotate-180 transition-transform duration-300" />
            </button>
            <div className="absolute top-[80px] left-1/2 -translate-x-1/2 w-[550px] bg-white border border-[var(--color-border-light)] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] rounded-2xl p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-4 before:content-[''] before:absolute before:-top-6 before:left-0 before:w-full before:h-6 cursor-default z-50">
              <div className="grid grid-cols-3 gap-8">
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-gold-primary)] mb-4 border-b border-[var(--color-border-light)] pb-2">Community</h4>
                  <div className="space-y-3">
                    <button className="block text-sm text-[var(--color-text-body)] hover:text-[var(--color-text-heading)] hover:font-bold hover:translate-x-1 transition-all text-left w-full">Blogs</button>
                    <button className="block text-sm text-[var(--color-text-body)] hover:text-[var(--color-text-heading)] hover:font-bold hover:translate-x-1 transition-all text-left w-full">News</button>
                    <button className="block text-sm text-[var(--color-text-body)] hover:text-[var(--color-text-heading)] hover:font-bold hover:translate-x-1 transition-all text-left w-full">Events</button>
                  </div>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-gold-primary)] mb-4 border-b border-[var(--color-border-light)] pb-2">Calculators</h4>
                  <div className="space-y-3">
                    <button onClick={() => onNavigate('astrology-kundli')} className="block text-sm text-[var(--color-text-body)] hover:text-[var(--color-text-heading)] hover:font-bold hover:translate-x-1 transition-all text-left w-full">Astrology</button>
                    <button onClick={() => onNavigate('numerology')} className="block text-sm text-[var(--color-text-body)] hover:text-[var(--color-text-heading)] hover:font-bold hover:translate-x-1 transition-all text-left w-full">Numerology</button>
                    <button onClick={() => onNavigate('tarot')} className="block text-sm text-[var(--color-text-body)] hover:text-[var(--color-text-heading)] hover:font-bold hover:translate-x-1 transition-all text-left w-full">Tarot</button>
                  </div>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-gold-primary)] mb-4 border-b border-[var(--color-border-light)] pb-2">Advanced Studies</h4>
                  <div className="space-y-3">
                    <button onClick={() => onNavigate('astrology-panchang')} className="block text-sm text-[var(--color-text-body)] hover:text-[var(--color-text-heading)] hover:font-bold hover:translate-x-1 transition-all text-left w-full">Panchang</button>
                    <button className="block text-sm text-[var(--color-text-body)] hover:text-[var(--color-text-heading)] hover:font-bold hover:translate-x-1 transition-all text-left w-full">Blank Chart</button>
                    <button className="block text-sm text-[var(--color-text-body)] hover:text-[var(--color-text-heading)] hover:font-bold hover:translate-x-1 transition-all text-left w-full">Swar Vigyan</button>
                    <button className="block text-sm text-[var(--color-text-body)] hover:text-[var(--color-text-heading)] hover:font-bold hover:translate-x-1 transition-all text-left w-full">Vastu</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button onClick={() => onNavigate('home')} className={navBtnClass(activeTab === 'partner') + " flex items-center gap-2"}>
            Partner With Us <span className="bg-gradient-to-r from-red-600 to-orange-500 text-white text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider font-bold shadow-sm">NEW</span>
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center space-x-3 lg:space-x-4 shrink-0">

          <button className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full border border-[var(--color-border-light)] text-[var(--color-text-heading)] hover:bg-gray-50 transition-colors">
            <Search className="w-4 h-4" />
          </button>

          <button onClick={onToggleTheme} className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full border border-[var(--color-border-light)] text-[var(--color-text-heading)] hover:bg-gray-50 transition-colors">
            {theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          {currentUser && currentUser.id !== 'guest' ? (
            <div className="flex items-center gap-3 ml-2">
              <button onClick={() => {
                if (currentUser.role === 'admin' || currentUser.role === 'super_admin') onNavigate('admin-panel');
                else if (currentUser.role === 'instructor') onNavigate('instructor-panel');
                else onNavigate('student-portal');
              }} className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 overflow-hidden border border-[var(--color-border-light)]">
                {currentUser.avatarUrl ? <img src={currentUser.avatarUrl} alt="Avatar" className="w-full h-full object-cover" /> : <User className="w-5 h-5 text-[var(--color-gold-primary)]" />}
              </button>
              <Button onClick={() => onNavigate('explore')} variant="primary" className="hidden sm:flex">
                Explore Courses
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-3 ml-2">
              <Button onClick={() => openAuthModal('login')} variant="outline" className="hidden sm:flex rounded-full">
                Login
              </Button>
            </div>
          )}

          <button onClick={onCartClick} className="flex items-center justify-center w-10 h-10 rounded-full border border-[var(--color-border-light)] text-[var(--color-text-heading)] hover:bg-[var(--color-cream-bg)] transition-colors relative ml-1">
            <ShoppingCart className="w-4 h-4" />
            {cartCount ? (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[var(--color-gold-primary)] text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                {cartCount}
              </span>
            ) : null}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-[var(--color-text-body)] hover:text-[var(--color-gold-primary)]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

    </header>
  );
}
