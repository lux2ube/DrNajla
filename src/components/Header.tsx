import React, { useState, useEffect } from 'react';
import { Stethoscope, Menu, X, Phone, MessageCircle, MapPin } from 'lucide-react';
import { DOCTOR_INFO } from '../data/doctorData';
import { PageRoute } from '../types';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRoute = 'home',
  onNavigate
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; route: PageRoute; href: string }[] = [
    { label: 'الرئيسية', route: 'home', href: '#home' },
    { label: 'دليل عيادة صنعاء', route: 'doctor-atfal-sanaa', href: '#doctor-atfal-sanaa' },
    { label: 'المقالات الطبية', route: 'articles', href: '#articles' },
    { label: 'المسيرة والجوائز', route: 'timeline', href: '#timeline' },
    { label: 'الأبحاث والمنشورات', route: 'publications', href: '#publications' },
    { label: 'الميديا والظهور', route: 'media', href: '#media' },
    { label: 'الأسئلة الشائعة', route: 'faq', href: '#faq' },
    { label: 'العيادة والحجز', route: 'clinic', href: '#clinic' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0284C7]/95 backdrop-blur-md border-b border-[#0369A1] py-3 shadow-lg shadow-sky-900/10'
          : 'bg-[#0284C7] py-4 border-b border-[#0369A1]/40 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo & Name */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 group text-right cursor-pointer"
          >
            <div className="w-11 h-11 rounded-full bg-white p-[2px] shadow-md group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#0284C7] rounded-full flex items-center justify-center">
                <span className="font-amiri text-lg font-bold text-white">نجلاء</span>
              </div>
            </div>
            <div>
              <span className="block font-tajawal font-bold text-base sm:text-lg text-white leading-tight group-hover:text-sky-100 transition-colors">
                أ. د. نجلاء السنبلي
              </span>
              <span className="block text-[11px] sm:text-xs text-sky-100/90 font-medium">
                رئيسة قسم طب الأطفال - جامعة صنعاء
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-1 bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 shadow-inner">
            {navItems.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  onClick={() => onNavigate(item.route)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#0284C7] shadow-md font-extrabold'
                      : 'text-white hover:text-sky-100 hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href={DOCTOR_INFO.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-full shadow-sm hover:scale-105 active:scale-95 transition-all cursor-pointer"
              title="تواصل مباشر عبر واتساب"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white text-[#0D9488]" />
              <span>واتساب العيادة</span>
            </a>

            <button
              onClick={() => onNavigate('clinic')}
              id="header-booking-button"
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-full shadow-md shadow-orange-900/20 transition-all cursor-pointer hover:scale-105 active:scale-95"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>حجز موعد بالعيادة</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-toggle"
            className="xl:hidden p-2 text-white hover:bg-white/10 rounded-lg border border-white/20"
            aria-label="القائمة"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0284C7] border-b border-[#0369A1] px-4 pt-4 pb-6 space-y-3 mt-3 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  onClick={() => {
                    onNavigate(item.route);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-right px-4 py-2.5 text-sm font-medium rounded-xl transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#0284C7] font-bold shadow'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="pt-3 border-t border-white/20 flex flex-col gap-2">
            <a
              href={DOCTOR_INFO.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2.5 px-4 font-bold text-white bg-[#0D9488] rounded-xl shadow"
            >
              <MessageCircle className="w-4 h-4" />
              <span>مراسلة واتساب العيادة</span>
            </a>
            <button
              onClick={() => {
                onNavigate('clinic');
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 w-full py-2.5 px-4 font-bold text-white bg-[#F97316] rounded-xl shadow"
            >
              <MapPin className="w-4 h-4" />
              <span>حجز موعد بالعيادة</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
