import React, { useState } from 'react';
import { MessageCircle, Phone, MapPin, ChevronDown, ChevronUp, Sparkles, X, Clock } from 'lucide-react';
import { DOCTOR_INFO } from '../data/doctorData';
import { PageRoute } from '../types';

interface FloatingQuickCTAProps {
  onNavigate?: (route: PageRoute) => void;
}

export const FloatingQuickCTA: React.FC<FloatingQuickCTAProps> = ({ onNavigate }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-2 sm:p-3 pointer-events-none transition-all duration-300">
      <div className="max-w-4xl mx-auto pointer-events-auto">
        
        {/* Floating Glass Container */}
        <div className="relative bg-white border border-[#E0F2FE] rounded-2xl sm:rounded-full p-2.5 sm:p-3 shadow-[0_10px_30px_rgba(2,132,199,0.15)] text-right overflow-hidden transition-all duration-300">
          
          {/* Subtle Top Glow Accent */}
          <div className="absolute top-0 left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-transparent via-[#0284C7] to-transparent opacity-80" />

          {/* Collapsed Bar View */}
          {collapsed ? (
            <div className="flex items-center justify-between px-3 py-1">
              <button
                onClick={() => setCollapsed(false)}
                className="flex items-center gap-2 text-xs font-bold text-[#0284C7] hover:text-[#0369A1] cursor-pointer"
              >
                <ChevronUp className="w-4 h-4 text-[#0284C7]" />
                <span>إظهار أزرار الحجز والتواصل المباشرالطوارئ</span>
              </button>

              <div className="flex items-center gap-2">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
                </span>
                <span className="text-[11px] text-[#10B981] font-bold">العيادة متاحة</span>
              </div>
            </div>
          ) : (
            /* Expanded Full Modern Action Strip */
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-3">
              
              {/* Online Clinic Status & Title */}
              <div className="flex items-center justify-between w-full sm:w-auto px-2 sm:px-3">
                <div className="flex items-center gap-2">
                  <div className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-[#0F172A] font-tajawal leading-tight">
                      حجز واستفسار مباشر
                    </span>
                    <span className="block text-[10px] text-[#475569] font-medium">
                      العيادة التخصصية • {DOCTOR_INFO.clinic.workingHoursAr}
                    </span>
                  </div>
                </div>

                {/* Control Buttons (Minimize & Close) */}
                <div className="flex items-center gap-1 sm:hidden">
                  <button
                    onClick={() => setCollapsed(true)}
                    className="p-1 text-[#475569] hover:text-[#0F172A] rounded-lg cursor-pointer"
                    aria-label="تصغير"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDismissed(true)}
                    className="p-1 text-[#475569] hover:text-[#0F172A] rounded-lg cursor-pointer"
                    aria-label="إغلاق"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Action CTA Buttons Row */}
              <div className="flex items-center gap-2 w-full sm:w-auto">
                
                {/* 1. Direct Emergency Phone CTA */}
                <a
                  href={`tel:${DOCTOR_INFO.contact.phoneCall}`}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl sm:rounded-full bg-[#EF4444] hover:bg-[#DC2626] text-white font-bold text-xs shadow-md shadow-red-500/20 active:scale-95 transition-all cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5 text-white" />
                  <span className="hidden sm:inline">طوارئ واتصال مباشر</span>
                  <span className="sm:hidden">طوارئ</span>
                </a>

                {/* 2. Direct WhatsApp CTA */}
                <a
                  href={DOCTOR_INFO.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl sm:rounded-full bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-xs shadow-md shadow-teal-600/20 active:scale-95 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-white text-[#0D9488]" />
                  <span>واتساب العيادة</span>
                </a>

                {/* 3. Book Appointment / Clinic CTA */}
                <button
                  onClick={() => onNavigate?.('clinic')}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl sm:rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs shadow-md shadow-orange-500/20 active:scale-95 transition-all cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5 text-white" />
                  <span className="hidden sm:inline">حجز موعد بالعيادة</span>
                  <span className="sm:hidden">العيادة</span>
                </button>

                {/* Desktop Close/Minimize Controls */}
                <div className="hidden sm:flex items-center gap-0.5 border-r border-[#E0F2FE] pr-1 mr-1">
                  <button
                    onClick={() => setCollapsed(true)}
                    className="p-1.5 text-[#475569] hover:text-[#0F172A] rounded-lg transition-colors cursor-pointer"
                    title="تصغير الشريط"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDismissed(true)}
                    className="p-1.5 text-[#475569] hover:text-[#0F172A] rounded-lg transition-colors cursor-pointer"
                    title="إغلاق الشريط"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
