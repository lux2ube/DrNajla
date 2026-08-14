import React from 'react';
import { ArrowRight, Award, CheckCircle2, MapPin, MessageSquare, Phone, ShieldCheck, Stethoscope, Star, Building2, GraduationCap, HeartPulse } from 'lucide-react';
import { DOCTOR_INFO } from '../data/doctorData';

interface DoctorLandingSanaaPageProps {
  onBack: () => void;
  onSelectArticle: (slug: string) => void;
}

export const DoctorLandingSanaaPage: React.FC<DoctorLandingSanaaPageProps> = ({
  onBack,
  onSelectArticle
}) => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] py-12 px-4 sm:px-6 lg:px-8 font-tajawal">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Back Navigation Button */}
        <div className="border-b border-[#E0F2FE] pb-4">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#0284C7] bg-white hover:bg-sky-50 px-4 py-2 rounded-xl border border-[#E0F2FE] transition-all cursor-pointer shadow-sm"
          >
            <ArrowRight className="w-4 h-4 text-[#0284C7]" />
            <span>العودة للرئيسية والملف الشخصي الكامل</span>
          </button>
        </div>

        {/* Hero Banner Section for Sanaa Landing */}
        <header className="bg-white p-8 sm:p-12 rounded-3xl border border-[#E0F2FE] shadow-md relative overflow-hidden text-right space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 text-[#0284C7] text-xs font-bold border border-[#E0F2FE]">
            <Star className="w-4 h-4 text-[#0284C7] fill-[#0284C7]" />
            <span>العيادة التخصصية المرجعية لأمراض الصدر والحساسية للأطفال</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] font-tajawal leading-tight">
            {DOCTOR_INFO.clinic.nameAr}
          </h1>

          <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-3xl">
            إحدى أفضل وأرقى العيادات التخصصية المعتمدة لعلاج أمراض الصدر والحساسية والربو والجهاز التنفسي لدى الأطفال في العاصمة صنعاء، تحت إشراف وتطبيب <strong className="text-[#0284C7]">الأستاذة الدكتورة نجلاء نصر الدين السنبلي</strong> (رئيسة قسم طب الأطفال بكلية الطب جامعة صنعاء ومستشفى السبعين المرجعي، والحائزة على جائزة بطلة الصحة العالمية من منظمة WHO بجنيف).
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a
              href={DOCTOR_INFO.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>حجز موعد بالعيادة عبر الواتساب</span>
            </a>

            <a
              href={DOCTOR_INFO.contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-2xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all"
            >
              <MapPin className="w-4 h-4 text-white" />
              <span>موقع العيادة المباشر على Google Maps</span>
            </a>
          </div>
        </header>

        {/* Why Choose Prof Dr Najla Section */}
        <section className="bg-white border border-[#E0F2FE] rounded-3xl p-8 space-y-6 shadow-sm">
          <h2 className="text-2xl font-bold text-[#0F172A] font-tajawal border-b border-[#E0F2FE] pb-3 flex items-center gap-2">
            <Award className="w-6 h-6 text-[#0284C7]" />
            <span>معايير الاختيار والريادة الطبية في صنعاء</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#F8FAFC] p-5 rounded-2xl border border-[#E0F2FE] space-y-2">
              <div className="flex items-center gap-2 text-[#0284C7] font-bold text-sm">
                <GraduationCap className="w-5 h-5 text-[#0284C7]" />
                <span>أستاذ بروفيسور رئيسة القسم</span>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                تقود القسم الأكاديمي والسريري لطب الأطفال في كبرى جامعات ومستشفيات اليمن للأمومة والطفولة.
              </p>
            </div>

            <div className="bg-[#F8FAFC] p-5 rounded-2xl border border-[#E0F2FE] space-y-2">
              <div className="flex items-center gap-2 text-[#0284C7] font-bold text-sm">
                <Stethoscope className="w-5 h-5 text-[#0284C7]" />
                <span>تخصص دقيق في صدرية ورئة الأطفال</span>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                مؤهلات وأبحاث دولية متقدمة من مدرسة ليفربول للطب الاستوائي (LSTM بريطانيا) في الربو والحساسية والسل.
              </p>
            </div>

            <div className="bg-[#F8FAFC] p-5 rounded-2xl border border-[#E0F2FE] space-y-2">
              <div className="flex items-center gap-2 text-[#0284C7] font-bold text-sm">
                <ShieldCheck className="w-5 h-5 text-[#0284C7]" />
                <span>تكريم دولي من WHO</span>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                حائزة على لقب بطلة الصحة العالمية جنيف نظير تفانيها وخدمتها لطب الأطفال في اليمن.
              </p>
            </div>

            <div className="bg-[#F8FAFC] p-5 rounded-2xl border border-[#E0F2FE] space-y-2">
              <div className="flex items-center gap-2 text-[#0284C7] font-bold text-sm">
                <HeartPulse className="w-5 h-5 text-[#0284C7]" />
                <span>خبرة سريرية لأكثر من 25 عاماً</span>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                رعاية وإشراف مباشر على أكثر من 10,000 حالة سنوياً من الأطفال والرضع والحالات الحرجة.
              </p>
            </div>
          </div>
        </section>

        {/* Specialized Medical Articles Shortcut */}
        <section className="bg-white border border-[#E0F2FE] rounded-3xl p-8 space-y-6 shadow-sm">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-[#0F172A] font-tajawal">
              أبرز الحالات والتخصصات المعالجة بالعيادة
            </h2>
            <p className="text-xs text-[#475569]">
              انقر على أي من المقالات التالية لقراءة التفاصيل الطبية والدليل الوقائي:
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            <button
              onClick={() => onSelectArticle('chronic-cough')}
              className="p-4 bg-sky-50/50 hover:bg-sky-50 border border-[#E0F2FE] rounded-2xl text-right transition-all cursor-pointer space-y-1 group"
            >
              <h3 className="text-sm font-bold text-[#0284C7] group-hover:text-[#0369A1]">
                علاج الكحة المزمنة عند الأطفال
              </h3>
              <p className="text-[11px] text-[#475569]">أسباب السعال المستمر ومتى يكون خطيراً</p>
            </button>

            <button
              onClick={() => onSelectArticle('asthma-in-children')}
              className="p-4 bg-sky-50/50 hover:bg-sky-50 border border-[#E0F2FE] rounded-2xl text-right transition-all cursor-pointer space-y-1 group"
            >
              <h3 className="text-sm font-bold text-[#0284C7] group-hover:text-[#0369A1]">
                الربو وحساسية الصدر والغبار
              </h3>
              <p className="text-[11px] text-[#475569]">التعامل الآمن مع البخاخات والنوبات</p>
            </button>

            <button
              onClick={() => onSelectArticle('wheezing-infants')}
              className="p-4 bg-sky-50/50 hover:bg-sky-50 border border-[#E0F2FE] rounded-2xl text-right transition-all cursor-pointer space-y-1 group"
            >
              <h3 className="text-sm font-bold text-[#0284C7] group-hover:text-[#0369A1]">
                الصفير والأزيز عند الرضع
              </h3>
              <p className="text-[11px] text-[#475569]">الخرخرة وصوت الصدر في العام الأول</p>
            </button>
          </div>
        </section>

        {/* Clinic Location & Details Card */}
        <section className="bg-white border border-[#E0F2FE] rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#E0F2FE] pb-4">
            <div>
              <span className="text-[11px] font-bold text-[#0284C7] bg-sky-50 px-3 py-1 rounded-full border border-[#E0F2FE]">
                بيانات ومعلومات العيادة التخصصية بـ صنعاء
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] font-tajawal mt-2">
                {DOCTOR_INFO.clinic.nameAr}
              </h2>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E0F2FE] space-y-1">
              <span className="text-[11px] text-[#0284C7] font-bold block">الموقع المعتمد:</span>
              <span className="text-xs font-bold text-[#0F172A]">{DOCTOR_INFO.clinic.locationAr}</span>
            </div>

            <div className="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E0F2FE] space-y-1">
              <span className="text-[11px] text-[#0284C7] font-bold block">مواعيد الدوام والاستقبال:</span>
              <span className="text-xs font-bold text-[#0F172A]">{DOCTOR_INFO.clinic.workingHoursAr}</span>
            </div>

            <div className="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E0F2FE] space-y-1">
              <span className="text-[11px] text-[#0284C7] font-bold block">متوسط وقت الانتظار:</span>
              <span className="text-xs font-bold text-[#0D9488]">{DOCTOR_INFO.clinic.waitTimeAr}</span>
            </div>

            <div className="bg-[#F8FAFC] p-4 rounded-2xl border border-[#E0F2FE] space-y-1">
              <span className="text-[11px] text-[#0284C7] font-bold block">التطبيب والإشراف:</span>
              <span className="text-xs font-bold text-[#0F172A]">أ.د. نجلاء السنبلي</span>
            </div>
          </div>
        </section>

        {/* Contact and Map Section */}
        <section className="bg-white p-8 rounded-3xl border border-[#E0F2FE] shadow-md text-center space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-[#0F172A] font-tajawal">
              عنوان العيادة ومعلومات التواصل بـ صنعاء
            </h2>
            <p className="text-xs text-[#475569]">
              {DOCTOR_INFO.contact.addressAr}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#0F172A]">
            <span className="flex items-center gap-2 font-bold bg-sky-50 px-4 py-2 rounded-xl border border-[#E0F2FE]">
              <Phone className="w-4 h-4 text-[#0284C7]" />
              <span>جوال/واتساب: {DOCTOR_INFO.contact.phoneCallDisplay}</span>
            </span>

            <span className="flex items-center gap-2 font-bold bg-sky-50 px-4 py-2 rounded-xl border border-[#E0F2FE]">
              <Building2 className="w-4 h-4 text-[#0284C7]" />
              <span>تلفون ثابت: {DOCTOR_INFO.contact.landlineDisplay}</span>
            </span>
          </div>

          <div className="pt-4 flex justify-center">
            <a
              href={DOCTOR_INFO.contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-2xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-sm flex items-center gap-2 shadow-md transition-all"
            >
              <MapPin className="w-5 h-5 text-white" />
              <span>فتح التوجيه المباشر عبر Google Maps</span>
            </a>
          </div>
        </section>

      </div>
    </div>
  );
};
