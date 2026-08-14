import React from 'react';
import { Newspaper, ExternalLink, Play, Sparkles, Globe, Radio } from 'lucide-react';
import { MEDIA_ARTICLES } from '../data/doctorData';

export const MediaSection: React.FC = () => {
  return (
    <section id="media" className="py-24 bg-[#F8FAFC] relative border-t border-[#E0F2FE]">
      
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-sky-100/50 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-[#E0F2FE] text-xs font-semibold text-[#0284C7] shadow-sm">
            <Newspaper className="w-4 h-4 text-[#0284C7]" />
            <span>التوثيق والتغطيات الإعلامية الدولية</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] font-tajawal">
            التقارير والمقالات الصحفية العالمية
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">
            تغطيات استقصائية ومقالات علمية صادرة عن أكبر الصحف والمؤسسات الأكاديمية والطبية في المملكة المتحدة والولايات المتحدة والسويسرا.
          </p>
        </div>

        {/* Featured Short Video Banner */}
        <div className="mb-12 p-6 sm:p-8 rounded-3xl bg-white border border-[#E0F2FE] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-right">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs font-bold border border-red-100">
              <Radio className="w-3.5 h-3.5 text-red-500 animate-pulse" />
              <span>مقطع مرئي احتفائي - جامعة صنعاء</span>
            </div>
            <h3 className="text-xl font-bold text-[#0F172A] font-tajawal">
              تكريم طلاب كلية الطب للأستاذة الدكتورة نجلاء السنبلي
            </h3>
            <p className="text-xs text-[#475569]">
              مقطع قصير ينقل مشاعر الوفاء والتقدير للجهود التعليمية والأنشطة الأكاديمية في ملتقى الطالب الجامعي بصنعاء.
            </p>
          </div>

          <a
            href="https://www.youtube.com/shorts/gxvpDH4fCwg"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-6 py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-all"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>مشاهدة المقطع المباشر على YouTube</span>
          </a>
        </div>

        {/* Articles & Press Coverage Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MEDIA_ARTICLES.map((article) => (
            <div
              key={article.id}
              className="bg-white border border-[#E0F2FE] hover:border-sky-300 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0284C7] bg-sky-50 px-3 py-1 rounded-full border border-[#E0F2FE]">
                    {article.publisherAr}
                  </span>
                  {article.date && (
                    <span className="text-[11px] text-[#64748B] font-mono">
                      {article.date}
                    </span>
                  )}
                </div>

                <h4 className="text-lg font-bold text-[#0F172A] font-tajawal leading-snug">
                  {article.titleAr}
                </h4>

                <p className="text-xs text-[#475569] leading-relaxed">
                  {article.summaryAr}
                </p>
              </div>

              <div className="pt-6 border-t border-[#E0F2FE] mt-4">
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284C7] hover:text-[#0369A1] transition-colors"
                >
                  <span>قراءة التقرير الكامل بـ {article.publisherAr}</span>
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

