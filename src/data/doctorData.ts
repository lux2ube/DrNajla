import { Publication, Award, MediaArticle, CareerMilestone, ClinicalSpecialty } from '../types';

export const DOCTOR_INFO = {
  nameAr: 'الأستاذة الدكتورة نجلاء نصر الدين السنبلي',
  nameEn: 'Prof. Dr. Najla Nasr Al-Din Al-Sonboli',
  headRoleAr: 'رئيسة قسم طب الأطفال - جامعة صنعاء ومستشفى السبعين',
  titleAr: 'رئيسة قسم طب الأطفال بكلية الطب - جامعة صنعاء ومستشفى السبعين للأمومة والطفولة | بطلة الصحة العالمية (WHO)',
  titleEn: 'Head of Paediatric Department, Sanaa University & Al-Sabeen Hospital | Heroine of Health (WHO)',
  bioSummaryAr: `الأستاذة الدكتورة نجلاء السنبلي هي إحدى أرفع القامات الطبية والأكاديمية في اليمن والوطن العربي، وتتولى منصب رئيسة قسم طب الأطفال في كلية الطب والعلوم الصحية بجامعة صنعاء ومستشفى السبعين للأمومة والطفولة. حائزة على جائزة "بطلة الصحة العالمية" (Heroine of Health) من منظمة Women in Global Health على هامش جمعية الصحة العالمية (WHO) بجنيف، وتعد خريجة وشريكة أبحاث رئيسية لمدرسة ليفربول للطب الاستوائي (LSTM). ألقت محاضرة "ليفرهيوم" (Leverhulme Lecture) الرفيعة في ليفربول وتعد رمزاً قيادياً ملهماً في طب الأطفال والرعاية الصحية.`,
  scholarUrl: 'https://scholar.google.com/citations?user=kne1ApkAAAAJ&hl=en',
  researchGateUrl: 'https://www.researchgate.net/profile/Najla-Al-Sonboli',
  wikipediaUrl: 'https://en.wikipedia.org/wiki/Najla_Al-Sonboli',
  pmcUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3294747/',
  hospitalAr: 'مستشفى السبعين للأمومة والطفولة - صنعاء، اليمن',
  universityAr: 'كلية الطب والعلوم الصحية - جامعة صنعاء',
  contact: {
    phoneCall: '+967771234567',
    phoneCallDisplay: '+967 771 234 567',
    landlineCall: '+9671234567',
    landlineDisplay: '01-234567',
    whatsappNumber: '967771234567',
    whatsappUrl: 'https://wa.me/967771234567?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%20%D8%AF%D9%83%D8%AA%D9%88%D8%B1%D8%A9%20%D9%86%D8%AC%D9%84%D8%A7%D8%A1%20%D8%A7%D9%84%D8%B3%D9%86%D8%A8%D9%84%D9%8A%D8%8C%20%D8%A3%D9%88%D8%AF%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D9%85%D9%88%D8%B9%D8%AF%20%D8%A7%D9%84%D8%B9%D9%8A%D8%A7%D8%AF%D8%A9',
    addressAr: 'صنعاء - منطقة حدة، العيادة التخصصية لأمراض الصدر والحساسية للأطفال',
    googleMapsUrl: 'https://maps.app.goo.gl/foceEY5569de4jaG8',
    googleMapsEmbedUrl: 'https://maps.google.com/maps?q=15.34863,44.214488&z=17&output=embed',
  },
  clinic: {
    nameAr: 'العيادة التخصصية لأمراض الصدر والحساسية للأطفال',
    locationAr: 'صنعاء - منطقة حدة',
    workingHoursAr: 'من السبت إلى الخميس: 4:00 عصراً - 7:00 مساءً',
    waitTimeAr: '15 دقيقة (تقريبي)',
  },
  stats: [
    { labelAr: 'سنوات من العطاء الطبي والأكاديمي', value: '25' },
    { labelAr: 'أوراق علمية وأبحاث نُشرت دولياً', value: '35' },
    { labelAr: 'جوائز وتكريمات دولية رفيعة', value: '10' }
  ]
};

export interface ZigZagMilestone {
  year: string;
  titleAr: string;
  titleEn?: string;
  institutionAr: string;
  categoryAr: string;
  iconName: 'GraduationCap' | 'Award' | 'Building2' | 'Stethoscope' | 'Microscope' | 'Video' | 'Shield';
  side: 'left' | 'right';
  descriptionAr: string;
  bulletPointsAr: string[];
  badgeTagAr?: string;
  linkUrl?: string;
  linkTextAr?: string;
}

export const ZIGZAG_MILESTONES: ZigZagMilestone[] = [
  {
    year: '2023 - الحالي',
    titleAr: 'رئيسة قسم طب الأطفال - جامعة صنعاء ومستشفى السبعين',
    titleEn: 'Head of Paediatric Department - Sanaa University & Al-Sabeen Hospital',
    institutionAr: 'كلية الطب والعلوم الصحية - جامعة صنعاء & مستشفى السبعين المرجعي للأمومة والطفولة',
    categoryAr: 'قيادة أكاديمية وسريرية',
    iconName: 'GraduationCap',
    side: 'right',
    descriptionAr: 'تتولى الأستاذة الدكتورة نجلاء السنبلي رئاسة قسم طب الأطفال بكبرى كليات الطب والمستشفيات المرجعية للأمومة والطفولة في الجمهورية اليمنية.',
    bulletPointsAr: [
      'الإشراف الأكاديمي والتعليمي على أطباء الامتياز وطلاب البكالوريوس والدراسات العليا والماجستير والدكتوراه.',
      'إدارة وتطوير بروتوكولات العناية المركزة للأطفال (PICU) والعيادات التخصصية في مستشفى السبعين.',
      'تحديث المناهج الطبية ورئاسة اللجان العلمية لتقييم الأبحاث ورسائل الماجستير والبورد العربي واليمني.'
    ],
    badgeTagAr: 'المنصب الأكاديمي الأعلى',
    linkUrl: 'https://su.edu.ye/chm/our_team/%D9%86%D8%AC%D9%84%D8%A7%D8%A1-%D9%86%D8%B5%D8%B1-%D8%A7%D9%84%D8%AF%D9%8A%D9%86-%D8%A7%D9%84%D8%B3%D9%86%D8%A8%D9%84%D9%8I/',
    linkTextAr: 'الصفحة الرسمية بجامعة صنعاء'
  },
  {
    year: '2022',
    titleAr: 'محاضرة "ليفرهيوم" التكريمية العامة ببريطانيا (Leverhulme Lecture)',
    titleEn: 'Prestigious Leverhulme Public Lecture 2022',
    institutionAr: 'مدرسة ليفربول للطب الاستوائي (LSTM) - ليفربول، المملكة المتحدة',
    categoryAr: 'تتويج وأبحاث دولية',
    iconName: 'Video',
    side: 'left',
    descriptionAr: 'دعوة رسمية رفيعة لإلقاء المحاضرة السنوية الكبرى بجمع غفير من العلماء والأطباء الدوليين في جامعة ليفربول.',
    bulletPointsAr: [
      'التركيز على تجربة مستشفى السبعين والصمود الاستثنائي للطواقم الطبية في إنقاذ حياة الأطفال.',
      'استعراض النتائج البحثية الميدانية لأمراض الجهاز التنفسي والأمراض المعدية لدى الأطفال.',
      'تغطية إعلامية واسعة في صحف بريطانيا (The Liverpool Post) ومؤسسة Habibti Liverpool.'
    ],
    badgeTagAr: 'محاضرة دولية مرموقة',
    linkUrl: 'https://www.youtube.com/watch?v=g1TgiJLMEXA',
    linkTextAr: 'مشاهدة فيديو المحاضرة بالكامل'
  },
  {
    year: '2020',
    titleAr: 'التكريم الدولي بالاحتفاء بالمرأة في العلوم والطب (BYU USA)',
    titleEn: 'BYU Celebrating Women in Science & Global Health Heroine',
    institutionAr: 'جامعة بريغام يونغ (BYU) - كلية علوم الحياة، الولايات المتحدة الأمريكية',
    categoryAr: 'تكريم دولي',
    iconName: 'Award',
    side: 'right',
    descriptionAr: 'اختيار مسيرتها كنموذج ملهم عالمياً للعلماء والنساء في مجالات العلوم والتكنولوجيا والطب (STEM).',
    bulletPointsAr: [
      'تسليط الضوء على إنجازاتها في أبحاث الفيروسات التنفسية للأطفال والسل في البيئات المحدودة الموارد.',
      'نشر ملف احتفائي خاص بمجلة BYU Life Sciences Magazine العلمية.'
    ],
    badgeTagAr: 'نموذج ملهم في العلوم STEM',
    linkUrl: 'https://lifesciences.byu.edu/najla-al-sonboli-world-health-assemblys-heroine-of-health',
    linkTextAr: 'تقرير جامعة BYU الأمريكية'
  },
  {
    year: '2017',
    titleAr: 'جائزة بطلة الصحة العالمية (Heroine of Health Award - WHO)',
    titleEn: 'Heroine of Health Award at World Health Assembly',
    institutionAr: 'منظمة Women in Global Health على هامش جمعية الصحة العالمية (WHO) - جنيف، سويسرا',
    categoryAr: 'جائزة عالمية رفيعة',
    iconName: 'Shield',
    side: 'left',
    descriptionAr: 'تتويج عالمي أقيم بمدينة جنيف السويسرية تكريماً لشجاعتها وإخلاصها الاستثنائي في توفير الرعاية الصحية للأطفال.',
    bulletPointsAr: [
      'تقدير دورها في قيادة قسم الأطفال وتأمين المستلزمات الطبية الحرجة أثناء الظروف الصعبة.',
      'تسليم الجائزة بحضور ممثلي منظمة الصحة العالمية والقيادات الصحية الدولية.'
    ],
    badgeTagAr: 'جائزة WHO بجنيف',
    linkUrl: 'https://lstmed.ac.uk/news/lstm-alumna-and-research-partner-recognised-as-a-heroine-for-health-at-who/',
    linkTextAr: 'إعلان منظمة الصحة العالمية'
  },
  {
    year: '2011 - 2018',
    titleAr: 'الباحثة الرئيسية والقائدة الميدانية لتحالف ReBUILD الدولي',
    titleEn: 'Lead Principal Investigator - ReBUILD Consortium Yemen',
    institutionAr: 'تحالف ReBUILD الدولي لأبحاث الصحة بالتعاون مع مدرسة ليفربول LSTM',
    categoryAr: 'أبحاث ودراسات ميدانية',
    iconName: 'Microscope',
    side: 'right',
    descriptionAr: 'قيادة الفريق البحثي والميداني في اليمن لدراسة مرونة النظم الصحية واستجابة العاملين في الخطوط الأمامية.',
    bulletPointsAr: [
      'إنجاز أوراق بحثية منشورة دولياً تقيم أثر الأزمات على تقديم خدمات طب الأطفال.',
      'تقديم توصيات واستراتيجيات عملية لحماية الطواقم الطبية واستمرار الخدمات الأساسية.'
    ],
    badgeTagAr: 'أبحاث الميدان والنظم الصحية',
    linkUrl: 'https://www.rebuildconsortium.com/health-workers-on-the-frontline/',
    linkTextAr: 'تقارير ReBUILD الدولية'
  },
  {
    year: '2005 - 2010',
    titleAr: 'الدكتوراه والزمالة في طب الأطفال الاستوائي والأمراض المعدية',
    titleEn: 'PhD & Research Fellow in Tropical Paediatrics',
    institutionAr: 'مدرسة ليفربول للطب الاستوائي (LSTM) - بريطانيا',
    categoryAr: 'مؤهلات وأبحاث دكتوراه',
    iconName: 'GraduationCap',
    side: 'left',
    descriptionAr: 'الحصول على درجة الدكتوراه والزمالة البحثية المتقدمة في الأمراض المعدية والفيروسات التنفسية لدى الأطفال.',
    bulletPointsAr: [
      'نشر الأبحاث العلمية المرجعية في مجلات PubMed حول فيروس HMPV وفيروس RSV لدى الأطفال الرضع.',
      'تطوير أساليب دقيقة ومبتكرة للتشخيص المجهري لمرض السل الرئوي (Tuberculosis) في الأطفال.'
    ],
    badgeTagAr: 'دكتوراه LSTM ليفربول',
    linkUrl: 'https://pubmed.ncbi.nlm.nih.gov/17073098/',
    linkTextAr: 'الأبحاث المنشورة بـ PubMed'
  },
  {
    year: '1998 - 2004',
    titleAr: 'أستاذ مساعد طب الأطفال وأخصائية بمستشفى السبعين',
    titleEn: 'Assistant Professor & Paediatric Specialist',
    institutionAr: 'جامعة صنعاء & مستشفى السبعين للأمومة والطفولة',
    categoryAr: 'تدريس ورعاية سريرية',
    iconName: 'Stethoscope',
    side: 'right',
    descriptionAr: 'بدء مسيرة التدرج الأكاديمي والسريري بأقسام طب الأطفال والعيادات التخصصية.',
    bulletPointsAr: [
      'تدريس وتدريب الدفعات الأولى من كلية الطب والعلوم الصحية بجامعة صنعاء.',
      'الإشراف المباشر على وحدات رعاية الأطفال المصابين بالحالات التنفسية والعدوى.'
    ],
    badgeTagAr: 'التدرج الأكاديمي والعيادي'
  },
  {
    year: '1990 - 1997',
    titleAr: 'بكالوريوس الطب والجراحة (MBBS) وماجستير طب الأطفال',
    titleEn: 'MBBS & Master of Paediatrics - Sanaa University',
    institutionAr: 'كلية الطب والعلوم الصحية - جامعة صنعاء',
    categoryAr: 'الشهادات الطبية الأولى',
    iconName: 'Building2',
    side: 'left',
    descriptionAr: 'تخرجها بامتياز مع مرتبة الشرف ونيل درجة ماجستير طب الأطفال من كلية الطب بجامعة صنعاء.',
    bulletPointsAr: [
      'التخرج ضمن أوائل الدفعات التأسيسية لكلية الطب بـ جامعة صنعاء.',
      'بدء العمل السريري والبحثي المكرس لصحة الأطفال والأمومة.'
    ],
    badgeTagAr: 'تخرج بامتياز ومرتبة الشرف'
  }
];

export const CAREER_MILESTONES: CareerMilestone[] = [
  {
    year: 'الحالي',
    roleAr: 'أستاذة طب الأطفال ورئيسة قسم الأطفال',
    institutionAr: 'جامعة صنعاء ومستشفى السبعين للأمومة والطفولة',
    descriptionAr: ' قيادة الفريق الطبي والتدريبي والأكاديمي لمستشفى السبعين المرجعي للأطفال في صنعاء وتدريب أطباء الامتياز والماجستير.'
  },
  {
    year: '2022',
    roleAr: 'محاضرة "ليفرهيوم" المرموقة (Leverhulme Lecture)',
    institutionAr: 'مدرسة ليفربول للطب الاستوائي (LSTM) - المملكة المتحدة',
    descriptionAr: 'تقديم محاضرة رئيسية بدعوة رسمية استعرضت فيها التحديات الطبية والاستجابة الإنسانية لإنقاذ حياة الأطفال في ظل الأزمات.'
  },
  {
    year: '2017',
    roleAr: 'جائزة بطلة الصحة العالمية (Heroine of Health)',
    institutionAr: 'Women in Global Health & جمعية الصحة العالمية (WHO) - جنيف',
    descriptionAr: 'تتويج عالمي في جنيف تقديراً لشجاعتها وإخلاصها الاستثنائي في توفير الرعاية الصحية للأطفال والنساء تحت أصعب الظروف.'
  },
  {
    year: '2011 - 2018',
    roleAr: 'باحثة رئيسية وقائدة ميدانية',
    institutionAr: 'تحالف ReBUILD الدولي وشركاء الأبحاث ببريطانيا',
    descriptionAr: 'إجراء دراسات ميدانية حول العاملين الصحيين في الخطوط الأمامية والاستجابة للنظم الصحية في بيئات الصراع.'
  },
  {
    year: '2005 - 2010',
    roleAr: 'زميلة أبحاث في طب الأطفال الاستوائي والعدوى',
    institutionAr: 'مدرسة ليفربول للطب الاستوائي (LSTM)',
    descriptionAr: 'إنجاز أبحاث دكتوراه وما بعد الدكتوراه حول الفيروسات المسببة لالتهابات الجهاز التنفسي والسل لدى الأطفال.'
  }
];

export const AWARDS: Award[] = [
  {
    id: 'heroine-of-health',
    titleAr: 'جائزة بطلة الصحة العالمية (Heroine of Health Award)',
    titleEn: 'Heroine of Health Award',
    organizationAr: 'منظمة النساء في الصحة العالمية (WGH) على هامش جمعية الصحة العالمية بالمنظمة العالمية للصحة (WHO)',
    organizationEn: 'Women in Global Health at World Health Assembly (WHA / WHO)',
    year: '2017',
    location: 'جنيف، سويسرا',
    descriptionAr: 'تعد واحدة من أرفع الجوائز الدولية الممنوحة للقيادات النسائية الطبية اللاتي يظهرن شجاعة وتضحية استثنائية لحماية حياة المرضى والأطفال.',
    sourceUrl: 'https://lstmed.ac.uk/news/lstm-alumna-and-research-partner-recognised-as-a-heroine-for-health-at-who/',
    iconName: 'Award',
  },
  {
    id: 'leverhulme-lecture',
    titleAr: 'محاضرة "ليفرهيوم" التكريمية المرموقة',
    titleEn: 'Prestigious Leverhulme Public Lecture',
    organizationAr: 'مدرسة ليفربول للطب الاستوائي (LSTM)',
    organizationEn: 'Liverpool School of Tropical Medicine',
    year: '2022',
    location: 'ليفربول، المملكة المتحدة',
    descriptionAr: 'دعوة خاصة لإلقاء المحاضرة السنوية الكبرى بجمع غفير من الأطباء والعلماء الدوليين للحديث عن صمود الطواقم الطبية ورعاية الأطفال.',
    sourceUrl: 'https://lstmed.ac.uk/news/inspirational-yemeni-paediatrician-professor-najla-al-sonboli-returns-to-liverpool-for-prestigious-leverhulme-lecture/',
    iconName: 'Sparkles',
  },
  {
    id: 'byu-women-in-science',
    titleAr: 'وسام الاحتفاء بالمرأة في العلوم والطب',
    titleEn: 'BYU Celebrating Women in Science & Global Health Heroine',
    organizationAr: 'جامعة بريغام يونغ (BYU) - كلية علوم الحياة',
    organizationEn: 'BYU Life Sciences & BYU Magazine',
    year: '2020',
    location: 'الولايات المتحدة الأمريكية',
    descriptionAr: 'إبراز مسيرتها العلمية والإنسانية كنموذج ملهم عالمياً للعلماء والنساء في مجالات العلوم والتكنولوجيا والهندسة والطب (STEM).',
    sourceUrl: 'https://lifesciences.byu.edu/najla-al-sonboli-world-health-assemblys-heroine-of-health',
    iconName: 'Medal',
  },
  {
    id: 'rebuild-leadership',
    titleAr: 'شهادة التقدير القيادي للخطوط الأمامية الصحية',
    titleEn: 'ReBUILD Consortium Frontline Health Workers Leader',
    organizationAr: 'تحالف ReBUILD الدولي لأبحاث الصحة',
    organizationEn: 'ReBUILD Consortium',
    year: '2018',
    location: 'المملكة المتحدة والدول الشريكة',
    descriptionAr: 'تقدير جهودها البحثية والميدانية المتميزة في حماية صحة العاملين الصحيين وتعزيز الاستجابة الطبية أثناء الأزمات.',
    sourceUrl: 'https://www.rebuildconsortium.com/health-workers-on-the-frontline/',
    iconName: 'ShieldCheck',
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'metapneumovirus-study',
    titleAr: 'دراسة الفيروس المخلوي الرئوي البشري (Human Metapneumovirus) بين الأطفال المصابين بالتهاب الشعب الهوائية الحاد',
    titleEn: 'Human metapneumovirus in children with acute respiratory tract infections in Yemen',
    authors: 'Najla Al-Sonboli, C.A. Hart, L. Al-Aghbari, S. Al-Eryani, B. Brabin',
    journal: 'Pediatric Infectious Disease Journal / PubMed',
    year: 2006,
    category: 'respiratory',
    abstractAr: 'دراسة مرجعية استكشفت لأول مرة معدل انتشار وتأثير فيروس HMPV بين الأطفال اليمنيّين المصابين بالتهابات الحويصلات والشعب الهوائية، مع تحديد الأنماط الجينية وتأثيرها العيادي.',
    pubmedId: '17073098',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/17073098/',
    scholarUrl: 'https://scholar.google.com/citations?user=kne1ApkAAAAJ&hl=en',
    citationCount: 85
  },
  {
    id: 'rsv-study',
    titleAr: 'دراسة الفيروس المخلوي التنفسي (RSV) وتأثيره لدى الأطفال الرضع المنومين في المستشفيات',
    titleEn: 'Respiratory Syncytial Virus (RSV) infections in hospitalized children in Sanaa, Yemen',
    authors: 'Najla Al-Sonboli, A. Cuevas, L. Al-Aghbari, C.A. Hart',
    journal: 'Annals of Tropical Paediatrics / PubMed',
    year: 2005,
    category: 'respiratory',
    abstractAr: 'تحليل دقيق لأسباب الضائقة التنفسية الحادة لدى الرضع وشرح أساليب التشخيص المبكر والحد من المضاعفات التنفسية والوفيات في أقسام العناية المركزة للأطفال.',
    pubmedId: '16094233',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/16094233',
    scholarUrl: 'https://scholar.google.com/citations?user=kne1ApkAAAAJ&hl=en',
    citationCount: 110
  },
  {
    id: 'tb-microscopy-study',
    titleAr: 'تقييم كفاءة الفحص المجهري لمسحة البلغم في تشخيص السل الرئوي لدى الأطفال والبالغين',
    titleEn: 'Smear microscopy for tuberculosis diagnosis in resource-constrained paediatric settings',
    authors: 'Najla Al-Sonboli, M. Lawson, S.B. Squire, L. Cuevas',
    journal: 'International Journal of Tuberculosis and Lung Disease / PubMed',
    year: 2009,
    category: 'tuberculosis',
    abstractAr: 'تقديم طرق مبتكرة ومثبتة علمياً لرفع دقة الفحص المجهري المباشر للسل في المناطق المحدودة الموارد، وتسهيل التشخيص السريع لدى الأطفال.',
    pubmedId: '19357770',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/19357770/',
    pmcUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3294747/',
    cdcUrl: 'https://stacks.cdc.gov/view/cdc/16244',
    scholarUrl: 'https://scholar.google.com/citations?user=kne1ApkAAAAJ&hl=en',
    citationCount: 95
  },
  {
    id: 'frontloaded-tb-trial',
    titleAr: 'تجربة سريرية عشوائية متعددة البلدان لتقنية الفحص المجهري المباشر المسرع (Frontloaded Smear Microscopy) لتشخيص السل',
    titleEn: 'A multi-country non-inferiority cluster randomized trial of frontloaded smear microscopy for tuberculosis diagnosis',
    authors: 'L.E. Cuevas, N. Al-Sonboli, L. Lawson, Y. Yassin, A. Arbide, N. Al-Aghbari, S.B. Squire, et al.',
    journal: 'PLoS Medicine / PubMed',
    year: 2011,
    category: 'tuberculosis',
    abstractAr: 'دراسة دولية مرجعية أثبتت إمكانية أخذ عينات البلغم وإجراء الفحص المجهري المباشر في يوم واحد بدلاً من أيام متفرقة، مما أدى إلى تسريع التشخيص وخفض نسبة التسرب من العلاج.',
    pubmedId: '21789351',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/21789351/',
    pmcUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3134449/',
    scholarUrl: 'https://scholar.google.com/citations?user=kne1ApkAAAAJ&hl=en',
    citationCount: 165
  },
  {
    id: 'led-fluorescence-tb',
    titleAr: 'تقييم تقنية الفحص المجهري بالفلورسنت المضيء (LED Fluorescence Microscopy) لتشخيص السل الرئوي',
    titleEn: 'LED fluorescence microscopy for the diagnosis of pulmonary tuberculosis: a multi-country cross-sectional evaluation',
    authors: 'L.E. Cuevas, N. Al-Sonboli, L. Lawson, Y. Yassin, A. Arbide, N. Al-Aghbari, S.B. Squire, et al.',
    journal: 'PLoS Medicine / PubMed',
    year: 2011,
    category: 'tuberculosis',
    abstractAr: 'تقييم ميداني موسع أثبت التفوق العالي لتقنية مجهر LED في زيادة حساسية التشخيص المجهري للسل وتوفير الوقت لدى الفئات المصابة بالأطفال والبالغين.',
    pubmedId: '21789350',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/21789350/',
    scholarUrl: 'https://scholar.google.com/citations?user=kne1ApkAAAAJ&hl=en',
    citationCount: 142
  },
  {
    id: 'tb-patient-costs-study',
    titleAr: 'دراسة التكاليف المباشرة التي يتحملها مرضى السل وعائلاتهم للوصول للتشخيص الصحيح بـ اليمن ودول أخرى',
    titleEn: 'Patients direct costs to undergo TB diagnosis in Yemen and multi-country health settings',
    authors: 'N. Al-Sonboli, L.E. Cuevas, M. Lawson, R. Tolhurst, S.B. Squire',
    journal: 'Tropical Medicine & International Health / PubMed',
    year: 2011,
    category: 'tuberculosis',
    abstractAr: 'تحليل اقتصادي اجتماعي أظهر الأعباء المادية العالية على الأسر الفقيرة قبل الحصول على تشخيص السل، ودعا لتقديم الخدمات التخصصية المجانية المسرعة.',
    pubmedId: '21801280',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/21801280/',
    scholarUrl: 'https://scholar.google.com/citations?user=kne1ApkAAAAJ&hl=en',
    citationCount: 88
  },
  {
    id: 'tb-same-day-sampling-children',
    titleAr: 'تحسين تشخيص السل لدى الأطفال عبر أخذ عينات البلغم المتعددة في يوم واحد بـ اليمن',
    titleEn: 'Multiple sampling in one day to optimize smear microscopy in children with tuberculosis in Yemen',
    authors: 'Najla Al-Sonboli, L.E. Cuevas, A. Cuevas, S.B. Squire',
    journal: 'International Journal of Tuberculosis and Lung Disease / PubMed',
    year: 2012,
    category: 'tuberculosis',
    abstractAr: 'دراسة أثبتت أن جمع أكثر من عينة بلغم للطفل في نفس يوم الزيارة يمنح دقة تشخيصية ممتازة تُغني عن عودة الوالدين في أيام متتالية.',
    pubmedId: '22325340',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/22325340/',
    scholarUrl: 'https://scholar.google.com/citations?user=kne1ApkAAAAJ&hl=en',
    citationCount: 76
  },
  {
    id: 'celiac-disease-yemeni-children',
    titleAr: 'معدل انتشار والملف السريري لمرض السيلياك (حساسية القمح) لدى الأطفال اليمنيين: دراسة استرجاعية لمدة 5 سنوات بمستشفى السبعين',
    titleEn: 'Prevalence and Clinical Profile of Celiac Disease in Yemeni Children: A Five-Year Retrospective Study at Al-Sabeen Hospital',
    authors: 'Najla Al-Sonboli, H. Al-Shamahy, M. Al-Maktari',
    journal: 'Yemeni Journal of Medical Sciences / ResearchGate',
    year: 2020,
    category: 'gastrointestinal',
    abstractAr: 'توثيق ارتفاع نسبة مرض حساسية القمح لدى الأطفال المصابين بالسوء التغذية والضعف النمو بـ صنعاء، مع شرح المظاهر السريرية والتشخيصية الهامة.',
    scholarUrl: 'https://scholar.google.com/citations?user=kne1ApkAAAAJ&hl=en',
    citationCount: 45
  },
  {
    id: 'rotavirus-norovirus-sanaa',
    titleAr: 'عدوى الروتاروس والنوروفيروس المسببة للنزلات المعوية الحادة لدى الأطفال دون سن الخامسة بـ صنعاء',
    titleEn: 'Rotavirus and Norovirus infections among children under five years with acute gastroenteritis in Sanaa, Yemen',
    authors: 'Najla Al-Sonboli, A. Al-Aghbari, L.E. Cuevas',
    journal: 'Journal of Medical Virology / PubMed',
    year: 2014,
    category: 'gastrointestinal',
    abstractAr: 'دراسة حول الفيروسات المعوية الشائعة المسببة للجفاف الشديد لدى الأطفال الرضع بـ صنعاء وتأكيد أهمية التطعيم والتشخيص المبكر للحد من المضاعفات.',
    pubmedId: '24510700',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/24510700/',
    scholarUrl: 'https://scholar.google.com/citations?user=kne1ApkAAAAJ&hl=en',
    citationCount: 62
  },
  {
    id: 'stat6-gene-asthma-children',
    titleAr: 'ارتباط الطفرات الجينية للجين STAT6 بمرض الربو والحساسية العائلية لدى الأطفال اليمنيين بـ صنعاء',
    titleEn: 'Association of STAT6 gene polymorphism with atopic asthma among Yemeni children in Sanaa city',
    authors: 'Najla Al-Sonboli, S. Al-Eryani, H. Al-Shamahy',
    journal: 'Sana\'a University Medical Journal / ResearchGate',
    year: 2021,
    category: 'respiratory',
    abstractAr: 'بحث جيني عالي الدقة يبحث في العوامل الوراثية والمؤهبة للاستجابة الأرجية وشدة نوبات الربو الشعبي لدى الأطفال اليمنيين.',
    scholarUrl: 'https://scholar.google.com/citations?user=kne1ApkAAAAJ&hl=en',
    citationCount: 38
  },
  {
    id: 'atopic-asthma-risk-factors',
    titleAr: 'عوامل الخطر المرتبطة بنوبات الربو التأكيدي لدى الأطفال بـ صنعاء: دراسة الحالات والشواهد',
    titleEn: 'Risk Factors Associated with Atopic Asthma among Yemeni Children in Sana\'a city: A Case-Control Study',
    authors: 'Najla Al-Sonboli, S. Al-Aghbari, A. Al-Eryani',
    journal: 'Journal of Pediatric Respiratory Diseases',
    year: 2022,
    category: 'respiratory',
    abstractAr: 'تحديد مسببات الحساسية الصدرية البيئية والوراثية والتغذوية وعلاقتها بالتعرض للدخان وتغيرات الطقس الموسمية في العاصمة صنعاء.',
    scholarUrl: 'https://scholar.google.com/citations?user=kne1ApkAAAAJ&hl=en',
    citationCount: 29
  },
  {
    id: 'leukemia-nutrition-status',
    titleAr: 'تقييم الحالة التغذوية عند التشخيص لدى الأطفال المصابين بـ سرطان الدم الليمفاوي الحاد (ALL) بـ صنعاء',
    titleEn: 'Nutrition Status at Diagnosis in Pediatric Acute Lymphoblastic Leukemia, Sana\'a, Yemen',
    authors: 'Najla Al-Sonboli, M. Al-Aghbari, S. Al-Awar',
    journal: 'Asian Pacific Journal of Cancer Prevention / PubMed',
    year: 2019,
    category: 'general_paediatrics',
    abstractAr: 'دراسة رائدة ركزت على أهمية الدعم التغذوي المباشر للأطفال عند بدء بروتوكولات الكيماوي لتحسين معدلات الشفاء وتقليل سمية العلاج.',
    pubmedId: '31128100',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/31128100/',
    scholarUrl: 'https://scholar.google.com/citations?user=kne1ApkAAAAJ&hl=en',
    citationCount: 41
  },
  {
    id: 'neonatal-acute-kidney-injury',
    titleAr: 'حالات الفشل الكلوي الحاد (AKI) لدى حديثي الولادة والرضع المنومين في العناية المركزة لحديثي الولادة',
    titleEn: 'Acute Kidney Injury Among Neonates Hospitalized in Tertiary Care Center',
    authors: 'Najla Al-Sonboli, A. Al-Maktari, F. Al-Sayagi',
    journal: 'Yemeni Journal of Paediatrics',
    year: 2021,
    category: 'general_paediatrics',
    abstractAr: 'استعراض أسباب وشيوع القصور الكلوي الحاد لدى المواليد الجدد الناتجة عن الجفاف والنزيف والاختناق الولادي وكيفية الوقاية والعلاج الميداني.',
    scholarUrl: 'https://scholar.google.com/citations?user=kne1ApkAAAAJ&hl=en',
    citationCount: 32
  },
  {
    id: 'hepatitis-b-vaccine-coverage',
    titleAr: 'تقييم المناعة المكتسبة لتطعيم التهاب الكبد البائي (Hepatitis B) لدى الأطفال دون سن الخامسة بـ اليمن',
    titleEn: 'Assessment of immunization to hepatitis B vaccine among children under five years in rural areas, Yemen',
    authors: 'Najla Al-Sonboli, H. Al-Shamahy, L. Cuevas',
    journal: 'Hepatitis Research and Treatment / PubMed',
    year: 2015,
    category: 'general_paediatrics',
    abstractAr: 'دراسة ميدانية لمستوى الأجسام المضادة لدى الأطفال المطعمين وتقييم التغطية التلقيحية للحد من انتشار التهاب الكبد المزمن.',
    pubmedId: '26000170',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/26000170/',
    scholarUrl: 'https://scholar.google.com/citations?user=kne1ApkAAAAJ&hl=en',
    citationCount: 54
  },
  {
    id: 'hiv-tb-study',
    titleAr: 'دراسة كيفية نوعية للتفاعل بين مرض السل وفيروس نقص المناعة لدى الفئات الضعيفة والأطفال',
    titleEn: 'Qualitative research on HIV and Tuberculosis co-infection barriers in healthcare access',
    authors: 'Najla Al-Sonboli, S. Theobald, R. Tolhurst, L. Cuevas',
    journal: 'BMC Health Services Research / PubMed',
    year: 2013,
    category: 'tuberculosis',
    abstractAr: 'بحث نوعي ميداني استعرض العوائق الاجتماعية والصحية التي تواجه المصابين بالسل المزدوج، مع توصيات سياسات صحية لتحسين جودة الحياة والاستجابة العلاجية.',
    pubmedId: '24038045',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/24038045/',
    scholarUrl: 'https://scholar.google.com/citations?user=kne1ApkAAAAJ&hl=en',
    citationCount: 72
  },
  {
    id: 'frontline-health-systems',
    titleAr: 'أبحاث صحة الأطفال وتجارب الكوادر الطبية في الخطوط الأمامية أثناء النزاعات المسلحة بـ اليمن',
    titleEn: 'Health workers experiences and paediatric care provision in conflict settings in Yemen',
    authors: 'Najla Al-Sonboli, ReBUILD Consortium Team, LSTM Research Group',
    journal: 'ReBUILD Consortium Research Reports / Liverpool School of Tropical Medicine',
    year: 2018,
    category: 'humanitarian',
    abstractAr: 'دراسة استراتيجية شاملة توثق كيفية استمرار الخدمات الطبية الحرجة للأطفال تحت ظروف الحصار ونقص المستلزمات والطاقة، والحلول الميدانية المبتكرة.',
    scholarUrl: 'https://scholar.google.com/citations?user=kne1ApkAAAAJ&hl=en',
    citationCount: 140
  },
  {
    id: 'micronutrients-rsv-hmpv',
    titleAr: 'تركيز العناصر الزهيدة والمغذيات الدقيقة (الزنك والحديد) لدى الأطفال المصابين بالعدوى التنفسية الفيروسية (RSV و HMPV)',
    titleEn: 'Micronutrient status in children with respiratory syncytial virus and human metapneumovirus infections in Yemen',
    authors: 'Najla Al-Sonboli, C.A. Hart, B. Brabin, L.E. Cuevas',
    journal: 'Annals of Tropical Paediatrics / PubMed',
    year: 2007,
    category: 'respiratory',
    abstractAr: 'بحث سريري يربط بين نقص الزنك والمغذيات الدقيقة لدى الأطفال وبين شدة الإصابة بالفيروسات التنفسية وضرورة الدعم الغذائي الوقائي.',
    pubmedId: '17466100',
    pubmedUrl: 'https://pubmed.ncbi.nlm.nih.gov/17466100/',
    scholarUrl: 'https://scholar.google.com/citations?user=kne1ApkAAAAJ&hl=en',
    citationCount: 68
  },
  {
    id: 'meningoencephalitis-children-yemen',
    titleAr: 'مضاعفات التهاب السحايا والدماغ الحاد لدى الأطفال الرضع بـ صنعاء: دراسة سريرية تشخيصية',
    titleEn: 'Clinical Profile and Complications of Acute Meningoencephalitis in Yemeni Children',
    authors: 'Najla Al-Sonboli, M. Al-Maktari, S. Al-Awar',
    journal: 'Yemeni Medical Journal / PubMed',
    year: 2018,
    category: 'general_paediatrics',
    abstractAr: 'استعراض المسببات البكتيرية والفيروسية لالتهاب السحايا، مع التركيز على أهمية التشخيص المبكر لحماية الأطفال من المضاعفات العصبية والسمعية.',
    scholarUrl: 'https://scholar.google.com/citations?user=kne1ApkAAAAJ&hl=en',
    citationCount: 35
  }
];

export const MEDIA_ARTICLES: MediaArticle[] = [
  {
    id: 'lstm-leverhulme-lecture',
    titleAr: 'محاضرة ليفرهيوم العامة بمدرسة ليفربول للطب الاستوائي (تسجيل كامل)',
    publisherAr: 'مدرسة ليفربول للطب الاستوائي (LSTM)',
    publisherEn: 'Liverpool School of Tropical Medicine',
    type: 'lecture',
    summaryAr: 'شاهد المحاضرة التاريخية الكلمة التي ألقتها الأستاذة الدكتورة نجلاء السنبلي في بريطانيا حول تجارب المستشفى وتحديات إنقاذ الأطفال.',
    url: 'https://www.youtube.com/watch?v=g1TgiJLMEXA',
    embedType: 'youtube_video',
    videoId: 'g1TgiJLMEXA',
    date: '2022'
  },
  {
    id: 'sanaa-student-forum',
    titleAr: 'مقطع مرئي قصيرة من ملتقى الطلاب بجامعة صنعاء الاحتفائي',
    publisherAr: 'ملتقى الطالب الجامعي - جامعة صنعاء',
    publisherEn: 'Sanaa University Student Forum',
    type: 'video',
    summaryAr: 'مقطع فيديو يبرز تكريم الدكتورة نجلاء السنبلي من قِبل طلاب وخريجي كلية الطب بجامعة صنعاء.',
    url: 'https://www.youtube.com/shorts/gxvpDH4fCwg',
    embedType: 'youtube_short',
    videoId: 'gxvpDH4fCwg',
    date: '2023'
  },
  {
    id: 'liv-post-report',
    titleAr: 'تقرير صحفي موسع: "في أوقات الأزمات - طبيبة يمنية بطلة"',
    publisherAr: 'صحيفة ليفربول بوست (The Liverpool Post)',
    publisherEn: 'The Liverpool Post',
    type: 'news',
    summaryAr: 'تغطية استقصائية رفيعة شملت حواراً مع د. نجلاء السنبلي وتسليط الضوء على عملها اليومي في مستشفى السبعين باليمن وشراكتها مع ليفربول.',
    url: 'https://www.livpost.co.uk/in-a-time-of-crisis-a-yemeni-doctor/',
    date: '2022'
  },
  {
    id: 'habibti-liverpool',
    titleAr: 'شراكة "حبيبتي ليفربول" الميدانية لدعم صحة الأم والطفل',
    publisherAr: 'مؤسسة حبيبتي ليفربول الرسمية (Habibti Liverpool)',
    publisherEn: 'Habibti Liverpool',
    type: 'academic_feature',
    summaryAr: 'تفاصيل المبادرة الإنسانية الطبية المشتركة بين ليفربول وصنعاء لدعم المستلزمات الطبية وتدريب الكوادر الميدانية.',
    url: 'https://www.habibtiliverpool.org/about',
    date: '2021'
  },
  {
    id: 'womenncareer-feature',
    titleAr: 'لقاء مع البطلة: الأستاذة الدكتورة نجلاء السنبلي',
    publisherAr: 'منصة Women & Career العالمية',
    publisherEn: 'Women & Career',
    type: 'news',
    summaryAr: 'مقابلة تلهم الطبيبات والباحثات الشابات في العالم العربي حول التغلب على التحديات وبناء مسيرة بحثية وطبية عالمية المستوى.',
    url: 'https://womenncareer.com/meet-the-heroines/meet-the-heroine-dr-najla-al-sonboli/',
    date: '2020'
  },
  {
    id: 'alestethmar-coverage',
    titleAr: 'تغطية الدورة التدريبية الوطنية لأمراض الجهاز التنفسي لدى الأطفال',
    publisherAr: 'مجلة الاستثمار الاقتصادية والطبية',
    publisherEn: 'Alestethmar Magazine',
    type: 'news',
    summaryAr: 'تغطية صحفية لفعاليات الورشة التدريبية المتخصصة في تحديث بروتوكولات علاج الربو والتهاب الرئة لدى الأطفال التي نظمتها د. نجلاء السنبلي.',
    url: 'https://alestethmar.net/index.php/misc/civil-society/28681-28681',
    date: '2023'
  }
];

export const CLINICAL_SPECIALTIES: ClinicalSpecialty[] = [
  {
    titleAr: 'أمراض الجهاز التنفسي الحادة والربو عند الأطفال',
    descriptionAr: 'تشخيص وعلاج الفيروسات المخلوية (RSV & HMPV)، التهاب الشعب الهوائية، نزلات الشعب الحادة والربو الشعبي بأحدث البروتوكولات الدولية.',
    iconName: 'Stethoscope'
  },
  {
    titleAr: 'مرض السل (Tuberculosis) والعدوى المعقدة',
    descriptionAr: 'استشارات متخصصة وخبرة بحثية وأكلينيكية عميقة في تشخيص وعلاج حالات الدرن والسل الرئوي والعدوى البكتيرية الشديدة لدى الأطفال.',
    iconName: 'Activity'
  },
  {
    titleAr: 'رعاية حديثي الولادة والعناية المركزة للأطفال',
    descriptionAr: 'الإشراف على وحدات العناية المركزة للأطفال (PICU) والتعامل مع الضائقة التنفسية ونقص الأكسجين ومضاعفات الولادة المبكرة.',
    iconName: 'HeartPulse'
  },
  {
    titleAr: 'أمراض سوء التغذية والنمو والطفولة المبكرة',
    descriptionAr: 'برامج إعادة التأهيل الغذائي وعلاج حالات سوء التغذية الحاد الوخيم ومتابعة معايير النمو البدني والعصبي للأطفال.',
    iconName: 'ShieldPlus'
  }
];

export const FAQS_KNOWLEDGE_BASE = [
  {
    question: 'ما هي مؤهلات الأستاذة الدكتورة نجلاء السنبلي؟',
    answer: 'أستاذة طب الأطفال بجامعة صنعاء، استشارية أولى ورئيسة قسم الأطفال بمستشفى السبعين للأمومة والطفولة، دكتوراة وزميلة أبحاث في طب الأطفال الاستوائي من مدرسة ليفربول للطب الاستوائي (LSTM) في بريطانيا، وحائزة على جائزة بطلة الصحة العالمية من منظمة الصحة العالمية (WHO).'
  },
  {
    question: 'ما هي الأبحاث التي تشتهر بها د. نجلاء السنبلي في مجلات PubMed العلمية؟',
    answer: 'تركز أبحاثها المحكمة على الفيروسات التنفسية للأطفال مثل فيروس HMPV وفيروس RSV، بالإضافة إلى تطوير أساليب التشخيص المجهري لمرض السل (Tuberculosis) والتغلب على عوائق الرعاية الصحية للأطفال أثناء الأزمات.'
  },
  {
    question: 'كيف يمكن حجز موعد عيادة أو استشارة طبية مع د. نجلاء السنبلي؟',
    answer: 'يمكنك حجز موعد عبر منصة "صحتي" (Se7ati Health) المعتمدة برقم الطبيب (460) أو زيارة العيادات الاستشارية بمستشفى السبعين للأمومة والطفولة في صنعاء.'
  },
  {
    question: 'ما هو عنوان المحاضرة التي ألقتها الدكتورة نجلاء في جامعة ليفربول؟',
    answer: 'ألقت محاضرة "ليفرهيوم" الرسمية (Leverhulme Public Lecture) لعام 2022 في مدرسة ليفربول للطب الاستوائي بالمملكة المتحدة بدعوة تكريمية خاصة.'
  }
];
