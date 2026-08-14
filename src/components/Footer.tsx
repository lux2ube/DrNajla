import React from 'react';
import { Award, ExternalLink, Stethoscope, MessageCircle, Phone, MapPin, ChevronLeft } from 'lucide-react';
import { DOCTOR_INFO } from '../data/doctorData';
import { PageRoute } from '../types';
import { GoogleScholarLogo, ResearchGateLogo, WikipediaLogo, PmcLogo } from './PlatformLogos';

interface FooterProps {
  onNavigate?: (route: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0F172A] text-[#94A3B8] border-t border-sky-900/50 pt-16 pb-12 relative overflow-hidden">
      
      {/* Glow */}
      <div className="absolute top-0 right-1/3 w-80 h-80 bg-[#0284C7]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800 text-right">
          
          {/* Col 1: Brand & Bio */}
          <div className="space-y-4">
            <button 
              onClick={() => onNavigate?.('home')}
              className="flex items-center gap-3 text-right cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-[#0284C7] p-[2px] shadow-md">
                <div className="w-full h-full bg-[#0F172A] rounded-full flex items-center justify-center">
                  <span className="font-amiri text-base font-bold text-white">نجلاء</span>
                </div>
              </div>
              <div>
                <span className="block font-tajawal font-bold text-base text-white">
                  أ. د. نجلاء السنبلي
                </span>
                <span className="block text-xs text-[#38BDF8]">
                  رئيسة قسم طب الأطفال - جامعة صنعاء
                </span>
              </div>
            </button>

            <p className="text-xs leading-relaxed text-slate-400">
              رئيسة قسم طب الأطفال بكلية الطب والعلوم الصحية بجامعة صنعاء ومستشفى السبعين للأمومة والطفولة، وحائزة على جائزة Heroine of Health بـ جنيف وزميلة مدرسة ليفربول للطب الاستوائي.
            </p>

            <div className="pt-2 text-xs text-[#38BDF8] font-medium">
              صنعاء، اليمن | ليفربول، بريطانيا
            </div>
          </div>

          {/* Col 2: Site Pages Quick Navigation */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-tajawal border-r-2 border-[#0284C7] pr-3">
              صفحات الموقع الرئيسية
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate?.('home')} className="hover:text-white flex items-center gap-1.5 justify-end w-full cursor-pointer transition-colors">
                  <span>الصفحة الرئيسية</span>
                  <ChevronLeft className="w-3.5 h-3.5 text-[#0284C7]" />
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate?.('doctor-atfal-sanaa')} className="hover:text-white flex items-center gap-1.5 justify-end w-full cursor-pointer transition-colors">
                  <span>دليل عيادة أطفال صنعاء</span>
                  <ChevronLeft className="w-3.5 h-3.5 text-[#0284C7]" />
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate?.('articles')} className="hover:text-white flex items-center gap-1.5 justify-end w-full cursor-pointer transition-colors">
                  <span>المقالات الطبية والتخصصية</span>
                  <ChevronLeft className="w-3.5 h-3.5 text-[#0284C7]" />
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate?.('timeline')} className="hover:text-white flex items-center gap-1.5 justify-end w-full cursor-pointer transition-colors">
                  <span>المسيرة الأكاديمية والجوائز</span>
                  <ChevronLeft className="w-3.5 h-3.5 text-[#0284C7]" />
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate?.('publications')} className="hover:text-white flex items-center gap-1.5 justify-end w-full cursor-pointer transition-colors">
                  <span>المكتبة البحثية والدراسات</span>
                  <ChevronLeft className="w-3.5 h-3.5 text-[#0284C7]" />
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate?.('clinic')} className="hover:text-white flex items-center gap-1.5 justify-end w-full cursor-pointer font-bold text-[#F97316]">
                  <span>العيادة والحجز المباشر</span>
                  <ChevronLeft className="w-3.5 h-3.5 text-[#F97316]" />
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Academic Databases */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-tajawal border-r-2 border-[#0284C7] pr-3">
              منصات الأبحاث والتوثيق
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href={DOCTOR_INFO.scholarUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-2 justify-end group transition-colors">
                  <span className="group-hover:translate-x-[-2px] transition-transform">Google Scholar Profile</span>
                  <div className="w-5 h-5 rounded bg-slate-800 border border-slate-700 flex items-center justify-center p-0.5 shrink-0">
                    <GoogleScholarLogo className="w-3.5 h-3.5" />
                  </div>
                </a>
              </li>
              <li>
                <a href={DOCTOR_INFO.researchGateUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-2 justify-end group transition-colors">
                  <span className="group-hover:translate-x-[-2px] transition-transform">ResearchGate Profile</span>
                  <div className="w-5 h-5 rounded bg-slate-800 border border-slate-700 flex items-center justify-center p-0.5 shrink-0">
                    <ResearchGateLogo className="w-3.5 h-3.5" />
                  </div>
                </a>
              </li>
              <li>
                <a href={DOCTOR_INFO.wikipediaUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-2 justify-end group transition-colors">
                  <span className="group-hover:translate-x-[-2px] transition-transform">Wikipedia Biography</span>
                  <div className="w-5 h-5 rounded bg-slate-800 border border-slate-700 flex items-center justify-center p-0.5 shrink-0">
                    <WikipediaLogo className="w-3.5 h-3.5" />
                  </div>
                </a>
              </li>
              <li>
                <a href={DOCTOR_INFO.pmcUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-2 justify-end group transition-colors">
                  <span className="group-hover:translate-x-[-2px] transition-transform">PubMed Central (PMC)</span>
                  <div className="w-5 h-5 rounded bg-slate-800 border border-slate-700 flex items-center justify-center p-0.5 shrink-0">
                    <PmcLogo className="w-3.5 h-3.5" />
                  </div>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Emergency */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white font-tajawal border-r-2 border-[#0284C7] pr-3">
              التواصل والتنسيق
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href={DOCTOR_INFO.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#2DD4BF] flex items-center gap-1.5 justify-end text-[#0D9488] font-bold transition-colors">
                  <span>واتساب المباشر للعيادة</span>
                  <MessageCircle className="w-3.5 h-3.5 text-[#0D9488]" />
                </a>
              </li>
              <li>
                <a href={`tel:${DOCTOR_INFO.contact.phoneCall}`} className="hover:text-red-400 flex items-center gap-1.5 justify-end text-[#EF4444] font-bold transition-colors">
                  <span>إتصال مباشر: {DOCTOR_INFO.contact.phoneCallDisplay}</span>
                  <Phone className="w-3.5 h-3.5 text-[#EF4444]" />
                </a>
              </li>
              <li>
                <button onClick={() => onNavigate?.('clinic')} className="hover:text-white flex items-center gap-1.5 justify-end w-full cursor-pointer transition-colors">
                  <span>الموقع المباشر على Google Maps</span>
                  <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Rights */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} الأستاذة الدكتورة نجلاء نصر الدين السنبلي - رئيسة قسم طب الأطفال بجامعة صنعاء.</p>
          <div className="flex items-center gap-2 text-[#38BDF8]">
            <Award className="w-4 h-4 text-[#0D9488]" />
            <span>بطلة الصحة العالمية (Heroine of Health - WHO)</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
