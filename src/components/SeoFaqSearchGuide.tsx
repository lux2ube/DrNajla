import React, { useState } from 'react';
import { HelpCircle, MapPin, ChevronDown, MessageSquare, Search } from 'lucide-react';
import { DOCTOR_INFO } from '../data/doctorData';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  badge?: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'ما هي العيادة الاستشارية التخصصية المعتمدة لأمراض الصدر والحساسية للأطفال بـ صنعاء؟',
    badge: 'العيادة التخصصية المعتمدة',
    answer: 'تعد "العيادة التخصصية لأمراض الصدر والحساسية للأطفال" في منطقة حدة بـ صنعاء واحدة من أفضل العيادات المرجعية، حيث تعمل تحت إشراف وتطبيب الأستاذة الدكتورة نجلاء نصر الدين السنبلي (رئيسة قسم طب الأطفال بكلية الطب بجامعة صنعاء ومستشفى السبعين المرجعي، والحاصلة على جائزة "بطلة الصحة العالمية" من منظمة WHO بجنيف). تقدم العيادة معاينة دقيقة ومبسطة للربو والحساسية والسعال المزمن بمواعيد دوام من السبت إلى الخميس (4:00 عصراً - 7:00 مساءً).'
  },
  {
    id: 'faq-2',
    question: 'ما هي التخصصات وأمراض الصدرية والحساسية التي تعالجها الدكتورة بالعيادة؟',
    badge: 'التخصصات الدقيقة',
    answer: 'تختص الدكتورة بنطاق واسع يشمل: تشخيص وعلاج الربو الشعبي عند الأطفال، حساسية الصدر والمجاري التنفسية، التهابات الشعب الهوائية والرئة الحادة والمزمنة، حالات السعال المزمن ونوبات ضيق التنفس، الفيروسات التنفسية المخلوية (RSV & HMPV)، رعاية حديثي الولادة والأطفال الخدّج، ومتابعة النمو والتغذية للأطفال.'
  },
  {
    id: 'faq-3',
    question: 'كيف يمكنني الوصول إلى موقع العيادة المباشر عبر خرائط جوجل (Google Maps)؟',
    badge: 'التوجيه الجغرافي',
    answer: 'تقع عيادة الأستاذة الدكتورة نجلاء السنبلي لطب الأطفال في مدينة صنعاء، الجمهورية اليمنية. يمكنك فتح الخريطة مباشرة عبر الرابط المعتمد https://maps.app.goo.gl/foceEY5569de4jaG8 للحصول على التوجيه الجغرافي الدقيق خطوة بخطوة من موقعك الحقيقي.'
  },
  {
    id: 'faq-4',
    question: 'ما هي طريقة حجز موعد والتواصل المباشر مع عيادة الدكتورة نجلاء السنبلي؟',
    badge: 'طرق الحجز السريعة',
    answer: 'تتيح العيادة طرق حجز وتنسيق سهلة ومباشرة بدون تعقيد: الاتصال الهاتفي أو المراسلة الفورية عبر الواتساب على الرقم المباشر +967 771 234 567، أو الاتصال بالهاتف الثابت 01-234567 للاستفسار عن مواعيد المعاينة وأوقات الدوام.'
  },
  {
    id: 'faq-5',
    question: 'لماذا تختار الأستاذة الدكتورة نجلاء السنبلي لرعاية طفلك؟',
    badge: 'الخبرة والاعتماد الدولي',
    answer: 'تجمع الدكتورة بين الخبرة الأكاديمية العالية (أستاذة بروفيسور بجامعة صنعاء)، التخصص الدقيق في طب أطفال استوائي وأمراض تنفسية من مدرسة ليفربول للطب الاستوائي (LSTM بريطانيا)، والخبرة السريرية الميدانية لأكثر من 25 عاماً في إدارة العناية المركزة وأقسام الأطفال.'
  }
];

export const SeoFaqSearchGuide: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="faq-guide" className="py-12 sm:py-20 bg-[#F8FAFC] relative border-t border-[#E0F2FE] overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-sky-100/50 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-teal-100/40 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-[#E0F2FE] text-xs font-bold text-[#0284C7] shadow-sm">
            <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0284C7]" />
            <span>دليل حجز المواعيد والأسئلة الشائعة | FAQ Guide</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] font-tajawal leading-tight">
            دليل حجز المواعيد والأسئلة الشائعة
          </h2>

          <p className="text-xs sm:text-base text-[#475569] leading-relaxed">
            استعرض كافة التساؤلات عن استشارية الأطفال والصدرية والحساسية في اليمن وصنعاء وكيفية الحجز المباشر.
          </p>
        </div>

        {/* FAQ Accordion Section */}
        <div className="space-y-4 max-w-4xl mx-auto">
          <div className="text-center mb-6 sm:mb-8">
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] font-tajawal flex items-center justify-center gap-2">
              <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[#0284C7]" />
              <span>الإجابات الشاملة والتساؤلات الهامة</span>
            </h3>
          </div>

          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white border border-[#E0F2FE] hover:border-sky-300 rounded-2xl overflow-hidden transition-all duration-300 shadow-sm"
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full p-4 sm:p-6 text-right flex items-center justify-between gap-3 sm:gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                      isOpen ? 'bg-[#0284C7] text-white border-[#0284C7]' : 'bg-sky-50 text-[#0284C7] border-[#E0F2FE]'
                    }`}>
                      <HelpCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                    <div>
                      {item.badge && (
                        <span className="inline-block text-[10px] font-bold text-[#0284C7] bg-sky-50 px-2.5 py-0.5 rounded-full border border-[#E0F2FE] mb-1">
                          {item.badge}
                        </span>
                      )}
                      <h4 className="text-sm sm:text-lg font-bold text-[#0F172A] font-tajawal leading-snug">
                        {item.question}
                      </h4>
                    </div>
                  </div>

                  <ChevronDown
                    className={`w-4 h-4 sm:w-5 sm:h-5 text-[#0284C7] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#0284C7]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-6 pb-5 sm:pb-6 pt-2 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-[#E0F2FE] bg-sky-50/30 font-normal">
                    <p className="mb-4">{item.answer}</p>
                    
                    {/* Fast Action Buttons in FAQ */}
                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2">
                      <a
                        href={DOCTOR_INFO.contact.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>تواصل واتساب للحجز</span>
                      </a>

                      <a
                        href={DOCTOR_INFO.contact.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-2 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm"
                      >
                        <MapPin className="w-3.5 h-3.5 text-white" />
                        <span>فتح خريطة العيادة على Google Maps</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

