import React, { useState } from 'react';
import { Building2, GraduationCap, HeartHandshake, Shield, Sparkles, ExternalLink, Calendar, CheckCircle2 } from 'lucide-react';
import { DOCTOR_INFO, CAREER_MILESTONES } from '../data/doctorData';
import { WikipediaLogo } from './PlatformLogos';

export const Biography: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <section id="biography" className="py-24 bg-[#F8FAFC] relative border-t border-[#E0F2FE]">
      
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-sky-100/50 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-[#E0F2FE] text-xs font-semibold text-[#0284C7]">
            <GraduationCap className="w-4 h-4 text-[#0284C7]" />
            <span>المسيرة العلمية والقيادية</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] font-tajawal">
            قيادة طبية وإنسانية في أوقات التحديات
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">
            محطات مضيئة من العطاء الأكاديمي، الأبحاث الطبية، وخدمة الأطفال والنساء في اليمن وعلى الساحة العالمية.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* Key Leadership Pillars */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white border border-[#E0F2FE] rounded-2xl p-6 space-y-4 shadow-sm">
              <div className="flex items-center gap-3 text-[#0F172A]">
                <Building2 className="w-6 h-6 text-[#0284C7]" />
                <h3 className="text-xl font-bold font-tajawal">جامعة صنعاء ومستشفى السبعين</h3>
              </div>
              <p className="text-sm text-[#475569] leading-relaxed">
                تقود الأستاذة الدكتورة نجلاء السنبلي قسم طب الأطفال بمستشفى السبعين للأمومة والطفولة بصنعاء، حيث تدير العناية المركزة وأقسام الطوارئ والأبحاث الأكاديمية لكلية الطب بجامعة صنعاء.
              </p>
              <div className="pt-2 flex items-center justify-between text-xs text-[#0284C7] font-bold">
                <span>تدريب مئات الأطباء والباحثين</span>
                <CheckCircle2 className="w-4 h-4 text-[#0D9488]" />
              </div>
            </div>

            <div className="bg-white border border-[#E0F2FE] rounded-2xl p-6 space-y-4 shadow-sm">
              <div className="flex items-center gap-3 text-[#0F172A]">
                <HeartHandshake className="w-6 h-6 text-[#0284C7]" />
                <h3 className="text-xl font-bold font-tajawal">شراكة ليفربول والأبحاث الاستوائية (LSTM)</h3>
              </div>
              <p className="text-sm text-[#475569] leading-relaxed">
                تعتبر خريجة وشريكة رئيسية لمدرسة ليفربول للطب الاستوائي بالمملكة المتحدة، حيث أسهمت في قيادة دراسات رائدة عن الفيروسات التنفسية والسل وصمود الطواقم الطبية.
              </p>
              <a
                href={DOCTOR_INFO.wikipediaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#0284C7] hover:underline pt-1"
              >
                <WikipediaLogo className="w-4 h-4" />
                <span>السيرة في ويكيبيديا (Wikipedia)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Inspiration Quote Box */}
            <div className="p-6 rounded-2xl bg-sky-50 border border-[#E0F2FE] relative">
              <div className="text-3xl text-[#0284C7] font-serif leading-none">“</div>
              <p className="text-sm italic text-[#0F172A] font-amiri text-lg leading-relaxed mt-[-10px]">
                "إن إنقاذ حياة طفل واحد في أقسائ ظروف الحرب يمثل أسمى درجات الواجب الطبي والإنساني، والبحث العلمي هو السلاح الأقوى لحماية صحة أجيال المستقبل."
              </p>
              <div className="mt-3 text-xs font-bold text-[#0284C7] text-left">
                — أ. د. نجلاء السنبلي (من محاضرة ليفربول)
              </div>
            </div>

          </div>

          {/* Interactive Career Timeline */}
          <div className="lg:col-span-7 bg-white border border-[#E0F2FE] rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="text-xl font-bold text-[#0F172A] font-tajawal mb-6 pb-3 border-b border-[#E0F2FE] flex items-center justify-between">
              <span>المحطات والأدوار القيادية</span>
              <Calendar className="w-5 h-5 text-[#0284C7]" />
            </h3>

            {/* Timeline Stepper */}
            <div className="space-y-6 relative before:absolute before:inset-0 before:right-4 before:w-0.5 before:bg-[#E0F2FE]">
              {CAREER_MILESTONES.map((item, index) => (
                <div
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`relative pr-10 cursor-pointer group transition-all ${
                    activeTab === index ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  {/* Circle Marker */}
                  <div
                    className={`absolute right-1.5 top-1 w-5 h-5 rounded-full border-2 transition-all flex items-center justify-center ${
                      activeTab === index
                        ? 'bg-[#0284C7] border-sky-200 shadow-md scale-110'
                        : 'bg-white border-[#0284C7]/50 group-hover:border-[#0284C7]'
                    }`}
                  >
                    {activeTab === index && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                  </div>

                  {/* Milestone Card Content */}
                  <div
                    className={`p-4 rounded-xl transition-all border ${
                      activeTab === index
                        ? 'bg-sky-50 border-[#0284C7]/40 shadow-sm'
                        : 'bg-slate-50 border-transparent hover:border-[#E0F2FE]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-sky-100 text-[#0284C7] border border-sky-200">
                        {item.year}
                      </span>
                      <span className="text-xs text-[#0D9488] font-medium">{item.institutionAr}</span>
                    </div>

                    <h4 className="text-base font-bold text-[#0F172A] font-tajawal mt-1">
                      {item.roleAr}
                    </h4>

                    <p className="text-xs text-[#475569] mt-2 leading-relaxed">
                      {item.descriptionAr}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
