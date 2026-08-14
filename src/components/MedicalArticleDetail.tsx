import React, { useState } from 'react';
import { ArrowRight, Clock, Calendar, CheckCircle2, MapPin, Phone, MessageSquare, AlertCircle, Share2, Award, ChevronDown, Stethoscope, Sparkles } from 'lucide-react';
import { MedicalArticle } from '../types';
import { DOCTOR_INFO } from '../data/doctorData';

interface MedicalArticleDetailProps {
  article: MedicalArticle;
  onBack: () => void;
  onNavigateToOtherArticle: (slug: string) => void;
  allArticles: MedicalArticle[];
}

export const MedicalArticleDetail: React.FC<MedicalArticleDetailProps> = ({
  article,
  onBack,
  onNavigateToOtherArticle,
  allArticles
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [copiedLink, setCopiedLink] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  const otherArticles = allArticles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <article className="min-h-screen bg-[#F8FAFC] text-[#0F172A] py-12 px-4 sm:px-6 lg:px-8 font-tajawal">
      
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Top Breadcrumb & Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E0F2FE] pb-4">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#0284C7] bg-white hover:bg-sky-50 px-4 py-2 rounded-xl border border-[#E0F2FE] transition-all cursor-pointer shadow-sm"
          >
            <ArrowRight className="w-4 h-4 text-[#0284C7]" />
            <span>العودة للمكتبة الطبية والصفحة الرئيسية</span>
          </button>

          <div className="flex items-center gap-3 text-xs text-[#475569]">
            <span className="bg-sky-50 px-3 py-1 rounded-full text-[#0284C7] border border-[#E0F2FE] font-bold">
              {article.categoryAr}
            </span>
            <span className="flex items-center gap-1 font-mono">
              <Clock className="w-3.5 h-3.5 text-[#0284C7]" />
              {article.readTimeMinutes} دقائق قراءة
            </span>
          </div>
        </div>

        {/* Article Main Header Banner */}
        <header className="space-y-6 text-right bg-white p-6 sm:p-10 rounded-3xl border border-[#E0F2FE] shadow-sm relative overflow-hidden">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-50 text-[#0284C7] text-xs font-bold border border-[#E0F2FE]">
            <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>مقال طبي استشاري موثوق</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] font-tajawal leading-tight">
            {article.titleAr}
          </h1>

          <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-normal">
            {article.summaryAr}
          </p>

          {/* Author Badge Banner */}
          <div className="pt-4 border-t border-[#E0F2FE] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-[#E0F2FE] flex items-center justify-center text-[#0284C7] shrink-0 shadow-sm">
                <Stethoscope className="w-6 h-6 text-[#0284C7]" />
              </div>
              <div className="text-right">
                <h4 className="text-xs sm:text-sm font-bold text-[#0284C7] font-tajawal">
                  مراجعة وإشراف: {DOCTOR_INFO.nameAr}
                </h4>
                <p className="text-[11px] text-[#475569]">
                  رئيسة قسم طب الأطفال - جامعة صنعاء ومستشفى السبعين • بطلة الصحة العالمية (WHO)
                </p>
              </div>
            </div>

            <button
              onClick={handleShare}
              className="px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-xs text-[#0284C7] border border-[#E0F2FE] flex items-center gap-2 cursor-pointer transition-all"
            >
              <Share2 className="w-4 h-4 text-[#0284C7]" />
              <span>{copiedLink ? 'تم نسخ الرابط!' : 'مشاركة المقال'}</span>
            </button>
          </div>

        </header>

        {/* Medical Disclaimer Alert */}
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-xs leading-relaxed flex items-start gap-3 shadow-sm">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong className="block text-amber-900 font-bold mb-1">تنويه طبي هام:</strong>
            <span>المعلومات الواردة في هذا المقال هي لأغراض تثقيفية وتوعوية عامة ولا تغني إطلاقاً عن الفحص السريري المباشر للطفل بالسماعة الصدرية وتقييم الحالة من قبل الطبيب المعالج بالعيادة.</span>
          </div>
        </div>

        {/* Article Body Sections */}
        <div className="space-y-10">
          {article.sections.map((sec, idx) => (
            <section
              key={idx}
              className="bg-white border border-[#E0F2FE] rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] font-tajawal border-b border-[#E0F2FE] pb-3 flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-[#0284C7]" />
                <span>{sec.headingAr}</span>
              </h2>

              <p className="text-sm sm:text-base text-[#0F172A] leading-relaxed font-normal">
                {sec.contentAr}
              </p>

              {sec.bulletPointsAr && sec.bulletPointsAr.length > 0 && (
                <ul className="space-y-2.5 pt-2">
                  {sec.bulletPointsAr.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#475569]">
                      <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                      <span className="leading-normal">{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* FAQ Section for Article */}
        {article.faq && article.faq.length > 0 && (
          <section className="bg-white border border-[#E0F2FE] rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
            <h3 className="text-xl font-bold text-[#0F172A] font-tajawal border-b border-[#E0F2FE] pb-3">
              أسئلة شائعة حول هذا الموضوع
            </h3>

            <div className="space-y-3">
              {article.faq.map((faqItem, fIdx) => {
                const isOpen = openFaqIndex === fIdx;
                return (
                  <div
                    key={fIdx}
                    className="bg-sky-50/50 border border-[#E0F2FE] rounded-2xl overflow-hidden transition-all"
                  >
                    <button
                      onClick={() => toggleFaq(fIdx)}
                      className="w-full p-4 text-right flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-[#0284C7] cursor-pointer"
                    >
                      <span>{faqItem.questionAr}</span>
                      <ChevronDown className={`w-4 h-4 text-[#0284C7] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-xs text-[#475569] leading-relaxed border-t border-[#E0F2FE] pt-3">
                        {faqItem.answerAr}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Direct Action Booking Card */}
        <section className="p-8 rounded-3xl bg-white border border-[#E0F2FE] shadow-md text-center space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#0284C7] bg-sky-50 px-3 py-1 rounded-full border border-[#E0F2FE]">
              حجز موعد بالعيادة
            </span>
            <h3 className="text-2xl font-extrabold text-[#0F172A] font-tajawal">
              هل يحتاج طفلك إلى استشارة ومعاينة صدرية متخصصة في صنعاء؟
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] max-w-2xl mx-auto">
              احجز موعدك الآن في عيادة الأستاذة الدكتورة نجلاء السنبلي للحصول على تقييم سريري دقيق وخطة علاجية موثوقة.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={DOCTOR_INFO.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-sm transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>تواصل عبر الواتساب للحجز</span>
            </a>

            <a
              href={DOCTOR_INFO.contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-2xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-sm transition-all"
            >
              <MapPin className="w-4 h-4 text-white" />
              <span>فتح موقع العيادة على Google Maps</span>
            </a>
          </div>
        </section>

        {/* Related Articles Suggestions */}
        {otherArticles.length > 0 && (
          <section className="space-y-4 pt-6 border-t border-[#E0F2FE]">
            <h3 className="text-lg font-bold text-[#0F172A] font-tajawal">
              مقالات طبية ذات صلة:
            </h3>

            <div className="grid sm:grid-cols-3 gap-4">
              {otherArticles.map((relArt) => (
                <div
                  key={relArt.slug}
                  onClick={() => onNavigateToOtherArticle(relArt.slug)}
                  className="bg-white hover:bg-sky-50 border border-[#E0F2FE] hover:border-[#0284C7] p-4 rounded-2xl cursor-pointer transition-all space-y-2 group shadow-sm"
                >
                  <span className="text-[10px] text-[#0284C7] font-bold">
                    {relArt.categoryAr}
                  </span>
                  <h4 className="text-xs font-bold text-[#0F172A] group-hover:text-[#0284C7] line-clamp-2">
                    {relArt.titleAr}
                  </h4>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>
    </article>
  );
};
