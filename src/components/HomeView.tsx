import React, { useState } from 'react';
import { Star, Clock, Users, Play, ChevronRight, MessageCircle, CheckCircle, ArrowRight } from 'lucide-react';
import { Language, t } from '../localization';
import { Button } from './ui/Button';
import { Card, CardContent } from './ui/Card';
import { Badge } from './ui/Badge';
import { IconCircle } from './ui/IconCircle';

interface HomeViewProps {
  onNavigate: (tab: string) => void;
  language: Language;
  theme?: string;
}

export default function HomeView({ onNavigate, language }: HomeViewProps) {
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleRegisterWebinar = (webinarTitle: string) => {
    setSuccessMessage(`Congratulations! You have successfully booked a seat for "${webinarTitle}".`);
    setTimeout(() => {
      setSuccessMessage(null);
    }, 5000);
  };

  const webinars = [
    { id: "webinar-1", title: "Mega Astrology Webinar", date: "Sat, 4 Jul", time: "1:00 PM", price: "₹99", originalPrice: "₹999", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80", tag: "LIMITED SEATS", status: "Starts in 3 days" },
    { id: "webinar-2", title: "Kundli Pathshala Webinar", date: "4th July, 2026", time: "7:30 PM", price: "₹11", originalPrice: "₹99", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&auto=format&fit=crop&q=80", tag: "", status: "" },
    { id: "webinar-3", title: "Mega Numerology Webinar", date: "2nd & 3rd July, 2026", time: "9:00 PM", price: "₹99", originalPrice: "₹999", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80", tag: "", status: "" },
    { id: "webinar-4", title: "Palmistry Webinar", date: "Fri, 3 Jul", time: "8:00 PM", price: "₹49", originalPrice: "₹999", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&auto=format&fit=crop&q=80", tag: "", status: "" }
  ];

  const popularCourses = [
    { id: "course-1", title: "Introduction to Astrology", desc: "Beginner-friendly astrology course covering houses, signs, and planets. Learn to read birth charts and...", duration: "2+ Hours", learners: "2,00,000+", rating: "4.9", reviews: "2,200+", price: "₹199", tag: "Basic", image: "/astrology-course.png", details: "1 Year Access • Certificate Included • Live Practice" },
    { id: "course-2", title: "Learn Numerology with the Basic Numerology Course", desc: "Understand how numbers influence personality, relationships, and life decisions with this beginner-...", duration: "4 Hours", learners: "2,00,000+", rating: "4.7", reviews: "2,800+", price: "₹999", tag: "Basic", image: "/numerology-course.png", details: "1 Year Access • Certificate Included • Live Practice" },
    { id: "course-3", title: "Advanced Panchang Mastery Course", desc: "Predict Using Panchang Beyond Kundli Go beyond basic astrology and unlock the real power of...", duration: "25+ Hours", learners: "2,00,000+", rating: "4.8", reviews: "2,100+", price: "₹34999", tag: "Advanced", image: "/panchang-course.png", details: "1 Year Access • Certificate Included • Live Practice" }
  ];

  return (
    <div className="w-full bg-[var(--color-cream-bg)] pb-20 font-sans">

      {/* Toast Notification */}
      {successMessage && (
        <div className="fixed top-24 right-6 bg-[var(--color-success-green)] text-white px-6 py-3 rounded-xl shadow-xl z-50 animate-bounce font-medium">
          {successMessage}
        </div>
      )}

      {/* Floating WhatsApp / Chat Widgets */}
      <div className="fixed bottom-6 left-6 z-50">
        <button className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
          <MessageCircle className="w-8 h-8" />
        </button>
      </div>
      <div className="fixed bottom-6 right-6 z-50 flex items-end">
        <div className="bg-white p-3 rounded-l-xl rounded-tr-xl shadow-lg border border-[var(--color-border-light)] mr-2 mb-2 w-48 text-sm relative">
          <p className="font-bold text-[var(--color-text-heading)]">We're Online!</p>
          <p className="text-[var(--color-text-body)] text-xs">How may I help you today?</p>
          <div className="absolute -right-2 bottom-2 w-4 h-4 bg-white transform rotate-45 border-r border-b border-[var(--color-border-light)]"></div>
        </div>
        <button className="w-14 h-14 bg-[var(--color-gold-primary)] text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
          <MessageCircle className="w-8 h-8" />
        </button>
      </div>

      {/* 1. Hero Section */}
      <section
        className="w-full relative overflow-hidden bg-[var(--color-cream-bg)] -mt-30"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(253, 247, 236, 0.95) 0%, rgba(253, 247, 236, 0.7) 50%, rgba(253, 247, 236, 0.1) 100%), url("/bg%20image.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="w-full  mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 lg:pt-32 lg:pb-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10">

          {/* Text Column */}
          <div className="flex flex-col items-start w-full min-w-0 z-20">
            <h3 className="text-[var(--color-gold-primary)] font-bold tracking-widest text-xs lg:text-sm uppercase mb-3 sm:mb-4">
              INDIA'S MOST TRUSTED ASTROLOGY INSTITUTE
            </h3>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold leading-tight mb-4 sm:mb-6 text-[var(--color-text-heading)] drop-shadow-sm w-full break-words tracking-tight">
              Turn your curiosity about the cosmos into a <span className="text-[var(--color-gold-primary)]">certified skill</span>
            </h1>
            <p className="text-base sm:text-lg text-[var(--color-text-body)] mb-8 sm:mb-10 max-w-lg">
              Learn from India's finest occult scholars and get certified with globally recognized credentials.
            </p>

            {/* Checklist */}
            <div className="flex flex-col gap-3 mb-10 w-full sm:w-auto text-[var(--color-text-heading)] font-medium">
              <div className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-[var(--color-success-green)]" /> Live & Interactive Sessions</div>
              <div className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-[var(--color-success-green)]" /> AI Powered Learning</div>
              <div className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-[var(--color-success-green)]" /> Certification & Career Support</div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-10 sm:mb-12 w-full sm:w-auto">
              <Button onClick={() => onNavigate('explore')} variant="primary" size="lg" className="w-full sm:w-auto">
                Start Learning Now
              </Button>
              <Button
                onClick={() => onNavigate('explore')}
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                Explore Programs
              </Button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-[var(--color-border-light)] border-t border-b border-[var(--color-border-light)] py-8 w-full text-[var(--color-text-heading)]">
              <div className="lg:pr-6 flex flex-col items-center sm:items-start text-center sm:text-left">
                <h4 className="text-2xl sm:text-3xl font-bold font-serif mb-1">60+</h4>
                <p className="text-xs sm:text-sm text-[var(--color-text-body)]">Students</p>
              </div>
              <div className="lg:px-6 flex flex-col items-center sm:items-start text-center sm:text-left border-l border-[var(--color-border-light)] lg:border-none pl-4 lg:pl-6">
                <h4 className="text-2xl sm:text-3xl font-bold font-serif mb-1">70+</h4>
                <p className="text-xs sm:text-sm text-[var(--color-text-body)]">Expert Mentors</p>
              </div>
              <div className="lg:px-6 flex flex-col items-center sm:items-start text-center sm:text-left">
                <h4 className="text-2xl sm:text-3xl font-bold font-serif mb-1">100+</h4>
                <p className="text-xs sm:text-sm text-[var(--color-text-body)]">Courses</p>
              </div>
              <div className="lg:pl-6 flex flex-col items-center sm:items-start text-center sm:text-left border-l border-[var(--color-border-light)] lg:border-none pl-4 lg:pl-6">
                <div className="flex items-center gap-1 mb-1">
                  <h4 className="text-2xl sm:text-3xl font-bold font-serif">4.9</h4>
                  <Star className="w-5 h-5 fill-current text-[var(--color-star-yellow)]" />
                </div>
                <p className="text-xs sm:text-sm text-[var(--color-text-body)]">Rating</p>
              </div>
            </div>
          </div>

          {/* Image Column */}
          <div className="relative mt-8 lg:mt-0 flex justify-center items-end h-full min-h-[400px] lg:min-h-[600px] w-full min-w-0">
            {/* The background image now handles the decorative feel, we can keep the main hero image or adjust styling */}

            {/* Main Image */}
            <div className="relative z-5 h-full flex items-end justify-center w-full max-w-[800px] mx-auto pointer-events-auto">
              <img
                src="/hero-image.png"
                alt="Occult Scholar Instructor"
                className="w-full max-w-[400px] lg:max-w-[657px] h-auto max-h-[724px] lg:max-h-[600px] object-cover object-top filter brightness-105 contrast-105 drop-shadow-2xl"
                style={{
                  maskImage: 'linear-gradient(to top, transparent 0%, black 15%)',
                  WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 15%)'
                }}
              />
            </div>

            {/* Floating Info Card */}
            <Card className="absolute bottom-10 left-0 z-20 hidden md:flex flex-col p-4 w-48 shadow-xl">
              <span className="text-[10px] font-bold text-[var(--color-text-body)] mb-1">India's Most Trusted</span>
              <span className="font-bold text-sm text-[var(--color-text-heading)] mb-2 leading-tight">Astrology Institute</span>
              <div className="flex -space-x-2 mb-1 mt-1">
                <div className="w-6 h-6 rounded-full bg-gray-200 border border-white"></div>
                <div className="w-6 h-6 rounded-full bg-gray-300 border border-white"></div>
                <div className="w-6 h-6 rounded-full bg-[var(--color-gold-primary)] border border-white flex items-center justify-center text-[8px] text-white font-bold">+</div>
              </div>
              <span className="text-xs font-bold text-[var(--color-gold-primary)] mt-1">600K+ Students</span>
            </Card>
          </div>

        </div>
      </section>

      {/* 2. Popular Courses */}
      <section className="  mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 text-center md:text-left">
          <div>
            <h4 className="text-[var(--color-gold-primary)] font-bold text-xs tracking-widest uppercase mb-2">TRENDING COURSES</h4>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-text-heading)] font-serif">Most Popular Courses</h2>
          </div>
          <a href="#" className="text-[var(--color-gold-primary)] font-bold text-sm hover:underline mt-4 md:mt-0 flex items-center justify-center md:justify-end">View All Courses <ArrowRight className="w-4 h-4 ml-1" /></a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {popularCourses.map((course, index) => (
            <Card key={course.id} className="flex flex-col h-full hover:-translate-y-1 transition-transform duration-300">
              {/* Image Header */}
              <div className="relative h-48 w-full shrink-0 p-2">
                <img src={course.image} alt={course.title} loading="lazy" className="w-full h-full object-cover rounded-xl" />
                {course.tag && (
                  <div className="absolute top-4 left-4">
                    <Badge variant={course.tag === 'Basic' ? 'basic' : 'advanced'}>{course.tag}</Badge>
                  </div>
                )}
              </div>

              {/* Card Content */}
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-bold text-base text-[var(--color-text-heading)] mb-4 leading-snug line-clamp-2 min-h-[44px]">{course.title}</h3>

                <div className="flex items-center text-[var(--color-text-body)] text-xs mb-4 space-x-4 font-medium">
                  <div className="flex items-center"><Clock className="w-3.5 h-3.5 mr-1 text-[var(--color-gold-primary)]" /> {course.duration}</div>
                  <div className="flex items-center"><Users className="w-3.5 h-3.5 mr-1 text-[var(--color-gold-primary)]" /> {course.learners}</div>
                </div>

                <div className="mt-auto flex justify-between items-end pt-4 border-t border-[var(--color-border-light)]">
                  <div className="flex items-center">
                    <span className="font-bold text-sm text-[var(--color-text-heading)]">{course.rating}</span>
                    <Star className="w-3.5 h-3.5 text-[var(--color-star-yellow)] fill-current ml-1" />
                  </div>
                  <div className="font-bold text-lg text-[var(--color-text-heading)]">{course.price}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 3. Upcoming Webinars */}
      <section className="  mx-auto px-6 py-10 text-center">
        <h4 className="text-[var(--color-gold-primary)] font-bold text-xs tracking-widest uppercase mb-2">LIVE & INTERACTIVE</h4>
        <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-text-heading)] font-serif mb-12">Upcoming Webinars</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left max-w-5xl mx-auto">
          {webinars.slice(0, 3).map(webinar => (
            <Card key={webinar.id} className="flex flex-col hover:-translate-y-1 transition-transform duration-300">
              <div className="relative h-48 w-full p-2 pb-0">
                <img src={webinar.image} alt={webinar.title} loading="lazy" className="w-full h-full object-cover rounded-xl" />
                <div className="absolute top-4 left-4">
                  <Badge variant="live">LIVE</Badge>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-bold text-[17px] text-[var(--color-text-heading)] mb-4 leading-snug min-h-[48px]">{webinar.title}</h3>
                <div className="text-[var(--color-text-body)] text-xs mb-4 font-medium flex items-center">
                  <Clock className="w-4 h-4 mr-2 text-[var(--color-gold-primary)]" /> {webinar.date} • {webinar.time}
                </div>
                <div className="flex items-center mb-6 pt-4 border-t border-[var(--color-border-light)]">
                  <span className="font-bold text-xl text-[var(--color-text-heading)] mr-2">{webinar.price}</span>
                  <span className="text-sm text-[var(--color-price-gray)] line-through">{webinar.originalPrice}</span>
                  <div className="ml-auto text-right">
                    <span className="text-[9px] text-[var(--color-text-body)] block uppercase">Seats Left</span>
                    <span className="text-sm font-bold text-[var(--color-text-heading)]">120</span>
                  </div>
                </div>
                <Button
                  onClick={() => handleRegisterWebinar(webinar.title)}
                  variant="primary"
                  className="w-full mt-auto"
                >
                  Register Now
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 4. Free Tools (Calculators) */}
      <section className="w-full py-20 mt-10">
        <div className="  mx-auto px-6 text-center">
          <h4 className="text-[var(--color-gold-primary)] font-bold text-xs tracking-widest uppercase mb-2">EXPLORE</h4>
          <h2 className="text-3xl md:text-4xl font-bold font-serif mb-12 text-[var(--color-text-heading)]">
            Try <span className="text-[var(--color-gold-primary)]">Free Tools</span> before you learn
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {/* Tool 1 */}
            <Card className="p-6 hover:shadow-lg transition-shadow flex">
              <div className="mr-5 mt-1">
                <IconCircle icon={<div className="-rotate-45 font-bold text-xl">12</div>} className="rotate-45" size="md" variant="solid" />
              </div>
              <div className="flex-1 flex flex-col items-start">
                <h3 className="font-bold text-[var(--color-text-heading)] mb-2">Numerology Calculator</h3>
                <p className="text-sm text-[var(--color-text-body)] mb-6 leading-relaxed">Unlock your personality, life purpose, and destiny in seconds</p>
                <Button onClick={() => onNavigate('numerology')} variant="outline" size="sm" className="mt-auto">
                  Try for free →
                </Button>
              </div>
            </Card>

            {/* Tool 2 */}
            <Card className="p-6 hover:shadow-lg transition-shadow flex">
              <div className="mr-5 mt-1">
                <IconCircle icon={<Star className="w-6 h-6" />} size="md" variant="solid" />
              </div>
              <div className="flex-1 flex flex-col items-start">
                <h3 className="font-bold text-[var(--color-text-heading)] mb-2">Tarot Calculator</h3>
                <p className="text-sm text-[var(--color-text-body)] mb-6 leading-relaxed">Guidance for Love, Career, Health and Life through Tarot Reading</p>
                <Button onClick={() => onNavigate('tarot')} variant="outline" size="sm" className="mt-auto">
                  Try for free →
                </Button>
              </div>
            </Card>

            {/* Tool 3 */}
            <Card className="p-6 hover:shadow-lg transition-shadow flex">
              <div className="mr-5 mt-1">
                <IconCircle icon={<div className="-rotate-45 font-bold text-xl">9</div>} className="rotate-45" size="md" variant="solid" />
              </div>
              <div className="flex-1 flex flex-col items-start">
                <h3 className="font-bold text-[var(--color-text-heading)] mb-2">Ram Shalaka Calculator</h3>
                <p className="text-sm text-[var(--color-text-body)] mb-6 leading-relaxed">Find Answers and Clarity Through Shri Ram Shalaka</p>
                <Button onClick={() => onNavigate('ram-shalaka')} variant="outline" size="sm" className="mt-auto">
                  Try for free →
                </Button>
              </div>
            </Card>
          </div>

          <div className="mt-12">
            <Button onClick={() => onNavigate('astrology-kundli')} variant="outline" size="lg">
              Explore more calculators <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
}
