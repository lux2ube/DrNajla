import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HomeOverviewCards } from './components/HomeOverviewCards';
import { ZigZagTimeline } from './components/ZigZagTimeline';
import { PublicationsSection } from './components/PublicationsSection';
import { MediaSection } from './components/MediaSection';
import { SeoFaqSearchGuide } from './components/SeoFaqSearchGuide';
import { MedicalArticlesList } from './components/MedicalArticlesList';
import { MedicalArticleDetail } from './components/MedicalArticleDetail';
import { DoctorLandingSanaaPage } from './components/DoctorLandingSanaaPage';
import { ClinicConsultation } from './components/ClinicConsultation';
import { Footer } from './components/Footer';
import { FloatingQuickCTA } from './components/FloatingQuickCTA';
import { MEDICAL_ARTICLES, getArticleBySlug } from './data/medicalArticlesData';
import { PageRoute } from './types';
import { ArrowLeft, Home, ChevronLeft, Stethoscope, MapPin, MessageCircle, Phone } from 'lucide-react';
import { DOCTOR_INFO } from './data/doctorData';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>('home');
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string>('chronic-cough');

  // Handle hash/route changes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash.startsWith('article/')) {
        const slug = hash.replace('article/', '');
        if (getArticleBySlug(slug)) {
          setSelectedArticleSlug(slug);
          setCurrentRoute('article-view');
        }
      } else if (['home', 'articles', 'timeline', 'publications', 'media', 'faq', 'clinic', 'doctor-atfal-sanaa'].includes(hash)) {
        setCurrentRoute(hash as PageRoute);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (route: PageRoute, slug?: string) => {
    if (route === 'article-view' && slug) {
      setSelectedArticleSlug(slug);
      setCurrentRoute('article-view');
      window.location.hash = `article/${slug}`;
    } else {
      setCurrentRoute(route);
      window.location.hash = route;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectedArticle = getArticleBySlug(selectedArticleSlug) || MEDICAL_ARTICLES[0];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-tajawal selection:bg-[#0284C7] selection:text-white flex flex-col justify-between">
      <div>
        <Header
          currentRoute={currentRoute}
          onNavigate={(route) => navigateTo(route)}
        />

        <main className="pt-20">
          
          {/* 1. HOME PAGE */}
          {currentRoute === 'home' && (
            <>
              <Hero onNavigate={(route) => navigateTo(route)} />
              <HomeOverviewCards onNavigate={(route) => navigateTo(route)} />

              {/* Quick Articles Preview Banner on Home */}
              <section className="py-16 bg-slate-50 border-t border-[#E0F2FE]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-[#0284C7] border border-[#E0F2FE] text-xs font-bold mb-2 shadow-sm">
                        <Stethoscope className="w-3.5 h-3.5 text-[#0284C7]" />
                        <span>التثقيف والتوعية الطبية</span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-tajawal">
                        أحدث المقالات الإرشادية للأسر والأمهات
                      </h3>
                    </div>
                    <button
                      onClick={() => navigateTo('articles')}
                      className="px-5 py-2.5 rounded-full bg-white hover:bg-sky-50 text-[#0284C7] border border-[#E0F2FE] text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer shadow-sm hover:scale-105"
                    >
                      <span>عرض صفحة المقالات الكاملة</span>
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    {MEDICAL_ARTICLES.slice(0, 3).map((art) => (
                      <div
                        key={art.slug}
                        onClick={() => navigateTo('article-view', art.slug)}
                        className="bg-white border border-[#E0F2FE] hover:border-sky-300 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4 group"
                      >
                        <div className="space-y-2">
                          <span className="text-[11px] font-bold text-[#0284C7] bg-sky-50 px-2.5 py-0.5 rounded-full border border-[#E0F2FE]">
                            {art.categoryAr}
                          </span>
                          <h4 className="text-base font-bold text-[#0F172A] group-hover:text-[#0284C7] transition-colors font-tajawal line-clamp-2">
                            {art.titleAr}
                          </h4>
                          <p className="text-xs text-[#475569] line-clamp-3 leading-relaxed">
                            {art.summaryAr}
                          </p>
                        </div>
                        <div className="text-xs font-bold text-[#0284C7] flex items-center gap-1 group-hover:translate-x-[-2px] transition-transform">
                          <span>اقرأ المقال الكامل</span>
                          <ArrowLeft className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Quick Booking CTA Banner on Home (Last section of Home Page) */}
              <section className="py-14 bg-white border-y border-[#E0F2FE] relative overflow-hidden shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 text-[#0284C7] text-xs font-bold border border-[#E0F2FE] shadow-sm">
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0D9488] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0D9488]" />
                    </span>
                    <span>العيادة التخصصية لأمراض الصدر والحساسية بـ صنعاء</span>
                  </div>
                  <h3 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] font-tajawal leading-tight">
                    هل ترغب في حجز موعد عيادة أو استشارة للأطفال بـ صنعاء؟
                  </h3>
                  <p className="text-xs sm:text-base text-[#475569] max-w-2xl mx-auto leading-relaxed">
                    مواعيد الدوام: من السبت إلى الخميس (4:00 عصراً - 7:00 مساءً) • التواصل السريع لحجز المواعيد والاستفسارات.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                    <a
                      href={DOCTOR_INFO.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3.5 rounded-2xl sm:rounded-full bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-xs sm:text-sm flex items-center gap-2.5 shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 text-white" />
                      <span>واتساب المباشر للعيادة</span>
                    </a>
                    <a
                      href={`tel:${DOCTOR_INFO.contact.phoneCall}`}
                      className="px-6 py-3.5 rounded-2xl sm:rounded-full bg-sky-50 hover:bg-sky-100 text-[#0284C7] border border-[#E0F2FE] font-bold text-xs sm:text-sm flex items-center gap-2 shadow-sm hover:scale-105 active:scale-95 transition-all cursor-pointer"
                    >
                      <Phone className="w-4 h-4 text-[#0284C7]" />
                      <span>اتصال: {DOCTOR_INFO.contact.phoneCallDisplay}</span>
                    </a>
                    <button
                      onClick={() => navigateTo('clinic')}
                      className="px-6 py-3.5 rounded-2xl sm:rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
                    >
                      <MapPin className="w-4 h-4 text-white" />
                      <span>موقع العيادة والخريطة</span>
                    </button>
                  </div>
                </div>
              </section>
            </>
          )}

          {/* 2. MEDICAL ARTICLES PAGE */}
          {currentRoute === 'articles' && (
            <div className="space-y-4">
              <PageBreadcrumb currentTitle="المقالات الطبية والتثقيف الصحي" onNavigateHome={() => navigateTo('home')} />
              <MedicalArticlesList
                onSelectArticle={(slug) => navigateTo('article-view', slug)}
                onNavigateToLanding={() => navigateTo('doctor-atfal-sanaa')}
              />
            </div>
          )}

          {/* 3. TIMELINE & HONORS PAGE */}
          {currentRoute === 'timeline' && (
            <div className="space-y-4">
              <PageBreadcrumb currentTitle="المسيرة الأكاديمية والجوائز العالمية" onNavigateHome={() => navigateTo('home')} />
              <ZigZagTimeline />
            </div>
          )}

          {/* 4. RESEARCH & PUBLICATIONS PAGE */}
          {currentRoute === 'publications' && (
            <div className="space-y-4">
              <PageBreadcrumb currentTitle="الأبحاث والمنشورات العلمية المحكمة" onNavigateHome={() => navigateTo('home')} />
              <PublicationsSection />
            </div>
          )}

          {/* 5. MEDIA & PRESS PAGE */}
          {currentRoute === 'media' && (
            <div className="space-y-4">
              <PageBreadcrumb currentTitle="الميديا والتغطيات الإعلامية والمحاضرات" onNavigateHome={() => navigateTo('home')} />
              <MediaSection />
            </div>
          )}

          {/* 6. FAQ & BOOKING GUIDE PAGE */}
          {currentRoute === 'faq' && (
            <div className="space-y-4">
              <PageBreadcrumb currentTitle="الأسئلة الشائعة ودليل الحجز" onNavigateHome={() => navigateTo('home')} />
              <SeoFaqSearchGuide />
            </div>
          )}

          {/* 7. CLINIC LOCATION & CONTACT PAGE */}
          {currentRoute === 'clinic' && (
            <div className="space-y-4">
              <PageBreadcrumb currentTitle="عنوان العيادة وتفاصيل حجز المواعيد" onNavigateHome={() => navigateTo('home')} />
              <ClinicConsultation />
            </div>
          )}

          {/* 8. SANAA SPECIALTY LANDING PAGE */}
          {currentRoute === 'doctor-atfal-sanaa' && (
            <DoctorLandingSanaaPage
              onBack={() => navigateTo('home')}
              onSelectArticle={(slug) => navigateTo('article-view', slug)}
            />
          )}

          {/* 9. ARTICLE DETAIL VIEW PAGE */}
          {currentRoute === 'article-view' && (
            <MedicalArticleDetail
              article={selectedArticle}
              onBack={() => navigateTo('articles')}
              onNavigateToOtherArticle={(slug) => navigateTo('article-view', slug)}
              allArticles={MEDICAL_ARTICLES}
            />
          )}

        </main>
      </div>

      <Footer onNavigate={(route) => navigateTo(route)} />
      <FloatingQuickCTA onNavigate={(route) => navigateTo(route)} />
    </div>
  );
}

// Internal Page Breadcrumb Component
interface PageBreadcrumbProps {
  currentTitle: string;
  onNavigateHome: () => void;
}

const PageBreadcrumb: React.FC<PageBreadcrumbProps> = ({ currentTitle, onNavigateHome }) => {
  return (
    <div className="bg-sky-50/80 border-b border-[#E0F2FE] py-3.5 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs sm:text-sm text-[#475569]">
        <button
          onClick={onNavigateHome}
          className="flex items-center gap-1.5 text-[#0284C7] font-bold hover:underline cursor-pointer"
        >
          <Home className="w-4 h-4 text-[#0284C7]" />
          <span>الرئيسية</span>
        </button>
        <ChevronLeft className="w-4 h-4 text-[#0284C7]/60" />
        <span className="text-[#0F172A] font-extrabold">{currentTitle}</span>
      </div>
    </div>
  );
};




