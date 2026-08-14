import React, { useState } from 'react';
import { BookOpen, ExternalLink, Search, Filter, Database, Share2, Sparkles } from 'lucide-react';
import { PUBLICATIONS, DOCTOR_INFO } from '../data/doctorData';
import { Publication } from '../types';
import { GoogleScholarLogo, ResearchGateLogo, WikipediaLogo, PmcLogo } from './PlatformLogos';

export const PublicationsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'جميع الأبحاث والمنشورات' },
    { id: 'respiratory', label: 'أمراض وجهاز التنفس (RSV & HMPV & الربو)' },
    { id: 'tuberculosis', label: 'تشخيص السل والدرن (Tuberculosis)' },
    { id: 'gastrointestinal', label: 'الجهاز الهضمي والسيلياك والنزلات المعوية' },
    { id: 'general_paediatrics', label: 'طب الأطفال العام وحديثو الولادة والتغذية' },
    { id: 'humanitarian', label: 'النظم الصحية والرعاية في الأزمات' },
  ];

  const filteredPublications = PUBLICATIONS.filter((pub) => {
    const matchesCategory = selectedCategory === 'all' || pub.category === selectedCategory;
    const matchesSearch =
      pub.titleAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.abstractAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.journal.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="publications" className="py-24 bg-[#F8FAFC] relative border-t border-[#E0F2FE]">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-[#E0F2FE] text-xs font-semibold text-[#0284C7] shadow-sm">
            <BookOpen className="w-4 h-4 text-[#0284C7]" />
            <span>المكتبة البحثية وقواعد البيانات</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] font-tajawal">
            الأبحاث والدراسات العلمية المحكمة
          </h2>
          <p className="text-base text-[#475569] leading-relaxed">
            استعرض الأوراق البحثية المنشورة في المجلات الطبية العالمية (PubMed, PMC, CDC Stacks, ResearchGate).
          </p>
        </div>

        {/* Global Scholar Profiles Banner */}
        <div className="mb-10 p-5 rounded-2xl bg-white border border-[#E0F2FE] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-sky-50 rounded-xl border border-[#E0F2FE] text-[#0284C7] shrink-0">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold text-[#0F172A] font-tajawal">
                منصات الأبحاث والتوثيق الأكاديمي العالمي
              </h4>
              <p className="text-xs text-[#0284C7]">
                الملفات البحثية الرسمية ومتابعة معايير الاقتباس والمنشورات المحكمة
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
            <a
              href={DOCTOR_INFO.scholarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-[#E0F2FE] text-xs font-bold text-[#0284C7] transition-all hover:scale-105 shadow-sm"
            >
              <GoogleScholarLogo className="w-4 h-4" />
              <span>Google Scholar</span>
              <ExternalLink className="w-3 h-3 text-[#0284C7]" />
            </a>

            <a
              href={DOCTOR_INFO.researchGateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-[#E0F2FE] text-xs font-bold text-[#0284C7] transition-all hover:scale-105 shadow-sm"
            >
              <ResearchGateLogo className="w-4 h-4" />
              <span>ResearchGate</span>
              <ExternalLink className="w-3 h-3 text-[#0284C7]" />
            </a>

            <a
              href={DOCTOR_INFO.wikipediaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-[#E0F2FE] text-xs font-bold text-[#0284C7] transition-all hover:scale-105 shadow-sm"
            >
              <WikipediaLogo className="w-4 h-4" />
              <span>Wikipedia</span>
              <ExternalLink className="w-3 h-3 text-[#0284C7]" />
            </a>

            <a
              href={DOCTOR_INFO.pmcUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-[#E0F2FE] text-xs font-bold text-[#0284C7] transition-all hover:scale-105 shadow-sm"
            >
              <PmcLogo className="w-4 h-4" />
              <span>PubMed Central</span>
              <ExternalLink className="w-3 h-3 text-[#0284C7]" />
            </a>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="mb-8 space-y-4">
          <div className="grid md:grid-cols-12 gap-4 items-center">
            
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className="w-5 h-5 text-[#0284C7] absolute right-3.5 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث في أبحاث الدكتورة نجلاء (السل، RSV، صنعاء، ليفربول...)"
                className="w-full pr-11 pl-4 py-3 bg-white border border-[#E0F2FE] rounded-full text-xs sm:text-sm text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#0284C7] shadow-sm transition-all"
              />
            </div>

            {/* Category Buttons */}
            <div className="md:col-span-7 flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[#0284C7] text-white shadow-sm'
                      : 'bg-white text-[#475569] hover:text-[#0284C7] border border-[#E0F2FE]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Publications Cards Grid */}
        <div className="space-y-6">
          {filteredPublications.map((pub) => (
            <div
              key={pub.id}
              className="bg-white border border-[#E0F2FE] hover:border-sky-300 rounded-2xl p-6 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                
                <div className="space-y-3 flex-1 text-right">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-[#0284C7] text-xs font-bold border border-[#E0F2FE]">
                      سنة {pub.year}
                    </span>
                    <span className="text-xs text-[#0D9488] font-medium bg-teal-50 px-3 py-0.5 rounded-full border border-teal-100">
                      {pub.journal}
                    </span>
                    {pub.pubmedId && (
                      <span className="text-[11px] text-[#475569] bg-slate-100 px-2.5 py-0.5 rounded border border-slate-200">
                        PMID: {pub.pubmedId}
                      </span>
                    )}
                  </div>

                  {/* Arabic & English Titles */}
                  <h3 className="text-xl font-bold text-[#0F172A] font-tajawal leading-snug">
                    {pub.titleAr}
                  </h3>
                  <p className="text-xs text-[#0284C7] font-mono leading-relaxed dir-ltr text-right">
                    "{pub.titleEn}"
                  </p>

                  <p className="text-xs text-[#64748B] font-sans dir-ltr text-right">
                    Authors: {pub.authors}
                  </p>

                  <p className="text-sm text-[#475569] leading-relaxed pt-1">
                    {pub.abstractAr}
                  </p>
                </div>

                {/* Direct Repository Links & Citation Button */}
                <div className="flex md:flex-col flex-wrap gap-2 shrink-0 pt-2 md:pt-0">
                  {pub.pubmedUrl && (
                    <a
                      href={pub.pubmedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-[#E0F2FE] text-xs font-bold text-[#0284C7] transition-all shadow-sm"
                    >
                      <span>PubMed</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {pub.pmcUrl && (
                    <a
                      href={pub.pmcUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-[#E0F2FE] text-xs font-bold text-[#0284C7] transition-all shadow-sm"
                    >
                      <span>PMC Repository</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {pub.cdcUrl && (
                    <a
                      href={pub.cdcUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-[#E0F2FE] text-xs font-bold text-[#0284C7] transition-all shadow-sm"
                    >
                      <span>CDC Stacks</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

              </div>
            </div>
          ))}

          {filteredPublications.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl border border-[#E0F2FE]">
              <p className="text-sm text-[#475569]">لم يتم العثور على أبحاث تطابق البحث الحقيقي. جرب البحث عن كلمات مثل "السل" أو "RSV".</p>
            </div>
          )}
        </div>

      </div>

    </section>
  );
};
