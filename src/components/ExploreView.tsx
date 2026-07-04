import React, { useState } from 'react';
import { 
  Search, Filter, BookOpen, Clock, Users, Star, ArrowRight, 
  ChevronDown, LayoutGrid, List, Bookmark, PlayCircle, Compass, 
  Sun, Hash, CalendarDays, Home, Layers, Wind, Hand, Book, 
  GraduationCap, Shield, Sparkles, MessageCircle
} from 'lucide-react';
import { Course } from '../types';
import { Card, CardContent } from './ui/Card';
import { Button } from './ui/Button';

interface ExploreViewProps {
  courses: Course[];
  onCourseClick: (course: Course) => void;
  cart: any[];
  onAddToCart: (course: Course) => void;
}

const CATEGORY_TABS = [
  { name: 'All Courses', icon: Compass },
  { name: 'Astrology', icon: Sun },
  { name: 'Numerology', icon: Hash },
  { name: 'Panchang', icon: CalendarDays },
  { name: 'Vastu', icon: Home },
  { name: 'Tarot', icon: Layers },
  { name: 'Swar Vigyan', icon: Wind },
  { name: 'Palmistry', icon: Hand },
  { name: 'Lal Kitab', icon: Book },
  { name: 'More', icon: BookOpen }
];

const FEATURES = [
  { title: 'Expert Instructors', desc: 'Learn from industry leaders', icon: GraduationCap },
  { title: 'Lifetime Access', desc: 'Learn at your own pace', icon: Compass },
  { title: 'Certificate', desc: 'On Course Completion', icon: Shield },
  { title: 'AI Powered Learning', desc: 'Smart Guidance', icon: Sparkles },
  { title: 'Community Support', desc: '24/7 Student Support', icon: MessageCircle }
];

const getBadgeStyle = (idx: number) => {
  const styles = [
    { bg: 'bg-yellow-500', text: 'BESTSELLER' },
    { bg: 'bg-red-500', text: 'POPULAR' },
    { bg: 'bg-orange-500', text: 'ADVANCED' },
    { bg: 'bg-yellow-400', text: 'TRENDING' },
    { bg: 'bg-pink-500', text: 'NEW' }
  ];
  return styles[idx % styles.length];
};

export function ExploreView({ courses, onCourseClick, cart, onAddToCart }: ExploreViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredCourses = courses.filter(c => 
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full bg-[var(--color-cream-bg)] min-h-screen pb-20 font-sans">
      
      {/* 1. Hero Banner */}
      <section className="relative w-full h-[400px] lg:h-[500px] bg-[var(--color-cream-bg)] flex items-center overflow-hidden border-b border-[var(--color-border-light)]">
        <div className="absolute inset-0 z-0 flex justify-end">
           <div 
             className="w-full lg:w-2/3 h-full bg-cover bg-center mix-blend-multiply opacity-60 lg:opacity-100" 
             style={{ 
               backgroundImage: 'url("/bg%20image.png")',
               maskImage: 'linear-gradient(to right, transparent, black 40%)',
               WebkitMaskImage: 'linear-gradient(to right, transparent, black 40%)'
             }}
           />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-cream-bg)] via-[var(--color-cream-bg)]/90 to-transparent z-0"></div>
        
        <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-[var(--space-4)]">
          <div className="max-w-xl">
            <h3 className="text-[var(--color-gold-primary)] font-bold tracking-widest text-sm uppercase mb-4">
              OUR COURSES
            </h3>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-[var(--color-text-heading)] leading-tight mb-6 tracking-tight">
              Discover. Learn. Transform.
            </h1>
            <p className="text-[var(--color-text-body)] text-base md:text-lg mb-8 max-w-lg">
              Choose from 100+ expert designed courses in astrology, numerology, panchang and occult sciences. Learn from the best and master ancient wisdom.
            </p>
            
            <div className="flex gap-4 max-w-lg">
              <div className="flex-1 bg-white rounded-lg flex items-center px-4 py-3 border border-[var(--color-border-light)] shadow-sm">
                 <Search className="w-5 h-5 text-gray-400 mr-2 shrink-0" />
                 <input 
                   type="text" 
                   placeholder="Search for courses, topics or skills..." 
                   className="w-full outline-none bg-transparent text-sm"
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                 />
              </div>
              <button className="bg-white rounded-lg px-6 py-3 border border-[var(--color-border-light)] text-[var(--color-text-heading)] text-sm font-semibold flex items-center shadow-sm hover:bg-gray-50 transition-colors shrink-0">
                 <Filter className="w-4 h-4 mr-2 text-[var(--color-gold-primary)]" /> Filters
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Category Tabs */}
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-20 -mt-12">
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)] border border-white/40 p-2 flex overflow-x-auto gap-2 no-scrollbar snap-x snap-mandatory scroll-smooth">
          {CATEGORY_TABS.map((cat, idx) => (
            <button 
              key={idx} 
              className={`group snap-start shrink-0 flex flex-col items-center justify-center min-w-[100px] sm:min-w-[110px] py-4 rounded-xl transition-all duration-300 relative overflow-hidden ${
                idx === 0 
                  ? 'bg-gradient-to-b from-[#FFF8ED] to-white border-b-2 border-[var(--color-gold-primary)] shadow-[0_4px_15px_-3px_rgba(212,160,23,0.15)]' 
                  : 'hover:bg-white hover:shadow-[0_4px_20px_-5px_rgba(0,0,0,0.08)] hover:-translate-y-1 text-gray-500 bg-transparent'
              }`}
            >
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-[var(--color-gold-primary)]/5 to-transparent ${idx === 0 ? 'opacity-100' : ''}`}></div>
              <cat.icon className={`w-7 h-7 mb-2 stroke-1 transition-transform duration-300 group-hover:scale-110 relative z-10 ${idx === 0 ? 'text-[var(--color-gold-primary)] drop-shadow-sm' : 'text-[var(--color-gold-hover)]'}`} />
              <span className={`text-[11px] font-bold uppercase tracking-wider relative z-10 ${idx === 0 ? 'text-[var(--color-text-heading)]' : 'text-gray-500 group-hover:text-[var(--color-text-heading)]'}`}>
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Filters & Grid Controls */}
      <section className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mt-[var(--space-6)] mb-[var(--space-4)]">
        <h2 className="text-3xl font-serif font-bold text-[var(--color-text-heading)] mb-8">Explore Our Courses</h2>
        
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
          <div className="flex flex-wrap gap-3">
            {['Level', 'Duration', 'Language', 'Instructor', 'Price'].map(filter => (
              <button key={filter} className="bg-white border border-[var(--color-border-light)] rounded-lg px-4 py-2 text-sm font-semibold flex items-center gap-2 hover:border-[var(--color-gold-primary)] text-[var(--color-text-heading)] shadow-sm">
                {filter} <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-6 w-full lg:w-auto justify-between lg:justify-end">
            <div className="flex items-center gap-2">
              <span className="text-sm text-[var(--color-text-body)]">Sort by:</span>
              <button className="font-semibold text-[var(--color-text-heading)] flex items-center gap-1 text-sm">Popular <ChevronDown className="w-4 h-4 text-gray-400" /></button>
            </div>
            <div className="flex items-center gap-1 border border-[var(--color-border-light)] p-1 rounded-lg bg-white shadow-sm">
               <button className="p-1.5 bg-orange-50 rounded text-[var(--color-gold-primary)]"><LayoutGrid className="w-5 h-5" /></button>
               <button className="p-1.5 hover:bg-gray-50 rounded text-gray-400"><List className="w-5 h-5" /></button>
            </div>
          </div>
        </div>

        {/* 4. Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCourses.map((course, index) => {
            const badge = getBadgeStyle(index);
            return (
              <div 
                key={course.id} 
                onClick={() => onCourseClick(course)}
                className="bg-[var(--color-card-white)] rounded-[var(--radius-md)] border border-[var(--color-border-light)] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-all duration-300 hover:-translate-y-1 overflow-hidden cursor-pointer flex flex-col group"
              >
                {/* Thumbnail Area */}
                <div className="relative h-48 w-full overflow-hidden">
                  <img 
                    src={course.thumbnail} 
                    alt="[PLACEHOLDER: course image]" 
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  />
                  {/* Badges */}
                  <div className={`absolute top-3 left-3 ${badge.bg} text-white text-[9px] font-bold px-2 py-1 rounded uppercase tracking-wider shadow-sm`}>
                    {badge.text}
                  </div>
                  <button className="absolute top-3 right-3 w-8 h-8 bg-white/20 backdrop-blur-md rounded flex items-center justify-center text-white hover:bg-white hover:text-[var(--color-text-heading)] transition-colors">
                    <Bookmark className="w-4 h-4" />
                  </button>
                  {/* Play Overlay for first item as example */}
                  {index === 0 && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                       <PlayCircle className="w-12 h-12 text-white opacity-80" />
                    </div>
                  )}
                </div>
                
                {/* Content Area */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-[15px] text-[var(--color-text-heading)] mb-2 leading-tight line-clamp-2 min-h-[38px] group-hover:text-[var(--color-gold-primary)] transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-[var(--color-text-body)] text-xs mb-4 line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>
                  
                  {/* Meta Info */}
                  <div className="flex items-center text-[var(--color-text-body)] text-[11px] mb-5 space-x-4 font-semibold">
                    <div className="flex items-center"><Clock className="w-3.5 h-3.5 mr-1.5 text-[var(--color-gold-primary)]" /> {course.duration || '20 Hours'}</div>
                    <div className="flex items-center"><Users className="w-3.5 h-3.5 mr-1.5 text-[var(--color-gold-primary)]" /> 2,00,000+ Students</div>
                  </div>

                  {/* Price & Rating Row */}
                  <div className="mt-auto pt-4 border-t border-[var(--color-border-light)] flex justify-between items-center">
                    <div className="flex items-center">
                      <span className="font-bold text-sm text-[var(--color-text-heading)]">4.8</span>
                      <Star className="w-3.5 h-3.5 text-[var(--color-star-yellow)] fill-current ml-1" />
                      <span className="text-[10px] text-[var(--color-text-body)] ml-1 font-medium">(1.2K)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-lg text-[var(--color-text-heading)]">₹{course.price}</span>
                      <span className="text-xs text-[var(--color-text-body)] line-through">₹2,999</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {filteredCourses.length === 0 && (
          <div className="text-center py-20">
            <BookOpen className="w-12 h-12 text-[var(--color-text-body)] mx-auto mb-4" />
            <h3 className="text-xl font-bold text-[var(--color-text-heading)] mb-2">No courses found</h3>
            <p className="text-[var(--color-text-body)]">Try adjusting your search or filters to find what you're looking for.</p>
          </div>
        )}
      </section>

      {/* 5. Features Strip */}
      <section className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mt-[var(--space-6)] mb-[var(--space-6)]">
        <div className="bg-[#FAF3E6] border border-[#f0e4cf] rounded-2xl p-6 lg:p-8 flex flex-col md:flex-row flex-wrap justify-between gap-6 lg:gap-4 relative overflow-hidden shadow-sm">
           {FEATURES.map((feature, idx) => (
             <div key={idx} className="flex items-center gap-4 z-10 flex-1 min-w-[200px]">
                <div className="w-12 h-12 rounded-full border border-[var(--color-gold-primary)]/30 flex items-center justify-center bg-white shrink-0">
                   <feature.icon className="w-5 h-5 text-[var(--color-gold-primary)]" />
                </div>
                <div>
                   <h4 className="font-bold text-sm text-[var(--color-text-heading)]">{feature.title}</h4>
                   <p className="text-xs text-[var(--color-text-body)] mt-0.5">{feature.desc}</p>
                </div>
             </div>
           ))}
           {/* Subtle background pattern could go here */}
        </div>
      </section>

      {/* 6. CTA Banner */}
      <section className="  mx-auto px-6 mb-24">
        <div className="bg-gradient-to-r from-[#A66A12] to-[#201208] rounded-2xl p-8 lg:p-12 flex flex-col md:flex-row items-center justify-between relative overflow-hidden text-white shadow-xl min-h-[180px]">
           {/* Meditating Figure Overlay */}
           <div className="absolute left-0 bottom-0 opacity-40 md:opacity-100 pointer-events-none mix-blend-screen h-[250px] w-[250px]">
             {/* Using a placeholder SVG or img for the silhouette */}
             <img src="/vedic_scholar_hero.png" alt="Guidance" loading="lazy" className="w-full h-full object-cover object-top opacity-50 grayscale" />
           </div>
           
           <div className="relative z-10 md:ml-48 lg:ml-64 mb-6 md:mb-0 text-center md:text-left flex-1">
              <h3 className="text-2xl md:text-3xl font-serif font-bold mb-2 tracking-tight">Not sure which course is for you?</h3>
              <p className="text-white/80 text-sm md:text-base max-w-md">Take our free career guidance test and find the perfect course for your journey.</p>
           </div>
           
           <div className="relative z-10 shrink-0">
              <Button className="bg-[#FDF7EC] text-[#201208] hover:bg-white rounded-lg px-6 py-3.5 font-bold flex items-center shadow-lg hover:-translate-y-0.5 transition-transform">
                Get Guidance Now <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
           </div>
        </div>
      </section>

    </div>
  );
}
