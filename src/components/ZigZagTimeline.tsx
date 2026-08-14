import React from 'react';
import { GraduationCap, Award, Building2, Stethoscope, Microscope, Video, Shield, ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react';
import { ZIGZAG_MILESTONES, ZigZagMilestone } from '../data/doctorData';

const iconMap = {
  GraduationCap: GraduationCap,
  Award: Award,
  Building2: Building2,
  Stethoscope: Stethoscope,
  Microscope: Microscope,
  Video: Video,
  Shield: Shield,
};

export const ZigZagTimeline: React.FC = () => {
  return (
    <section id="time-progress" className="py-12 sm:py-20 lg:py-24 bg-[#F8FAFC] relative border-t border-[#E0F2FE] overflow-hidden">
      
      {/* Subtle Background Glows */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-sky-100/50 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-teal-100/40 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 lg:mb-20 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-[#E0F2FE] text-xs font-bold text-[#0284C7] shadow-sm">
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0284C7]" />
            <span>التوثيق الشامل والزمني المعتمد (Zig-Zag Time Progress)</span>
          </div>
          
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] font-tajawal leading-tight">
            المسيرة الزمنية والأكاديمية الكاملة
          </h2>
          
          <p className="text-xs sm:text-base text-[#475569] leading-relaxed">
            استعراض متسلسل لكافة المحطات والألقاب الأكاديمية بكلية الطب والعلوم الصحية بجامعة صنعاء، ليفربول، والجوائز الدولية دون أي نقص.
          </p>
        </div>

        {/* Zig-Zag Timeline Container */}
        <div className="relative">
          
          {/* Central Vertical Timeline Line (Desktop & Mobile) */}
          <div className="absolute right-3.5 sm:right-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#0284C7] via-[#0D9488] to-[#BAE6FD] rounded-full opacity-40 shadow-glow" />

          <div className="space-y-8 sm:space-y-16">
            {ZIGZAG_MILESTONES.map((item: ZigZagMilestone, index: number) => {
              const IconComponent = iconMap[item.iconName] || GraduationCap;
              const isRight = item.side === 'right';

              return (
                <div
                  key={index}
                  className={`relative flex flex-col sm:flex-row items-center ${
                    isRight ? 'sm:flex-row-reverse' : ''
                  } group`}
                >
                  
                  {/* Glowing Node Dot in Center */}
                  <div className="absolute right-3.5 sm:right-1/2 translate-x-1/2 top-0 sm:top-6 z-20 flex items-center justify-center">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border-2 border-[#0284C7] shadow-md flex items-center justify-center group-hover:scale-110 group-hover:bg-[#0284C7] group-hover:text-white transition-all duration-300">
                      <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 text-[#0284C7] group-hover:text-white transition-colors" />
                    </div>
                  </div>

                  {/* Empty Side for Grid Balance on Desktop */}
                  <div className="hidden sm:block sm:w-1/2" />

                  {/* Content Card Side */}
                  <div className={`w-full sm:w-1/2 pr-9 pl-1 sm:pl-0 ${isRight ? 'sm:pl-10 sm:pr-0' : 'sm:pr-10 sm:pl-0'}`}>
                    
                    <div className="bg-white border border-[#E0F2FE] rounded-2xl sm:rounded-3xl p-4 sm:p-7 lg:p-8 shadow-sm hover:shadow-xl hover:border-sky-300 transition-all duration-300 relative">
                      
                      {/* Top Header & Year Badge */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4">
                        <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[11px] sm:text-xs font-extrabold bg-sky-50 text-[#0284C7] border border-[#E0F2FE] shadow-sm dir-ltr">
                          {item.year}
                        </span>

                        <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-bold bg-teal-50 text-[#0D9488] border border-teal-100">
                          {item.categoryAr}
                        </span>
                      </div>

                      {/* Main Milestone Title */}
                      <h3 className="text-lg sm:text-2xl font-bold text-[#0F172A] font-tajawal leading-snug mb-2">
                        {item.titleAr}
                      </h3>

                      {/* Institution & Location */}
                      <div className="text-xs text-[#0284C7] font-bold mb-3 sm:mb-4 flex items-center gap-2 break-words">
                        <Building2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-[#0284C7]" />
                        <span>{item.institutionAr}</span>
                      </div>

                      {/* Description Summary */}
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-3 sm:mb-4 font-normal">
                        {item.descriptionAr}
                      </p>

                      {/* Bullet Points list */}
                      {item.bulletPointsAr && item.bulletPointsAr.length > 0 && (
                        <div className="space-y-2 pt-3 border-t border-[#E0F2FE] mb-3 sm:mb-4">
                          {item.bulletPointsAr.map((bullet, bIdx) => (
                            <div key={bIdx} className="flex items-start gap-2 text-[11px] sm:text-xs text-[#475569]">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488] shrink-0 mt-0.5" />
                              <span className="leading-normal">{bullet}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Footer Link or Badge */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                        {item.badgeTagAr && (
                          <span className="text-[10px] sm:text-[11px] font-bold text-[#0284C7] bg-sky-50 px-2.5 py-1 rounded-lg border border-[#E0F2FE]">
                            ★ {item.badgeTagAr}
                          </span>
                        )}

                        {item.linkUrl && (
                          <a
                            href={item.linkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#0284C7] hover:text-[#0369A1] underline decoration-[#0284C7]/40 underline-offset-4 transition-colors mr-auto"
                          >
                            <span>{item.linkTextAr || 'المزيد التفاصيل المعتمدة'}</span>
                            <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#0284C7]" />
                          </a>
                        )}
                      </div>

                    </div>

                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
