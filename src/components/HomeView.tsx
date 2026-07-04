import React, { useState } from 'react';
import { Star, Clock, Users, Play, ChevronRight, MessageCircle, CheckCircle, ArrowRight, Shield, Award, ChevronDown } from 'lucide-react';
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
        <button className="w-12 h-12 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform" aria-label="WhatsApp Chat">
          <MessageCircle className="w-6 h-6" />
        </button>
      </div>
      <div className="fixed bottom-6 right-6 z-50 flex items-end">
        <div className="bg-white p-3 rounded-l-xl rounded-tr-xl shadow-lg border border-[var(--color-border-light)] mr-2 mb-2 w-auto min-w-[180px] max-w-[220px] text-sm relative">
          <p className="font-bold text-[var(--color-text-heading)] whitespace-nowrap">We're Online!</p>
          <p className="text-[var(--color-text-body)] text-xs">How may I help you today?</p>
          <div className="absolute -right-2 bottom-2 w-4 h-4 bg-white transform rotate-45 border-r border-b border-[var(--color-border-light)]"></div>
        </div>
        <button className="w-14 h-14 bg-[var(--color-gold-primary)] text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform shrink-0">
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
        <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-[var(--space-7)] pb-[var(--space-6)] lg:pt-32 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">

          {/* Text Column (Spans 6 cols) */}
          <div className="flex flex-col items-start w-full min-w-0 z-20 lg:col-span-6 bg-white/20 p-4 md:p-8 rounded-[var(--radius-lg)] backdrop-blur-sm lg:bg-transparent lg:backdrop-blur-none lg:p-0">
            <h3 className="text-[var(--color-gold-primary)] font-bold tracking-widest text-xs lg:text-sm uppercase mb-[var(--space-2)]">
              INDIA'S MOST TRUSTED ASTROLOGY INSTITUTE
            </h3>
            <h1 className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-serif font-bold leading-[1.2] mb-[var(--space-3)] text-[var(--color-text-heading)] w-full break-words tracking-tight">
              Turn your curiosity about the cosmos into a <span className="text-[var(--color-gold-primary)]">certified skill</span>
            </h1>
            <p className="text-base sm:text-lg text-[var(--color-text-body)] mb-[var(--space-4)] max-w-[550px] leading-relaxed">
              Learn from India's finest occult scholars and get certified with globally recognized credentials.
            </p>

            <div className="flex flex-col sm:flex-row gap-[var(--space-2)] mb-[var(--space-4)] w-full sm:w-auto">
              <Button onClick={() => onNavigate('explore')} variant="primary" size="lg" className="w-full sm:w-auto shadow-[var(--shadow-md)]">
                Start Learning Now
              </Button>
              <Button onClick={() => onNavigate('explore')} variant="outline" size="lg" className="w-full sm:w-auto bg-white/50 hover:bg-white/80 backdrop-blur-sm">
                Explore Programs
              </Button>
            </div>

            {/* Checklist */}
            <div className="flex flex-col gap-[var(--space-1)] mb-[var(--space-4)] w-full sm:w-auto text-[var(--color-text-body)] font-medium text-sm">
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[var(--color-success-green)]" /> Live & Interactive Sessions</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[var(--color-success-green)]" /> AI Powered Learning</div>
              <div className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[var(--color-success-green)]" /> Certification & Career Support</div>
            </div>

            <div className="flex items-center gap-6 pt-[var(--space-3)] border-t border-[var(--color-border-light)] w-full text-[var(--color-text-heading)]">
              <div className="flex flex-col">
                <h4 className="text-xl font-bold font-serif">600K+</h4>
                <p className="text-xs text-[var(--color-text-body)]">Students</p>
              </div>
              <div className="flex flex-col">
                <h4 className="text-xl font-bold font-serif">70+</h4>
                <p className="text-xs text-[var(--color-text-body)]">Mentors</p>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <h4 className="text-xl font-bold font-serif">4.9</h4>
                  <Star className="w-4 h-4 fill-current text-[var(--color-star-yellow)]" />
                </div>
                <p className="text-xs text-[var(--color-text-body)]">Rating</p>
              </div>
            </div>
            
            <div className="mt-[var(--space-2)] flex flex-wrap items-center gap-3">
              <div className="p-2 bg-[var(--color-card-white)] border border-[var(--color-border-light)] rounded-[var(--radius-sm)] shadow-[var(--shadow-sm)] flex items-center gap-2">
                 <Shield className="w-4 h-4 text-[var(--color-gold-primary)]" />
                 <span className="text-xs font-bold text-[var(--color-text-body)] uppercase tracking-wider">ISO 9001:2015</span>
              </div>
              <div className="p-2 bg-[var(--color-card-white)] border border-[var(--color-border-light)] rounded-[var(--radius-sm)] shadow-[var(--shadow-sm)] flex items-center gap-2">
                 <Award className="w-4 h-4 text-[var(--color-gold-primary)]" />
                 <span className="text-xs font-bold text-[var(--color-text-body)] uppercase tracking-wider">Govt Recognized</span>
              </div>
            </div>
          </div>

          {/* Image / Visual Column (Spans 6 cols) */}
          <div className="relative mt-[var(--space-5)] lg:mt-0 lg:col-span-6 flex justify-center items-center h-full min-h-[400px] w-full min-w-0">
            <div className="w-full h-full min-h-[450px] bg-white rounded-[var(--radius-lg)] shadow-2xl relative overflow-hidden group">
               <img src="public/hero imagev.jpeg" alt="Mentor teaching astrology" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
               <div className="absolute inset-0 bg-gradient-to-t from-[#140A28]/80 to-transparent"></div>
               <div className="absolute bottom-6 left-6 right-6">
                 <div className="bg-white/20 backdrop-blur-md rounded-xl p-4 border border-white/20 shadow-lg">
                   <div className="flex items-center gap-3 mb-2">
                     <div className="w-10 h-10 rounded-full bg-[var(--color-gold-primary)] flex items-center justify-center text-white font-bold font-serif text-xl">ॐ</div>
                     <div>
                       <h4 className="text-white font-bold text-sm">Acharya Vishwanath</h4>
                       <p className="text-white/80 text-xs">Vedic Astrology Expert</p>
                     </div>
                   </div>
                 </div>
               </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Popular Courses */}
      <section className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-[var(--space-7)]">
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
                <img src={course.image} alt="[PLACEHOLDER: course image]" loading="lazy" className="w-full h-full object-cover rounded-xl" />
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
      <section className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-[var(--space-7)] text-center">
        <h4 className="text-[var(--color-gold-primary)] font-bold text-xs tracking-widest uppercase mb-2">LIVE & INTERACTIVE</h4>
        <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-text-heading)] font-serif mb-12">Upcoming Webinars</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left max-w-5xl mx-auto">
          {webinars.slice(0, 3).map(webinar => (
            <Card key={webinar.id} className="flex flex-col hover:-translate-y-1 transition-transform duration-300">
              <div className="relative h-48 w-full p-2 pb-0">
                <img src={webinar.image} alt="[PLACEHOLDER: course image]" loading="lazy" className="w-full h-full object-cover rounded-xl" />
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
      <section className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-[var(--space-7)]">
        <div className="text-center">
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

      {/* Trust & Conversion Layout Slots */}
      <section className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-[var(--space-7)] border-t border-[var(--color-border-light)] mt-[var(--space-6)]">
        
        {/* Testimonials */}
        <div className="mb-[var(--space-7)] text-center">
          <h4 className="text-[var(--color-gold-primary)] font-bold text-xs tracking-widest uppercase mb-[var(--space-2)]">TESTIMONIALS</h4>
          <h2 className="text-3xl md:text-4xl font-bold font-serif mb-[var(--space-5)] text-[var(--color-text-heading)]">What Our Students Say</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {[
              { name: "Priya Sharma", role: "Astrology Practitioner", text: "The astrology course completely changed my perspective on life. The teachers are incredibly knowledgeable and the community support is unmatched.", img: "https://i.pravatar.cc/150?u=priya" },
              { name: "Rahul Verma", role: "Entrepreneur", text: "Learning numerology here was the best decision. The structured curriculum makes complex concepts easy to grasp even for a complete beginner.", img: "https://i.pravatar.cc/150?u=rahul" },
              { name: "Anita Desai", role: "Vastu Consultant", text: "I started my own Vastu consulting practice after completing the masterclass. The practical insights shared by the mentors gave me immense confidence.", img: "https://i.pravatar.cc/150?u=anita" }
            ].map((t, i) => (
              <Card key={i} className="bg-[var(--color-card-white)] p-6 flex flex-col hover:-translate-y-1 transition-transform">
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-[var(--color-star-yellow)] text-[var(--color-star-yellow)]" />)}
                </div>
                <p className="text-[var(--color-text-body)] text-sm mb-6 flex-1 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full object-cover border border-[var(--color-border-light)]" />
                  <div>
                    <h5 className="font-bold text-[var(--color-text-heading)] text-sm">{t.name}</h5>
                    <p className="text-[var(--color-text-body)] text-xs">{t.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Media / Partners */}
        <div className="mb-[var(--space-7)] py-[var(--space-5)] text-center">
          <h4 className="text-[var(--color-text-body)] font-bold text-sm uppercase tracking-wider mb-8">As Featured In & Recognized By</h4>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {["The Times of India", "Hindustan Times", "Zee News", "Aaj Tak", "Forbes India"].map((logo, i) => (
              <div key={i} className="text-xl font-serif font-bold text-gray-400 grayscale opacity-70 hover:opacity-100 hover:grayscale-0 transition-all cursor-default">
                {logo}
              </div>
            ))}
          </div>
        </div>

        {/* Instructor */}
        <div className="mb-[var(--space-7)] max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-8 bg-[var(--color-cream-bg)] border border-[var(--color-border-light)] rounded-3xl p-8 shadow-sm">
            <div className="w-48 h-48 rounded-full shrink-0 overflow-hidden border-4 border-white shadow-md">
              <img src="https://images.unsplash.com/photo-1555848962-6e79363ec58f?auto=format&fit=crop&w=400&q=80" alt="Lead Instructor" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col gap-4 w-full text-center md:text-left">
              <div>
                <h4 className="text-[var(--color-gold-primary)] font-bold text-xs tracking-widest uppercase mb-1">LEAD INSTRUCTOR</h4>
                <h2 className="text-3xl font-bold font-serif text-[var(--color-text-heading)]">Dr. R.K. Shastri</h2>
              </div>
              <p className="text-[var(--color-text-body)] leading-relaxed">
                With over 25 years of profound experience in Vedic Astrology, Numerology, and Vastu Shastra, Dr. Shastri has guided thousands of individuals globally. He holds a Ph.D. in Sanskrit and Ancient Indian Sciences, bridging the gap between traditional wisdom and modern application.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-2">
                <Badge variant="advanced">Ph.D in Astrology</Badge>
                <Badge variant="basic">25+ Years Experience</Badge>
                <Badge variant="live">50,000+ Students</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h4 className="text-[var(--color-gold-primary)] font-bold text-xs tracking-widest uppercase mb-[var(--space-2)]">GOT QUESTIONS?</h4>
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-[var(--color-text-heading)]">Frequently Asked Questions</h2>
          </div>
          <div className="flex flex-col gap-4">
            {[
              { q: "Do I get a certificate after completion?", a: "Yes, all our comprehensive courses provide a globally recognized, ISO-certified certificate upon successful completion of the final assessment." },
              { q: "Are the classes live or pre-recorded?", a: "We offer a hybrid learning model! You get access to interactive live sessions with our mentors, and all recordings are available for lifetime access on your dashboard." },
              { q: "Is there any prerequisite for the basic courses?", a: "No prior knowledge is required for our foundation courses. They are designed for complete beginners and will take you from scratch to advanced concepts step-by-step." },
              { q: "Do you offer refunds?", a: "Yes, we have a 7-day money-back guarantee for all our major courses if you feel the curriculum does not meet your expectations." }
            ].map((faq, i) => (
              <div key={i} className="bg-white border border-[var(--color-border-light)] rounded-xl overflow-hidden shadow-sm hover:border-[var(--color-gold-primary)] transition-colors group cursor-pointer">
                <div className="px-6 py-4 flex items-center justify-between">
                  <h4 className="font-bold text-[var(--color-text-heading)]">{faq.q}</h4>
                  <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-[var(--color-gold-primary)] transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
