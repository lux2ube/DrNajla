import React from 'react';
import { Award, ExternalLink, Sparkles, ShieldCheck, Globe2, Trophy } from 'lucide-react';
import { AWARDS } from '../data/doctorData';
import awardSealImg from '../assets/images/health_heroine_seal_1786509659239.jpg';

export const AwardsHonors: React.FC = () => {
  return (
    <section id="awards" className="py-24 bg-[#F8FAFC] relative border-t border-[#E0F2FE] overflow-hidden">
      
      {/* Background Lighting */}
      <div className="absolute top-10 right-1/4 w-96 h-96 bg-sky-100/50 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-[#E0F2FE] text-xs font-semibold text-[#0284C7] shadow-sm">
            <Trophy className="w-4 h-4 text-[#0284C7]" />
            <span>التكريم والجوائز الدولية</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] font-tajawal">
            اعتراف دولي بإنجازات طبية استثنائية
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">
            تم تكريم الأستاذة الدكتورة نجلاء السنبلي في المحافل الطبية الدولية بجنيف، ليفربول، والولايات المتحدة تقديراً لبسالتها العلمية والإنسانية.
          </p>
        </div>

        {/* Featured Award Hero Card */}
        <div className="mb-12 bg-white border border-[#E0F2FE] rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            
            <div className="md:col-span-8 space-y-4 text-right">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-[#0284C7] text-xs font-bold border border-[#E0F2FE]">
                <Globe2 className="w-3.5 h-3.5" />
                <span>جنيف - جمعية الصحة العالمية (WHO / WHA)</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-tajawal">
                جائزة بطلة الصحة العالمية (Heroine of Health Award)
              </h3>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                مُنحت هذه الجائزة الرفيعة من قِبل منظمة Women in Global Health على هامش انعقاد جمعية الصحة العالمية التابعة لمنظمة الصحة العالمية بـ جنيف، كإحدى أبرز القيادات الطبية النسائية اللاتي قدمن تضحيات استثنائية لحماية حياة المرضى والأطفال في مناطق النزاعات.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={AWARDS[0].sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs shadow-md transition-all"
                >
                  <span>عرض التغطية الرسمية في LSTM News</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <a
                  href="https://womeningh.org/our-member/dr-najla-al-sonboli/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sky-50 text-[#0284C7] font-medium text-xs border border-[#E0F2FE] hover:bg-sky-100 transition-all"
                >
                  <span>ملف بطلة الصحة العالمية (WGH)</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="md:col-span-4 flex justify-center">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden border-2 border-[#E0F2FE] shadow-md relative group">
                <img
                  src={awardSealImg}
                  alt="Heroine of Health Award"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-2 left-2 right-2 text-center text-[10px] font-bold text-white bg-slate-900/80 backdrop-blur-sm py-1 rounded">
                  وسام التتويج العالمي - جنيف
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Awards Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {AWARDS.slice(1).map((award) => (
            <div
              key={award.id}
              className="bg-white border border-[#E0F2FE] hover:border-sky-300 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0284C7] bg-sky-50 px-3 py-1 rounded-full border border-[#E0F2FE]">
                    {award.year} | {award.location}
                  </span>
                  <Award className="w-5 h-5 text-[#0284C7]" />
                </div>

                <h4 className="text-lg font-bold text-[#0F172A] font-tajawal leading-snug">
                  {award.titleAr}
                </h4>

                <p className="text-xs text-[#0D9488] font-medium">
                  {award.organizationAr}
                </p>

                <p className="text-xs text-[#475569] leading-relaxed">
                  {award.descriptionAr}
                </p>
              </div>

              <div className="pt-6 border-t border-[#E0F2FE] mt-4">
                <a
                  href={award.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284C7] hover:text-[#0369A1] transition-colors"
                >
                  <span>مصدر الخبر والتوثيق</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#0284C7]" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
