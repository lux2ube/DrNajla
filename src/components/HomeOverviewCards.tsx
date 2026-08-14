import React from 'react';
import { 
  Stethoscope, 
  Award, 
  BookOpen, 
  Video, 
  HelpCircle, 
  MapPin, 
  ArrowLeft, 
  Sparkles, 
  Building2, 
  CheckCircle2 
} from 'lucide-react';
import { PageRoute } from '../types';

interface HomeOverviewCardsProps {
  onNavigate: (route: PageRoute) => void;
}

interface PageCardItem {
  route: PageRoute;
  titleAr: string;
  badgeAr: string;
  descriptionAr: string;
  icon: React.ReactNode;
  accentColor: string;
  features: string[];
}

export const HomeOverviewCards: React.FC<HomeOverviewCardsProps> = ({ onNavigate }) => {
  const pages: PageCardItem[] = [
    {
      route: 'doctor-atfal-sanaa',
      titleAr: 'العيادة التخصصية لأمراض الصدر والحساسية للأطفال',
      badgeAr: 'العيادة التخصصية المعتمدة',
      descriptionAr: 'العيادة التخصصية المعتمدة لعلاج الربو والحساسية والسعال المزمن تحت إشراف أ.د. نجلاء السنبلي بـ صنعاء (منطقة حدة).',
      icon: <Building2 className="w-6 h-6 text-[#0284C7]" />,
      accentColor: 'border-[#E0F2FE] hover:border-[#0284C7]',
      features: ['أمراض الصدرية والربو', 'الدوام: 4:00 - 7:00 مساءً', 'الموقع: حدة - صنعاء']
    },
    {
      route: 'articles',
      titleAr: 'المقالات الطبية والتوعية بالأمراض',
      badgeAr: 'دليل الوالدين الطبي',
      descriptionAr: 'مقالات طبية استرشادية مبسطة حول السعال المزمن، الربو، حساسية الصدر، والتغذية وتطعيمات الأطفال.',
      icon: <Stethoscope className="w-6 h-6 text-[#0D9488]" />,
      accentColor: 'border-[#E0F2FE] hover:border-[#0D9488]',
      features: ['السعال والربو عند الأطفال', 'التطعيمات الدورية', 'علامات الخطر التنفسية']
    },
    {
      route: 'timeline',
      titleAr: 'المسيرة الأكاديمية والجوائز العالمية',
      badgeAr: 'Heroine of Health',
      descriptionAr: 'استعراض محطات التدرج الوظيفي، رئاسة قسم الأطفال بجامعة صنعاء، وجائزة بطلة الصحة بـ جنيف.',
      icon: <Award className="w-6 h-6 text-[#0284C7]" />,
      accentColor: 'border-[#E0F2FE] hover:border-[#0284C7]',
      features: ['زمالة ليفربول LSTM', 'رئاسة قسم الأطفال', 'تكريم منظمة الصحة العالمية']
    },
    {
      route: 'publications',
      titleAr: 'الأبحاث والمنشورات المحكمة',
      badgeAr: 'PubMed & Elsevier',
      descriptionAr: 'أكثر من 35 دراسة محكمة منشورة في مجلات عالمية متخصصة في السل والتنفس والأمراض الاستوائية.',
      icon: <BookOpen className="w-6 h-6 text-[#0D9488]" />,
      accentColor: 'border-[#E0F2FE] hover:border-[#0D9488]',
      features: ['أبحاث السل الرئوي للأطفال', 'عدوى الجهاز التنفسي', 'قواعد بيانات PubMed']
    },
    {
      route: 'media',
      titleAr: 'الميديا والتغطيات الإعلامية',
      badgeAr: 'محاضرة ليفربول ولقاءات',
      descriptionAr: 'تغطيات صحفية ومقاطع فيديو ومحاضرة Leverhulme الشرفية بجامعة ليفربول ومؤسسات الإعلام الدولي.',
      icon: <Video className="w-6 h-6 text-[#0284C7]" />,
      accentColor: 'border-[#E0F2FE] hover:border-[#0284C7]',
      features: ['محاضرة Leverhulme التكريمية', 'تقارير BBC & Guardian', 'لقاءات توعوية مرئية']
    },
    {
      route: 'clinic',
      titleAr: 'موقع العيادة وحجز المواعيد',
      badgeAr: 'Google Maps & WhatsApp',
      descriptionAr: 'خريطة الوصول المباشر للعيادة، ساعات الدوام، ورقم الاتصال المباشر والواتساب للاستشارات والتنسيق.',
      icon: <MapPin className="w-6 h-6 text-[#F97316]" />,
      accentColor: 'border-[#E0F2FE] hover:border-[#F97316]',
      features: ['موقع العيادة التفاعلي', 'تواصل واتساب مباشر', 'أوقات الدوام الرسمية']
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#F8FAFC] relative border-t border-[#E0F2FE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-xs font-bold text-[#0284C7] shadow-sm">
            <Sparkles className="w-4 h-4 text-[#0284C7]" />
            <span>تصفح أجزاء الموقع والخدمات | Website Navigation Directory</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] font-tajawal leading-tight">
            دليل صفحات الموقع والتخصصات الطبية
          </h2>

          <p className="text-xs sm:text-base text-[#475569] leading-relaxed">
            موقع الأستاذة الدكتورة نجلاء السنبلي مقسم في صفحات مستقلة ومتكاملة ليسهل عليك الوصول المباشر للمعلومات والخدمة المطلوبة:
          </p>
        </div>

        {/* Page Grid Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {pages.map((item) => (
            <div
              key={item.route}
              onClick={() => onNavigate(item.route)}
              className={`bg-white border ${item.accentColor} rounded-3xl p-6 sm:p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group cursor-pointer relative overflow-hidden`}
            >
              {/* Top Card Bar */}
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-[#E0F2FE] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-sky-50 text-[#0284C7] border border-[#E0F2FE]">
                    {item.badgeAr}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] font-tajawal group-hover:text-[#0284C7] transition-colors leading-snug">
                  {item.titleAr}
                </h3>

                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {item.descriptionAr}
                </p>

                {/* Features Bullet List */}
                <div className="pt-2 space-y-1.5 border-t border-[#E0F2FE]">
                  {item.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 text-xs text-[#475569]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Link Footer */}
              <div className="pt-6 mt-6 border-t border-[#E0F2FE] flex items-center justify-between text-xs font-bold text-[#0284C7] group-hover:text-[#0369A1] transition-colors">
                <span>تصفح الصفحة الكاملة</span>
                <div className="w-8 h-8 rounded-full bg-sky-50 group-hover:bg-[#0284C7] group-hover:text-white text-[#0284C7] flex items-center justify-center transition-all">
                  <ArrowLeft className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
