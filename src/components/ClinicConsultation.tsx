import React, { useState } from 'react';
import { Stethoscope, Calendar, MapPin, Clock, ExternalLink, Send, CheckCircle, ShieldCheck, HeartPulse, Phone, MessageCircle, Navigation, Building2 } from 'lucide-react';
import { DOCTOR_INFO, CLINICAL_SPECIALTIES } from '../data/doctorData';

export const ClinicConsultation: React.FC = () => {
  const [formData, setFormData] = useState({
    parentName: '',
    phone: '',
    childAge: '',
    symptoms: '',
    preferredDate: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.parentName || !formData.phone) return;
    setSubmitted(true);
  };

  return (
    <section id="clinic" className="py-12 sm:py-20 lg:py-24 bg-[#F8FAFC] relative border-t border-[#E0F2FE]">
      
      {/* Background Lighting */}
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-sky-100/50 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-xs font-semibold text-[#0284C7]">
            <Stethoscope className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0284C7]" />
            <span>موقع العيادة وطرق التواصل Direct Action</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] font-tajawal leading-tight">
            العيادة والموقع الجغرافي وحجز المواعيد
          </h2>
          <p className="text-xs sm:text-base text-[#475569] leading-relaxed">
            تحت إشراف <strong className="text-[#0284C7]">الأستاذة الدكتورة نجلاء السنبلي</strong> (رئيسة قسم طب الأطفال - كلية الطب والعلوم الصحية بجامعة صنعاء ومستشفى السبعين للأمومة والطفولة)
          </p>
        </div>

        {/* Direct Action Contact Buttons Card */}
        <div className="mb-10 sm:mb-14 p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-[#E0F2FE] shadow-md">
          <div className="text-center max-w-xl mx-auto mb-6 sm:mb-8 space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] font-tajawal">
              التواصل المباشر والسريع مع العيادة
            </h3>
            <p className="text-xs text-[#475569]">
              يمكنكم التواصل فوراً عبر الاتصال التلفوني المباشر أو المراسلة السريعة عبر الواتساب لتنسيق المواعيد والحالات الطبية.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
            
            {/* WhatsApp Direct Action Button */}
            <a
              href={DOCTOR_INFO.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 sm:p-5 bg-teal-50/50 hover:bg-teal-50 border border-teal-200 rounded-xl sm:rounded-2xl flex flex-col justify-between transition-all shadow-sm hover:scale-[1.02] cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#0D9488] flex items-center justify-center text-white group-hover:scale-110 transition-transform shrink-0">
                  <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 fill-white text-[#0D9488]" />
                </div>
                <div className="text-right">
                  <span className="block text-[11px] sm:text-xs text-[#0D9488] font-bold">مراسلة فورية</span>
                  <span className="block text-sm sm:text-base font-extrabold text-[#0F172A] font-tajawal">واتساب العيادة</span>
                </div>
              </div>
              <p className="text-xs text-[#475569] mb-4 text-right leading-relaxed">
                تواصل مباشر وسريع لحجز المواعيد والاستفسارات العاجلة.
              </p>
              <div className="w-full py-2.5 px-4 bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors">
                <MessageCircle className="w-4 h-4 fill-white text-[#0D9488]" />
                <span>فتح الواتساب المباشر</span>
              </div>
            </a>

            {/* Direct Phone Call Button */}
            <a
              href={`tel:${DOCTOR_INFO.contact.phoneCall}`}
              className="group p-4 sm:p-5 bg-red-50/50 hover:bg-red-50 border border-red-200 rounded-xl sm:rounded-2xl flex flex-col justify-between transition-all shadow-sm hover:scale-[1.02] cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#EF4444] flex items-center justify-center text-white group-hover:scale-110 transition-transform shrink-0">
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div className="text-right">
                  <span className="block text-[11px] sm:text-xs text-[#EF4444] font-bold">اتصال تلفوني مباشر</span>
                  <span className="block text-sm sm:text-base font-extrabold text-[#0F172A] font-tajawal dir-ltr text-right break-all">{DOCTOR_INFO.contact.phoneCallDisplay}</span>
                </div>
              </div>
              <p className="text-xs text-[#475569] mb-4 text-right leading-relaxed">
                انقر للاتصال المباشر برقم العيادة والتنسيق مع المنسق الطبي.
              </p>
              <div className="w-full py-2.5 px-4 bg-[#EF4444] hover:bg-[#DC2626] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors">
                <Phone className="w-4 h-4 text-white" />
                <span>إجراء اتصال مباشر</span>
              </div>
            </a>

            {/* Google Maps Location Button */}
            <a
              href={DOCTOR_INFO.contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 sm:p-5 bg-orange-50/50 hover:bg-orange-50 border border-orange-200 rounded-xl sm:rounded-2xl flex flex-col justify-between transition-all shadow-sm hover:scale-[1.02] cursor-pointer sm:col-span-2 lg:col-span-1"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#F97316] flex items-center justify-center text-white group-hover:scale-110 transition-transform shrink-0">
                  <Navigation className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div className="text-right">
                  <span className="block text-[11px] sm:text-xs text-[#F97316] font-bold">خرائط جوجل المباشرة</span>
                  <span className="block text-sm sm:text-base font-extrabold text-[#0F172A] font-tajawal">موقع العيادة المعتمد</span>
                </div>
              </div>
              <p className="text-xs text-[#475569] mb-4 text-right leading-relaxed">
                انقر للوصول المباشر والتوجيه الجغرافي الدقيق للعيادة على Google Maps.
              </p>
              <div className="w-full py-2.5 px-4 bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all">
                <Navigation className="w-4 h-4 text-white" />
                <span>فتح خرائط جوجل مباشرة</span>
              </div>
            </a>

          </div>
        </div>

        {/* Google Map Location Section */}
        <div className="mb-12 sm:mb-16 bg-white border border-[#E0F2FE] rounded-2xl sm:rounded-3xl overflow-hidden shadow-md grid lg:grid-cols-12 gap-0">
          
          {/* Location Info Sidebar */}
          <div className="lg:col-span-5 p-5 sm:p-8 flex flex-col justify-between space-y-5 sm:space-y-6 text-right bg-sky-50/50">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E0F2FE] text-xs font-bold text-[#0284C7] shadow-sm">
                <MapPin className="w-4 h-4 text-[#0284C7]" />
                <span>موقع العيادة الجغرافي</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] font-tajawal">
                {DOCTOR_INFO.clinic.nameAr}
              </h3>

              <div className="space-y-3 text-xs text-[#475569]">
                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#0284C7] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#0F172A] mb-0.5">عنوان وموقع العيادة:</strong>
                    <span>{DOCTOR_INFO.clinic.locationAr}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#0284C7] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#0F172A] mb-0.5">أوقات العمل والمعاينة:</strong>
                    <span className="block text-[#0F172A] font-bold">{DOCTOR_INFO.clinic.workingHoursAr}</span>
                    <span className="block text-[#475569] mt-0.5">متوسط زمن الانتظار: {DOCTOR_INFO.clinic.waitTimeAr}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#0284C7] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#0F172A] mb-0.5">أرقام التواصل والتنسيق:</strong>
                    <span className="block font-mono dir-ltr text-right">جوال / واتساب: {DOCTOR_INFO.contact.phoneCallDisplay}</span>
                    <span className="block font-mono dir-ltr text-right">تلفون ثابت: {DOCTOR_INFO.contact.landlineDisplay}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E0F2FE] space-y-2.5">
              <a
                href={DOCTOR_INFO.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 font-bold text-xs sm:text-sm text-white bg-[#F97316] hover:bg-[#EA580C] rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Navigation className="w-4 h-4 text-white" />
                <span>فتح الاتجاهات عبر تطبيق Google Maps</span>
              </a>
            </div>
          </div>

          {/* Google Maps Interactive Iframe Embed */}
          <div className="lg:col-span-7 min-h-[280px] sm:min-h-[350px] lg:min-h-[450px] relative bg-slate-100">
            <iframe
              title="Google Map Location - Prof. Dr. Najla Al-Sonboli Clinic"
              src={DOCTOR_INFO.contact.googleMapsEmbedUrl}
              className="w-full h-full min-h-[280px] sm:min-h-[350px] lg:min-h-[450px] border-0 hover:opacity-100 transition-all duration-500"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg border border-[#E0F2FE] text-[11px] sm:text-xs font-bold text-[#0F172A] shadow-md flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>خريطة جوجل التفاعلية</span>
            </div>
          </div>

        </div>

        {/* Specialties Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 mb-12 sm:mb-16">
          {CLINICAL_SPECIALTIES.map((spec, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E0F2FE] hover:border-sky-300 rounded-xl sm:rounded-2xl p-4 sm:p-6 transition-all space-y-3 sm:space-y-4 shadow-sm"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-sky-50 border border-[#E0F2FE] flex items-center justify-center text-[#0284C7]">
                <HeartPulse className="w-5 h-5 sm:w-6 sm:h-6 text-[#0284C7]" />
              </div>

              <h4 className="text-base sm:text-lg font-bold text-[#0F172A] font-tajawal leading-snug">
                {spec.titleAr}
              </h4>

              <p className="text-xs text-[#475569] leading-relaxed">
                {spec.descriptionAr}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Direct Request Form */}
        <div className="bg-white border border-[#E0F2FE] rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 shadow-md max-w-3xl mx-auto">
          <div className="text-center mb-6 sm:mb-8 space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] font-tajawal">
              طلب استفسار أو تحديد موعد استشاري
            </h3>
            <p className="text-xs text-[#475569]">
              يمكنكم ملء النموذج المبدئي وسيتواصل معكم فريق المنسق الطبي بالعيادة لتنسيق التفاصيل.
            </p>
          </div>

          {submitted ? (
            <div className="bg-teal-50 border border-teal-200 rounded-2xl p-6 sm:p-8 text-center space-y-4 animate-in fade-in">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#0D9488] rounded-full flex items-center justify-center mx-auto text-white shadow-md">
                <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h4 className="text-lg sm:text-xl font-bold text-[#0F172A] font-tajawal">
                تم استلام طلبكم بنجاح!
              </h4>
              <p className="text-xs text-[#475569] max-w-md mx-auto leading-relaxed">
                شكراً لتواصلكم مع العيادة الاستشارية للأستاذة الدكتورة نجلاء السنبلي. سيتم التواصل معكم عبر الهاتف المدون لتأكيد الموعد وإفادتكم بالتعليمات الطبية.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 sm:mt-4 px-6 py-2 rounded-full bg-[#0284C7] text-xs font-bold text-white"
              >
                إرسال طلب آخر
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4 text-right">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0284C7] mb-1">
                    اسم ولي الأمر أو المريض *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    placeholder="أدخل الاسم الثلاثي"
                    className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#F8FAFC] border border-[#E0F2FE] rounded-xl text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:border-[#0284C7]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0284C7] mb-1">
                    رقم الهاتف للتواصل (واتساب) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="00967XXXXXXXXX"
                    className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#F8FAFC] border border-[#E0F2FE] rounded-xl text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:border-[#0284C7] dir-ltr text-right"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0284C7] mb-1">
                    عمر الطفل (بالسنوات/الأشهر)
                  </label>
                  <input
                    type="text"
                    value={formData.childAge}
                    onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
                    placeholder="مثال: سنتان و6 أشهر"
                    className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#F8FAFC] border border-[#E0F2FE] rounded-xl text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:border-[#0284C7]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0284C7] mb-1">
                    اليوم المفضل للزيارة
                  </label>
                  <input
                    type="text"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    placeholder="مثال: السبت أو الثلاثاء الصباح"
                    className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#F8FAFC] border border-[#E0F2FE] rounded-xl text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:border-[#0284C7]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0284C7] mb-1">
                  توصيف مختصر للحالة الصحية أو الأعراض
                </label>
                <textarea
                  rows={3}
                  value={formData.symptoms}
                  onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
                  placeholder="أدخل ملخص السعال، صعوبة التنفس، الحمى، أو الاستشارة المطلوبة..."
                  className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#F8FAFC] border border-[#E0F2FE] rounded-xl text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:border-[#0284C7]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 sm:py-3.5 font-bold text-xs sm:text-sm text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-white" />
                <span>إرسال طلب التنسيق للعيادة</span>
              </button>
            </form>
          )}

        </div>

      </div>
    </section>
  );
};
