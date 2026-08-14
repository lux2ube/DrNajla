import React from 'react';
import { BookOpen, ArrowLeft, Clock, Sparkles, Stethoscope, Activity, Wind, Shield, Microscope, Award } from 'lucide-react';
import { MEDICAL_ARTICLES } from '../data/medicalArticlesData';
import { MedicalArticle } from '../types';

interface MedicalArticlesListProps {
  onSelectArticle: (slug: string) => void;
  onNavigateToLanding?: () => void;
}

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Activity,
  Wind,
  Stethoscope,
  Shield,
  Microscope,
  Award
};

export const MedicalArticlesList: React.FC<MedicalArticlesListProps> = ({
  onSelectArticle,
  onNavigateToLanding
}) => {
  return (
    <section id="articles" className="py-20 bg-[#F8FAFC] relative border-t border-[#E0F2FE] overflow-hidden">
      
      {/* Background Lighting */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-sky-100/50 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-100/40 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-xs font-bold text-[#0284C7] shadow-sm">
            <BookOpen className="w-4 h-4 text-[#0284C7]" />
            <span>المكتبة الطبية والتثقيفية | Medical Knowledge Hub</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] font-tajawal leading-tight">
            المقالات الطبية والدليل الاستشاري لصدرية الأطفال
          </h2>

          <p className="text-base text-[#475569] leading-relaxed">
            محتوى استشاري موثوق بأسلوب علمي مبسط يُجيب على أكثر التساؤلات قلقاً للأمهات والآباء في صنعاء واليمن تحت إشراف أ.د. نجلاء السنبلي.
          </p>

          {onNavigateToLanding && (
            <div className="pt-2">
              <button
                onClick={onNavigateToLanding}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white hover:bg-sky-50 border border-[#E0F2FE] text-xs font-bold text-[#0284C7] transition-all shadow-sm hover:scale-105 cursor-pointer"
              >
                <Award className="w-4 h-4 text-[#0284C7]" />
                <span>دليل اختيار أفضل دكتورة أطفال وصدرية في صنعاء</span>
              </button>
            </div>
          )}
        </div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MEDICAL_ARTICLES.map((article: MedicalArticle) => {
            const IconComp = iconMap[article.iconName] || Stethoscope;

            return (
              <div
                key={article.slug}
                className="bg-white border border-[#E0F2FE] hover:border-sky-300 rounded-3xl p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  
                  {/* Category & Read Time */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-sky-50 text-[#0284C7] border border-[#E0F2FE] flex items-center gap-1.5">
                      <IconComp className="w-3.5 h-3.5 text-[#0284C7]" />
                      <span>{article.categoryAr}</span>
                    </span>

                    <span className="text-[11px] text-[#0D9488] font-medium flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#0D9488]" />
                      <span>قراءة {article.readTimeMinutes} دقائق</span>
                    </span>
                  </div>

                  {/* Article Title */}
                  <h3
                    onClick={() => onSelectArticle(article.slug)}
                    className="text-lg sm:text-xl font-bold text-[#0F172A] font-tajawal leading-snug group-hover:text-[#0284C7] cursor-pointer transition-colors"
                  >
                    {article.titleAr}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs text-[#475569] leading-relaxed line-clamp-3 font-normal">
                    {article.summaryAr}
                  </p>

                  {/* SEO Keyword Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {article.keywords.slice(0, 3).map((kw, kIdx) => (
                      <span
                        key={kIdx}
                        className="text-[10px] text-[#0284C7] bg-sky-50/80 px-2.5 py-0.5 rounded-md border border-[#E0F2FE]"
                      >
                        #{kw}
                      </span>
                    ))}
                  </div>

                </div>

                {/* Read Article Action Button */}
                <div className="pt-6 border-t border-[#E0F2FE] mt-6">
                  <button
                    onClick={() => onSelectArticle(article.slug)}
                    className="w-full py-3 px-4 bg-sky-50 hover:bg-[#0284C7] text-[#0284C7] hover:text-white font-bold text-xs rounded-2xl flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-sm group-hover:shadow-md"
                  >
                    <span>قراءة المقال الطبي الشامل</span>
                    <ArrowLeft className="w-4 h-4 text-[#0284C7] group-hover:text-white group-hover:-translate-x-1 transition-transform" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
