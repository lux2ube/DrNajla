export interface Publication {
  id: string;
  titleAr: string;
  titleEn: string;
  authors: string;
  journal: string;
  year: number;
  category: 'respiratory' | 'tuberculosis' | 'gastrointestinal' | 'general_paediatrics' | 'humanitarian';
  abstractAr: string;
  pubmedId?: string;
  pubmedUrl?: string;
  pmcUrl?: string;
  cdcUrl?: string;
  scholarUrl?: string;
  citationCount?: number;
}

export interface Award {
  id: string;
  titleAr: string;
  titleEn: string;
  organizationAr: string;
  organizationEn: string;
  year: string;
  location: string;
  descriptionAr: string;
  sourceUrl: string;
  iconName: string;
  image?: string;
}

export interface MediaArticle {
  id: string;
  titleAr: string;
  publisherAr: string;
  publisherEn: string;
  type: 'news' | 'lecture' | 'video' | 'academic_feature';
  summaryAr: string;
  url: string;
  embedType?: 'youtube_video' | 'youtube_short' | 'article';
  videoId?: string;
  date?: string;
}

export interface CareerMilestone {
  year: string;
  roleAr: string;
  institutionAr: string;
  descriptionAr: string;
}

export interface ClinicalSpecialty {
  titleAr: string;
  descriptionAr: string;
  iconName: string;
}

export interface MedicalArticle {
  slug: string;
  titleAr: string;
  metaTitleAr: string;
  metaDescriptionAr: string;
  keywords: string[];
  categoryAr: string;
  readTimeMinutes: number;
  publishDate: string;
  summaryAr: string;
  iconName: string;
  sections: {
    headingAr: string;
    contentAr: string;
    bulletPointsAr?: string[];
  }[];
  faq: {
    questionAr: string;
    answerAr: string;
  }[];
}

export type PageRoute = 
  | 'home' 
  | 'articles' 
  | 'timeline' 
  | 'publications' 
  | 'media' 
  | 'faq' 
  | 'clinic' 
  | 'doctor-atfal-sanaa' 
  | 'article-view';

