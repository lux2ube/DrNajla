import React from 'react';
import { Award, BookOpen, Stethoscope, Video, MessageCircle, Phone, MapPin, GraduationCap, ChevronLeft } from 'lucide-react';
import { DOCTOR_INFO } from '../data/doctorData';
import { PageRoute } from '../types';

interface HeroProps {
  onNavigate?: (route: PageRoute) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section id="hero" className="relative min-h-[85vh] pt-28 pb-16 overflow-hidden flex items-center bg-[#F8FAFC]">
      
      {/* Background Ambient Elements */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-sky-100/60 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-teal-100/50 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#0284C7_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Main Typography & Bio Content */}
          <div className="lg:col-span-7 space-y-6 text-right">
            
            {/* Head Role & Top Honors Badges */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => onNavigate?.('timeline')}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 hover:bg-teal-100/80 border border-teal-200 text-[#0D9488] shadow-sm transition-all cursor-pointer"
              >
                <Award className="w-4 h-4 text-[#0D9488]" />
                <span className="text-xs sm:text-sm font-bold font-readex">
                  بطلة الصحة العالمية (WHO)
                </span>
              </button>
            </div>

            {/* Main Name & Title */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F172A] leading-tight font-tajawal">
                {DOCTOR_INFO.nameAr}
              </h1>
              <p className="text-base sm:text-xl font-bold text-[#0D9488] font-readex leading-relaxed">
                رئيسة قسم طب الأطفال بكلية الطب والعلوم الصحية بجامعة صنعاء ومستشفى السبعين للأمومة والطفولة
              </p>
            </div>

            {/* Summary Bio Paragraph */}
            <p className="text-sm sm:text-base text-[#475569] font-normal leading-relaxed max-w-2xl">
              {DOCTOR_INFO.bioSummaryAr}
            </p>

            {/* Direct Contact & Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href={DOCTOR_INFO.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-whatsapp-cta"
                className="group relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 font-bold text-xs sm:text-sm text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-2xl sm:rounded-full shadow-lg shadow-teal-700/15 hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer overflow-hidden"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 fill-white text-[#0D9488]" />
                <span className="font-tajawal">مراسلة واتساب العيادة المباشر</span>
              </a>

              <a
                href={`tel:${DOCTOR_INFO.contact.phoneCall}`}
                id="hero-call-cta"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 font-bold text-xs sm:text-sm text-white bg-[#EF4444] hover:bg-[#DC2626] border border-red-500 rounded-2xl sm:rounded-full shadow-md shadow-red-500/15 hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <Phone className="w-4 h-4 text-white" />
                <span>إتصال مباشر: {DOCTOR_INFO.contact.phoneCallDisplay}</span>
              </a>

              <button
                onClick={() => onNavigate?.('clinic')}
                id="hero-map-cta"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 font-bold text-xs sm:text-sm text-white bg-[#F97316] hover:bg-[#EA580C] rounded-2xl sm:rounded-full shadow-lg shadow-orange-500/20 hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-white" />
                <span>العيادة والحجز (Google Maps)</span>
              </button>
            </div>

            {/* Sub CTAs to other pages */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
              <button
                onClick={() => onNavigate?.('publications')}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0284C7] hover:text-[#0369A1] underline decoration-[#0284C7]/30 underline-offset-4 transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>المكتبة البحثية (PubMed)</span>
              </button>
              <span className="text-[#0284C7]/30">•</span>
              <button
                onClick={() => onNavigate?.('media')}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0284C7] hover:text-[#0369A1] underline decoration-[#0284C7]/30 underline-offset-4 transition-colors cursor-pointer"
              >
                <Video className="w-4 h-4" />
                <span>مشاهدة محاضرة ليفربول</span>
              </button>
              <span className="text-[#0284C7]/30">•</span>
              <button
                onClick={() => onNavigate?.('doctor-atfal-sanaa')}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0D9488] hover:text-[#0F766E] transition-colors cursor-pointer"
              >
                <span>دليل عيادة صنعاء الشامل</span>
                <ChevronLeft className="w-3.5 h-3.5 text-[#0D9488]" />
              </button>
            </div>

            {/* Key Statistics Bar */}
            <div className="pt-6 border-t border-[#E0F2FE] grid grid-cols-3 gap-3">
              {DOCTOR_INFO.stats.map((stat, idx) => (
                <div key={idx} className="bg-white border border-[#E0F2FE] rounded-2xl p-4 text-center shadow-sm">
                  <div className="font-tajawal text-2xl sm:text-3xl font-extrabold text-[#0284C7]">
                    {stat.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-[#475569] mt-1 font-medium leading-snug">
                    {stat.labelAr}
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* YouTube Video Player Feature Card */}
          <div className="lg:col-span-5 flex justify-center relative">
            
            {/* Outer Decorative Glow Frame */}
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-b from-[#0284C7] via-[#0D9488] to-[#BAE6FD] opacity-30 blur-md" />
              
              <div className="relative bg-white border border-[#E0F2FE] rounded-3xl p-4 shadow-xl overflow-hidden space-y-4">
                
                {/* Embedded YouTube Video Container */}
                <div className="relative rounded-2xl overflow-hidden aspect-video bg-slate-900 border border-[#E0F2FE] shadow-inner group">
                  <iframe
                    title="Leverhulme Public Lecture - Prof. Dr. Najla Al-Sonboli (LSTM YouTube Video)"
                    src="https://www.youtube.com/embed/g1TgiJLMEXA?autoplay=0&rel=0"
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen={true}
                  />
                  
                  {/* Floating Video Badge */}
                  <div className="absolute top-2 right-2 bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-700 text-[11px] font-bold text-white shadow-md flex items-center gap-1.5">
                    <Video className="w-3.5 h-3.5 text-red-500 animate-pulse" />
                    <span>فيديو يوتيوب المحاضرة الرسمية</span>
                  </div>
                </div>

                {/* Video Info Header */}
                <div className="p-3 bg-sky-50/60 rounded-xl border border-[#E0F2FE] flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#E0F2FE] flex items-center justify-center text-[#0284C7] shrink-0 shadow-sm">
                    <GraduationCap className="w-5 h-5 text-[#0284C7]" />
                  </div>
                  <div className="text-right">
                    <h4 className="text-xs font-bold text-[#0F172A] font-tajawal">
                      محاضرة ليفرهيوم (Leverhulme Lecture) ببريطانيا
                    </h4>
                    <p className="text-[11px] text-[#475569] leading-tight mt-0.5">
                      مدرسة ليفربول للطب الاستوائي (LSTM) • أ. د. نجلاء السنبلي
                    </p>
                  </div>
                </div>

                {/* Direct Action Link to YouTube */}
                <a
                  href="https://www.youtube.com/watch?v=g1TgiJLMEXA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                >
                  <Video className="w-4 h-4 text-white" />
                  <span>فتح المحاضرة على تطبيق YouTube مباشرة</span>
                </a>

                {/* Sub-award Badge Card */}
                <div className="p-3 bg-teal-50/60 rounded-xl border border-teal-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0 border border-teal-100 shadow-sm">
                    <Award className="w-5 h-5 text-[#0D9488]" />
                  </div>
                  <div className="text-right">
                    <h5 className="text-[11px] font-bold text-[#0F172A]">جائزة Heroine of Health الدولية</h5>
                    <p className="text-[10px] text-[#475569] leading-tight mt-0.5">
                      منظمة الصحة العالمية (WHO) - جنيف
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
