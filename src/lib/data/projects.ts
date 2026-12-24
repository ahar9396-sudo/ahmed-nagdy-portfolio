import type { Project, ProjectCategory } from '@/lib/i18n/types';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'all',
  'commercial',
  'medical',
  'events',
  'motion',
  'food',
];

/**
 * All project data below is grounded strictly in supplied media assets from
 * D:\AHMED NAGDY ASSETS and Ahmed_Nagdy_Showreel_2026.mp4.
 * Zero invented statistics, fake campaign results, or unverified claims.
 */
export const PROJECTS: Project[] = [
  {
    slug: 'al-fursan-al-arab',
    index: '01',
    title: {
      en: 'Al Fursan Al Arab',
      ar: 'الفرسان العرب',
    },
    client: {
      en: 'Al Fursan Al Arab',
      ar: 'الفرسان العرب',
    },
    industry: {
      en: 'Automotive & Operational Leasing',
      ar: 'السيارات والتأجير التشغيلي',
    },
    category: 'commercial',
    categoryLabel: {
      en: 'Commercial & Automotive',
      ar: 'تجاري وسيارات',
    },
    aspect: '9:16',
    featured: true,
    year: '2026',
    totalAssetsCount: 4,
    summary: {
      en: 'Vertical commercial reels showcasing automotive showroom vehicles and operational leasing offers with crisp Arabic typography.',
      ar: 'ريلز إعلانية طولية تستعرض السيارات وعروض التأجير التشغيلي من الفرسان العرب بأسلوب بصري واضح وإيقاع سريع.',
    },
    overview: {
      en: 'A set of 4 vertical 9:16 commercial reels produced for Al Fursan Al Arab, highlighting vehicle selection, operational leasing services, and mobile-first storytelling tailored for social media audiences.',
      ar: 'مجموعة من 4 ريلز إعلانية طولية بمقاس 9:16 لصالح الفرسان العرب، تسلط الضوء على خيارات السيارات وخدمات التأجير التشغيلي بأسلوب مناسب لمنصات التواصل الاجتماعي.',
    },
    role: {
      en: 'Video Editing, Caption Typography, Pacing & Sound Sync',
      ar: 'مونتاج الفيديو، تايبوجرافي النصوص، ضبط الإيقاع ومزامنة الصوت',
    },
    creativeDirection: {
      en: 'Clean automotive framing paired with bold, legible Arabic subtitle highlights that guide viewers through leasing steps without cluttering showroom footage.',
      ar: 'كادرات واضحة للسيارات مع نصوص عربية بارزة وسهلة القراءة ترشد المشاهد عبر خطوات التأجير دون ازدحام بصري.',
    },
    productionProcess: [
      { en: 'Footage selection across showroom, driving, and presenter shots.', ar: 'اختيار أفضل اللقطات من صالة العرض ومشاهد القيادة والمقدّم.' },
      { en: 'Fast hook editing built for vertical mobile feeds.', ar: 'بناء بداية سريعة وجاذبة مناسبة لمشاهدة الهاتف.' },
      { en: 'Styled Arabic captions and audio pacing.', ar: 'تنسيق النصوص العربية ومزامنة الإيقاع الصوتي.' },
    ],
    deliverables: [
      { en: '4 Vertical Commercial Reels (1080×1920, 30fps)', ar: '4 ريلز إعلانية طولية (1080×1920، 30 إطار/ثانية)' },
      { en: 'Versioned revisions prepared for campaign rollout', ar: 'نسخ محدثة جاهزة لإطلاق الحملة' },
    ],
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects', 'DaVinci Resolve'],
    heroVideoSlug: 'alfursan-04',
    posterPosition: 'object-center',
    accentTint: '#2563EB',
    videos: [
      {
        id: 'af-1',
        slug: 'alfursan-01',
        title: { en: 'Operational Leasing Reel — V2', ar: 'ريل التأجير التشغيلي — نسخة جديدة' },
        aspect: '9:16',
        duration: '00:23',
        tag: { en: 'Commercial', ar: 'إعلان' },
      },
      {
        id: 'af-2',
        slug: 'alfursan-02',
        title: { en: 'Rental Duration Guide Reel', ar: 'ريل التأكد من مدة الإيجار' },
        aspect: '9:16',
        duration: '00:23',
        tag: { en: 'Explainer Reel', ar: 'ريل توضيحي' },
      },
      {
        id: 'af-3',
        slug: 'alfursan-03',
        title: { en: 'Showroom Showcase Reel', ar: 'ريل استعراض سيارات الفرسان' },
        aspect: '9:16',
        duration: '00:15',
        tag: { en: 'Promo', ar: 'برومو' },
      },
      {
        id: 'af-4',
        slug: 'alfursan-04',
        title: { en: 'Driving Lifestyle Reel — Cut 3', ar: 'ريل تجربة القيادة — نسخة 3' },
        aspect: '9:16',
        duration: '00:23',
        tag: { en: 'Lifestyle', ar: 'لايف ستايل' },
      },
    ],
  },
  {
    slug: 'mashhour-eye-center',
    index: '02',
    title: {
      en: 'Mashhour Eye Center',
      ar: 'مركز مشهور خبراء العيون',
    },
    client: {
      en: 'Mashhour Eye Experts Center (MEO)',
      ar: 'مركز مشهور خبراء العيون بالرياض',
    },
    industry: {
      en: 'Medical & Ophthalmology',
      ar: 'الطب وطب العيون',
    },
    category: 'medical',
    categoryLabel: {
      en: 'Medical & Healthcare',
      ar: 'طبي وصحي',
    },
    aspect: '9:16',
    featured: true,
    year: '2026',
    totalAssetsCount: 14,
    summary: {
      en: 'Comprehensive social media campaign featuring motion graphics offers, vision correction ads, Founding Day specials, and doctor-led medical reels.',
      ar: 'حملة متكاملة للسوشيال ميديا تجمع بين تصاميم الموشن جرافيك، إعلانات تصحيح النظر، عروض يوم التأسيس، والمحتوى الطبي التوعوي.',
    },
    overview: {
      en: 'A broad healthcare content library consisting of 14 delivered vertical videos for Mashhour Eye Experts Center in Riyadh — spanning promotional motion graphics cards, seasonal offers (including Saudi Founding Day), clinical overview footage, and educational ophthalmologist reels.',
      ar: 'مكتبة محتوى طبي وإعلاني تضم 14 فيديو طولياً لمركز مشهور خبراء العيون بالرياض، تشمل تصاميم موشن جرافيك للعروض، إعلانات موسمية (منها يوم التأسيس)، جولة عامة في المركز، ومقاطع طبية توعوية مع الأطباء.',
    },
    role: {
      en: 'Motion Graphics Design, Commercial Video Editing, Subtitling & Visual Consistency',
      ar: 'تصميم موشن جرافيك، مونتاج إعلاني، نصوص توضيحية وتوحيد الهوية البصرية',
    },
    creativeDirection: {
      en: 'Trustworthy medical clarity anchored by MEO brand colors, clean typography hierarchies, legible price/offer motion layouts, and calm informative pacing.',
      ar: 'وضوح طبي موثوق مستند إلى ألوان وهوية المركز، مع تسلسل واضح للأسعار والعروض في مشاهد الموشن وإيقاع مريح ومفهوم.',
    },
    productionProcess: [
      { en: 'Organized multiple campaign tracks: offers, motion graphics, seasonal, and educational.', ar: 'تنظيم مسارات الحملة بين العروض والموشن والمناسبات الوطنية والمحتوى التوعوي.' },
      { en: 'Built modular After Effects motion templates aligned with MEO brand colors.', ar: 'بناء مشاهد موشن جرافيك متناسقة مع الهوية البصرية لمركز مشهور.' },
      { en: 'Edited presenter and clinical footage with clear Arabic subtitles and medical diagrams.', ar: 'مونتاج مقاطع الأطباء والعيادة مع نصوص عربية واضحة وعناصر بصرية مساعدة.' },
    ],
    deliverables: [
      { en: '14 Vertical Videos in total (8 curated highlights shown here)', ar: 'إجمالي 14 فيديو طولياً (8 مختارات معروضة هنا)' },
      { en: 'Motion graphics offer reels for vision correction, lenses & cataract', ar: 'ريلز موشن جرافيك لعروض تصحيح النظر والعدسات والمياه البيضاء' },
      { en: 'Seasonal Founding Day campaign edits', ar: 'نسخ حملة يوم التأسيس السعودي' },
    ],
    toolsUsed: ['Adobe After Effects', 'Adobe Premiere Pro', 'Adobe Photoshop', 'Adobe Illustrator'],
    heroVideoSlug: 'mashhour-offer-trifocal',
    posterPosition: 'object-top',
    accentTint: '#10B981',
    videos: [
      {
        id: 'meo-1',
        slug: 'mashhour-motion-vision',
        title: { en: 'Vision Correction Motion Offer', ar: 'تصميم موشن تصحيح النظر' },
        aspect: '9:16',
        duration: '00:15',
        tag: { en: 'Motion Graphics', ar: 'موشن جرافيك' },
      },
      {
        id: 'meo-2',
        slug: 'mashhour-motion-lens',
        title: { en: 'Trifocal Lens Implant Motion', ar: 'تصميم موشن زراعة العدسات' },
        aspect: '9:16',
        duration: '00:14',
        tag: { en: 'Motion Graphics', ar: 'موشن جرافيك' },
      },
      {
        id: 'meo-3',
        slug: 'mashhour-motion-cataract',
        title: { en: 'Cataract Removal Motion Offer', ar: 'موشن عرض المياه البيضاء' },
        aspect: '9:16',
        duration: '00:15',
        tag: { en: 'Motion Graphics', ar: 'موشن جرافيك' },
      },
      {
        id: 'meo-4',
        slug: 'mashhour-ad-vision',
        title: { en: 'Vision Correction Commercial Ad', ar: 'فيديو إعلان تصحيح النظر' },
        aspect: '9:16',
        duration: '00:42',
        tag: { en: 'Commercial Ad', ar: 'إعلان تجاري' },
      },
      {
        id: 'meo-5',
        slug: 'mashhour-offer-trifocal',
        title: { en: 'Trifocal Lens Offer Ad', ar: 'فيديو عرض العدسات الثلاثية' },
        aspect: '9:16',
        duration: '00:36',
        tag: { en: 'Campaign Ad', ar: 'إعلان حملة' },
      },
      {
        id: 'meo-6',
        slug: 'mashhour-offer-cataract',
        title: { en: 'Cataract Offer Commercial', ar: 'فيديو عرض المياه البيضاء' },
        aspect: '9:16',
        duration: '00:44',
        tag: { en: 'Campaign Ad', ar: 'إعلان حملة' },
      },
      {
        id: 'meo-7',
        slug: 'mashhour-founding-vision',
        title: { en: 'Saudi Founding Day — Vision Offer', ar: 'يوم التأسيس — تصحيح النظر' },
        aspect: '9:16',
        duration: '00:21',
        tag: { en: 'Seasonal', ar: 'موسمي' },
      },
      {
        id: 'meo-8',
        slug: 'mashhour-overview',
        title: { en: 'Clinic General Overview', ar: 'مقطع عام لمركز مشهور' },
        aspect: '9:16',
        duration: '00:35',
        isHighlightClip: true,
        masterDuration: '01:08',
        tag: { en: 'Overview', ar: 'تعريفي' },
      },
    ],
  },
  {
    slug: 'events-and-corporate-promos',
    index: '03',
    title: {
      en: 'Events & Corporate Promos',
      ar: 'الفعاليات والأفلام التعريفية',
    },
    client: {
      en: 'Multiple Regional Clients & Events',
      ar: 'جهات وفعاليات متعددة',
    },
    industry: {
      en: 'Conferences, Corporate & Hospitality',
      ar: 'المؤتمرات والشركات والفعاليات',
    },
    category: 'events',
    categoryLabel: {
      en: 'Events & Corporate',
      ar: 'فعاليات وشركات',
    },
    aspect: '16:9',
    featured: true,
    year: '2026',
    totalAssetsCount: 5,
    summary: {
      en: 'Five widescreen 16:9 films covering Jazan Conference 2026, Singapore reportage, Al-Mutawiroon Center, Opening Ceremony, and Wahaj Al-Mas.',
      ar: 'خمسة أفلام أفقية 16:9 تغطي برومو مؤتمر جازان 2026، ريبورتاج سنغافورة، الفيديو التعريفي لمركز المطورون، حفل الافتتاح، ووهج الماس.',
    },
    overview: {
      en: 'A widescreen 1920×1080 showcase collection demonstrating long-form editing, corporate storytelling, event highlights, lower-third graphics, and structured multi-scene pacing.',
      ar: 'مجموعة أفلام أفقية بدقة 1920×1080 تبرز مهارات المونتاج الطويل، السرد المؤسسي، تغطية الفعاليات، وعناصر التعريف والإنفوجرافيك المتحرك.',
    },
    role: {
      en: 'Long-Form Video Editing, Motion Graphics, Titles & Audio Finishing',
      ar: 'مونتاج طويل، موشن جرافيك، عناوين ومؤثرات، ومعالجة صوتية',
    },
    creativeDirection: {
      en: 'Editorial widescreen framing balancing documentary authenticity with clean branded title cards, structured chapters, and energetic event pacing.',
      ar: 'كادرات أفقية متزنة تجمع بين واقعية التغطية الوثائقية وبطاقات العناوين النظيفة والإيقاع الحيوي المناسب للفعاليات.',
    },
    productionProcess: [
      { en: 'Cataloged multi-minute raw event and corporate coverage.', ar: 'فرز وتنظيم ساعات من تغطية الفعاليات والمشاهد التعريفية.' },
      { en: 'Built clean widescreen lower thirds, location markers, and info callouts.', ar: 'تصميم بطاقات تعريفية وبيانات مشاريع وعناوين واضحة.' },
      { en: 'Delivered full HD 16:9 masters; web previews below show 35s highlights for fast playback.', ar: 'تصدير نسخ كاملة 16:9 مع توفير مقتطفات معاينة سريعة مدتها 35 ثانية للويب.' },
    ],
    deliverables: [
      { en: '5 Full HD 16:9 Event & Corporate Films', ar: '5 أفلام أفقية Full HD 16:9 للفعاليات والشركات' },
      { en: 'Branded title graphics & audio mixes', ar: 'عناصر عناوين مخصصة ومزج صوتي متوازن' },
    ],
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects', 'DaVinci Resolve'],
    heroVideoSlug: 'event-almutawiroon',
    posterPosition: 'object-center',
    accentTint: '#60A5FA',
    videos: [
      {
        id: 'ev-1',
        slug: 'event-jazan-2026',
        title: { en: 'Jazan Conference 2026 Promo', ar: 'برومو مؤتمر جازان 2026' },
        aspect: '16:9',
        duration: '00:35',
        isHighlightClip: true,
        masterDuration: '01:57',
        tag: { en: 'Conference', ar: 'مؤتمر' },
      },
      {
        id: 'ev-2',
        slug: 'event-singapore',
        title: { en: 'Singapore Reportage Promo', ar: 'برومو ريبورتاج سنغافورة' },
        aspect: '16:9',
        duration: '00:35',
        isHighlightClip: true,
        masterDuration: '01:41',
        tag: { en: 'Reportage', ar: 'ريبورتاج' },
      },
      {
        id: 'ev-3',
        slug: 'event-almutawiroon',
        title: { en: 'Al-Mutawiroon Center Intro Film', ar: 'فيديو تعريفي لمركز المطورون' },
        aspect: '16:9',
        duration: '00:35',
        isHighlightClip: true,
        masterDuration: '01:18',
        tag: { en: 'Corporate', ar: 'تعريفي' },
      },
      {
        id: 'ev-4',
        slug: 'event-opening',
        title: { en: 'Opening Ceremony Film', ar: 'فيديو حفل الافتتاح' },
        aspect: '16:9',
        duration: '00:35',
        isHighlightClip: true,
        masterDuration: '02:13',
        tag: { en: 'Event Film', ar: 'حفل افتتاح' },
      },
      {
        id: 'ev-5',
        slug: 'event-wahaj-almas',
        title: { en: 'Wahaj Al-Mas Showcase Promo', ar: 'برومو وهج الماس' },
        aspect: '16:9',
        duration: '00:35',
        isHighlightClip: true,
        masterDuration: '07:25',
        tag: { en: 'Showcase', ar: 'استعراض مشاريع' },
      },
    ],
  },
  {
    slug: 'motion-and-campaigns',
    index: '04',
    title: {
      en: 'Motion Graphics & Campaigns',
      ar: 'موشن جرافيك وحملات وطنية',
    },
    client: {
      en: 'Commercial, Real Estate & Logistics Brands',
      ar: 'علامات تجارية ولوجستية وعقارية',
    },
    industry: {
      en: 'Advertising, Logistics & Real Estate',
      ar: 'الإعلان، الشحن واللوجستيات والعقارات',
    },
    category: 'motion',
    categoryLabel: {
      en: 'Motion Graphics',
      ar: 'موشن جرافيك',
    },
    aspect: '9:16',
    featured: true,
    year: '2026',
    totalAssetsCount: 6,
    summary: {
      en: 'A diverse reel collection covering UI motion graphics, freight commercials, Saudi Flag Day 2026, Eid Al-Adha 2026, and corporate recap films.',
      ar: 'مجموعة متنوعة تشمل ريلز موشن جرافيك للواجهات والخدمات، إعلانات شحن وتخليص، يوم العلم السعودي 2026، تهنئة عيد الأضحى، وملخص الإنجازات.',
    },
    overview: {
      en: 'Six standalone vertical reels demonstrating versatility across 2D UI animation ("Start Your Company"), iconographic property motion ("Do You Own a Building?"), cinematic customs & freight storytelling, and national/seasonal campaigns.',
      ar: 'ستة ريلز مستقلة تُبرز التنوع بين تحريك الواجهات (تأسيس شركتك)، الموشن العقاري (عندك عمارة؟)، إعلان التخليص والشحن السينمائي، والحملات الوطنية والموسمية.',
    },
    role: {
      en: 'Motion Design, Editing, Visual Storytelling & Audio Sync',
      ar: 'تصميم موشن جرافيك، مونتاج، سرد بصري ومزامنة صوتية',
    },
    creativeDirection: {
      en: 'Tailoring tone to each brief — sleek dark-blue UI motion for B2B services, atmospheric warm lighting for executive logistics, and respectful cinematic scale for national occasions.',
      ar: 'تكييف الأسلوب مع طبيعة كل مشروع: واجهات زرقاء عصرية لخدمات الأعمال، إضاءة دافئة سينمائية للشحن واللوجستيات، ومشاهد مهيبة للمناسبات الوطنية.',
    },
    productionProcess: [
      { en: 'Concept & visual language matched to each sector.', ar: 'تحديد اللغة البصرية المناسبة لكل قطاع.' },
      { en: 'Custom vector and UI animation built in After Effects.', ar: 'تحريك العناصر والواجهات في أفتر إفكتس.' },
      { en: 'Cinematic finishing and vertical export optimization.', ar: 'الإنهاء البصري والتصدير المحسّن للمنصات الطولية.' },
    ],
    deliverables: [
      { en: '6 Vertical Reels (1080×1920, 30fps)', ar: '6 ريلز طولية (1080×1920، 30 إطار/ثانية)' },
    ],
    toolsUsed: ['Adobe After Effects', 'Adobe Premiere Pro', 'Adobe Illustrator', 'Adobe Photoshop'],
    heroVideoSlug: 'other-flag-day',
    posterPosition: 'object-center',
    accentTint: '#2563EB',
    videos: [
      {
        id: 'ot-1',
        slug: 'other-freight',
        title: { en: 'Customs Clearance & Freight Reel', ar: 'ريل التخليص والشحن' },
        aspect: '9:16',
        duration: '00:46',
        tag: { en: 'Commercial', ar: 'إعلان' },
      },
      {
        id: 'ot-2',
        slug: 'other-flag-day',
        title: { en: 'Saudi Flag Day 2026', ar: 'ريل يوم العلم السعودي 2026' },
        aspect: '9:16',
        duration: '00:29',
        tag: { en: 'National Day', ar: 'مناسبة وطنية' },
      },
      {
        id: 'ot-3',
        slug: 'other-company-setup',
        title: { en: 'Start Your Company — UI Motion', ar: 'ريل تأسيس شركتك (موشن واجهات)' },
        aspect: '9:16',
        duration: '00:28',
        tag: { en: 'UI Motion', ar: 'موشن واجهات' },
      },
      {
        id: 'ot-4',
        slug: 'other-property-mg',
        title: { en: 'Property Management Motion Reel', ar: 'ريل موشن جرافيك عندك عمارة؟' },
        aspect: '9:16',
        duration: '00:31',
        tag: { en: 'Motion Graphics', ar: 'موشن جرافيك' },
      },
      {
        id: 'ot-5',
        slug: 'other-eid-adha',
        title: { en: 'Eid Al-Adha 2026 Greeting', ar: 'تهنئة عيد الأضحى 2026' },
        aspect: '9:16',
        duration: '00:25',
        tag: { en: 'Seasonal', ar: 'مناسبة' },
      },
      {
        id: 'ot-6',
        slug: 'other-6-months',
        title: { en: '6 Months of Achievements Recap', ar: '6 أشهر من الإنجازات' },
        aspect: '9:16',
        duration: '00:43',
        tag: { en: 'Corporate Recap', ar: 'ملخص إنجازات' },
      },
    ],
  },
  {
    slug: 'hexol',
    index: '05',
    title: {
      en: 'HEXOL',
      ar: 'هيكسول — HEXOL',
    },
    client: {
      en: 'HEXOL',
      ar: 'هيكسول',
    },
    industry: {
      en: 'Industrial & Commercial',
      ar: 'تجاري وصناعي',
    },
    category: 'commercial',
    categoryLabel: {
      en: 'Commercial & Automotive',
      ar: 'تجاري وسيارات',
    },
    aspect: '9:16',
    featured: true,
    year: '2026',
    totalAssetsCount: 1,
    summary: {
      en: 'Saudi National Day vertical campaign reel combining industrial action footage with branded national graphics.',
      ar: 'ريل حملة اليوم الوطني السعودي لهيكسول، يمزج لقطات العمل الميداني بهوية بصرية وطنية واضحة.',
    },
    overview: {
      en: 'A 28-second vertical campaign reel produced for HEXOL celebrating Saudi National Day, pairing dynamic heavy-equipment visuals with clean branded framing and rhythmic editing.',
      ar: 'ريل إعلاني طولي مدته 28 ثانية لصالح هيكسول بمناسبة اليوم الوطني السعودي، يجمع بين اللقطات الميدانية الديناميكية وإطار بصري نظيف يحمل هوية العلامة.',
    },
    role: {
      en: 'Video Editing, Brand Framing & Sound Sync',
      ar: 'مونتاج الفيديو، تأطير الهوية البصرية ومزامنة الصوت',
    },
    creativeDirection: {
      en: 'High-contrast industrial footage framed with crisp Saudi National Day overlays and grounded pacing.',
      ar: 'تباين بصري قوي للقطات الميدانية مع عناصر اليوم الوطني وإيقاع متزن.',
    },
    productionProcess: [
      { en: 'Selected dynamic action shots matched to beat cues.', ar: 'اختيار لقطات حركة متزامنة مع إيقاع الصوت.' },
      { en: 'Applied HEXOL and National Day visual overlays.', ar: 'دمج هوية هيكسول وعناصر اليوم الوطني.' },
    ],
    deliverables: [
      { en: '1 Vertical National Day Reel (1080×1920, 28s)', ar: '1 ريل طولي لليوم الوطني (1080×1920، 28 ثانية)' },
    ],
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects'],
    heroVideoSlug: 'hexol-national-day',
    posterPosition: 'object-center',
    accentTint: '#22C55E',
    videos: [
      {
        id: 'hx-1',
        slug: 'hexol-national-day',
        title: { en: 'HEXOL Saudi National Day Reel', ar: 'ريل اليوم الوطني — هيكسول' },
        aspect: '9:16',
        duration: '00:28',
        tag: { en: 'National Day', ar: 'اليوم الوطني' },
      },
    ],
  },
  {
    slug: 'next-day-food',
    index: '06',
    title: {
      en: 'Next Day Food',
      ar: 'نكست داي فود',
    },
    client: {
      en: 'NEXT DAY',
      ar: 'NEXT DAY',
    },
    industry: {
      en: 'Food & Healthy Meal Prep',
      ar: 'الأغذية والوجبات الصحية',
    },
    category: 'food',
    categoryLabel: {
      en: 'Food & Social',
      ar: 'مطاعم وسوشيال',
    },
    aspect: '9:16',
    featured: true,
    year: '2026',
    totalAssetsCount: 7,
    summary: {
      en: 'Minimalist short-form social reels for NEXT DAY mixing relatable lifestyle hooks, bold black-and-white typography, and appetizing meal reveals.',
      ar: 'سلسلة ريلز سوشيال ميديا لعلامة NEXT DAY تمزج بين المواقف اليومية والنصوص التايبوجرافية الجريئة ولقطات استعراض الوجبات.',
    },
    overview: {
      en: 'A social-first series of 6 unique reels (7 total supplied files including an updated cut of Reel 2) crafted for NEXT DAY, focused on minimalist contrast, fast visual curiosity hooks, and clean packaging/meal presentation.',
      ar: 'سلسلة اجتماعية من 6 ريلز مختلفة (7 ملفات إجمالاً مع نسخة محدثة للريل الثاني) لعلامة NEXT DAY، تعتمد على التباين البصري البسيط والخطاف النصي السريع وعرض الوجبات والتغليف بأناقة.',
    },
    role: {
      en: 'Social Video Editing, Kinetic Typography & Pacing',
      ar: 'مونتاج سوشيال ميديا، تايبوجرافي حركي وضبط الإيقاع',
    },
    creativeDirection: {
      en: 'High-contrast monochrome typography beats alternating with natural lifestyle shots and crisp overhead product reveals matching the sleek black NEXT DAY packaging.',
      ar: 'نصوص بيضاء جريئة على خلفية سوداء تتناوب مع مشاهد يومية واقعية ولقطات منتج نظيفة تنسجم مع تغليف العلامة الأسود الأنيق.',
    },
    productionProcess: [
      { en: 'Structured curiosity-driven opening text hooks.', ar: 'صياغة بدايات نصية تثير الفضول وتشد الانتباه.' },
      { en: 'Balanced fast lifestyle cuts with hero meal reveal shots.', ar: 'الموازنة بين اللقطات اليومية السريعة ومشاهد الكشف عن الوجبات.' },
    ],
    deliverables: [
      { en: '6 Unique Social Media Reels (1080×1920, 30fps)', ar: '6 ريلز سوشيال ميديا فريدة (1080×1920، 30 إطار/ثانية)' },
    ],
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects'],
    heroVideoSlug: 'nextday-03',
    posterPosition: 'object-center',
    accentTint: '#94A3B8',
    videos: [
      {
        id: 'nd-3',
        slug: 'nextday-03',
        title: { en: 'NEXT DAY — Meal Reveal Reel 03', ar: 'ريل استعراض الوجبات — رقم 3' },
        aspect: '9:16',
        duration: '00:28',
        tag: { en: 'Product', ar: 'منتج' },
      },
      {
        id: 'nd-1',
        slug: 'nextday-01',
        title: { en: 'NEXT DAY — Lifestyle Hook Reel 01', ar: 'ريل لايف ستايل — رقم 1' },
        aspect: '9:16',
        duration: '00:43',
        tag: { en: 'Lifestyle', ar: 'لايف ستايل' },
      },
      {
        id: 'nd-2',
        slug: 'nextday-02',
        title: { en: 'NEXT DAY — Consistency Reel 02', ar: 'ريل الاستمرارية — رقم 2' },
        aspect: '9:16',
        duration: '00:33',
        tag: { en: 'Typography', ar: 'تايبوجرافي' },
      },
      {
        id: 'nd-5',
        slug: 'nextday-05',
        title: { en: 'NEXT DAY — Kinetic Text Reel 05', ar: 'ريل نصي — رقم 5' },
        aspect: '9:16',
        duration: '00:31',
        tag: { en: 'Typography', ar: 'تايبوجرافي' },
      },
      {
        id: 'nd-6',
        slug: 'nextday-06',
        title: { en: 'NEXT DAY — Empty Fridge Hook 06', ar: 'ريل الثلاجة الفارغة — رقم 6' },
        aspect: '9:16',
        duration: '00:33',
        tag: { en: 'Story Hook', ar: 'فكرة قصة' },
      },
      {
        id: 'nd-7',
        slug: 'nextday-07',
        title: { en: 'NEXT DAY — Packaging & Brand 07', ar: 'ريل التغليف والهوية — رقم 7' },
        aspect: '9:16',
        duration: '00:30',
        tag: { en: 'Brand', ar: 'هوية' },
      },
    ],
  },
  {
    slug: 'dr-miad-al-anazi',
    index: '07',
    title: {
      en: 'Dr. Miad Al-Anazi',
      ar: 'د. ميعاد العنزي',
    },
    client: {
      en: 'Dr. Miad Al-Anazi',
      ar: 'د. ميعاد العنزي',
    },
    industry: {
      en: 'Maternal & Infant Healthcare',
      ar: 'صحة الأم والطفل والتوعية الطبية',
    },
    category: 'medical',
    categoryLabel: {
      en: 'Medical & Healthcare',
      ar: 'طبي وصحي',
    },
    aspect: '9:16',
    featured: false,
    year: '2026',
    totalAssetsCount: 5,
    summary: {
      en: 'Five educational vertical reels turning complex maternal and infant health topics into engaging, easy-to-follow social content.',
      ar: 'سلسلة من 5 ريلز طبية توعوية تبسّط موضوعات صحة الأم والرضاعة والطفل في محتوى جذاب وسهل المتابعة.',
    },
    overview: {
      en: 'A 5-episode educational series edited for Dr. Miad Al-Anazi covering breastfeeding science, maternal health, stem cells, gut microbiome, and pregnancy habits — supported by clean captions and illustrative visual overlays.',
      ar: 'سلسلة توعوية من 5 حلقات لـ د. ميعاد العنزي تغطي موضوعات الرضاعة الطبيعية وصحة الأم والخلايا الجذعية وميكروبيوم الطفل وعادات الحمل، مدعومة بنصوص واضحة وعناصر بصرية توضيحية.',
    },
    role: {
      en: 'Talking-Head Editing, Visual Overlays, Subtitling & Retention Pacing',
      ar: 'مونتاج المحتوى التوعوي، العناصر التوضيحية، النصوص وضبط إيقاع المشاهدة',
    },
    creativeDirection: {
      en: 'Warm, approachable medical branding with clean subtitle cards, structured visual B-roll, and anatomical illustrations when explaining scientific concepts.',
      ar: 'هوية طبية دافئة ومريحة مع بطاقات نصوص واضحة ورسوم توضيحية تساعد على استيعاب المعلومات العلمية ببساطة.',
    },
    productionProcess: [
      { en: 'Tightened presenter dialogue and removed pauses for smooth flow.', ar: 'تهذيب الحوار وإزالة الوقفات لضمان انسيابية الطرح.' },
      { en: 'Inserted topic-matched scientific illustrations and highlight captions.', ar: 'إدراج رسوم توضيحية متوافقة مع كل معلومة ونصوص بارزة.' },
    ],
    deliverables: [
      { en: '5 Educational Medical Reels (1080×1920, 30fps)', ar: '5 ريلز طبية توعوية (1080×1920، 30 إطار/ثانية)' },
    ],
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects', 'Adobe Photoshop'],
    heroVideoSlug: 'drmiad-01',
    posterPosition: 'object-top',
    accentTint: '#EC4899',
    videos: [
      {
        id: 'dm-1',
        slug: 'drmiad-01',
        title: { en: 'Episode 01 — Breast Milk & Immunity', ar: 'رقم 1 — هل حليب الأم يغيّر تركيبته؟' },
        aspect: '9:16',
        duration: '00:35',
        isHighlightClip: true,
        masterDuration: '01:12',
        tag: { en: 'Medical Reel', ar: 'توعية طبية' },
      },
      {
        id: 'dm-2',
        slug: 'drmiad-02',
        title: { en: 'Episode 02 — Breastfeeding & Protection', ar: 'رقم 2 — الرضاعة وصحة الأم' },
        aspect: '9:16',
        duration: '00:35',
        isHighlightClip: true,
        masterDuration: '01:13',
        tag: { en: 'Medical Reel', ar: 'توعية طبية' },
      },
      {
        id: 'dm-3',
        slug: 'drmiad-03',
        title: { en: 'Episode 03 — Stem Cells in Breast Milk', ar: 'رقم 3 — حليب الأم والخلايا الجذعية' },
        aspect: '9:16',
        duration: '00:35',
        isHighlightClip: true,
        masterDuration: '01:23',
        tag: { en: 'Medical Reel', ar: 'توعية طبية' },
      },
      {
        id: 'dm-4',
        slug: 'drmiad-04',
        title: { en: 'Episode 04 — Infant Gut Microbiome', ar: 'رقم 4 — ميكروبيوم أمعاء الطفل' },
        aspect: '9:16',
        duration: '00:35',
        isHighlightClip: true,
        masterDuration: '01:23',
        tag: { en: 'Medical Reel', ar: 'توعية طبية' },
      },
      {
        id: 'dm-5',
        slug: 'drmiad-05',
        title: { en: 'Episode 05 — Seven Daily Pregnancy Habits', ar: 'رقم 5 — سبع عادات يومية أثناء الحمل' },
        aspect: '9:16',
        duration: '00:35',
        isHighlightClip: true,
        masterDuration: '01:00',
        tag: { en: 'Medical Reel', ar: 'توعية طبية' },
      },
    ],
  },
  {
    slug: 'showreel-2026',
    index: '08',
    title: {
      en: 'Selected Works Showreel 2026',
      ar: 'شورييل الأعمال المختارة 2026',
    },
    client: {
      en: 'Ahmed Nagdy — Personal Portfolio',
      ar: 'أحمد نجدي — بورتفوليو شخصي',
    },
    industry: {
      en: 'Video Editing & Motion Graphics',
      ar: 'مونتاج الفيديو والموشن جرافيك',
    },
    category: 'motion',
    categoryLabel: {
      en: 'Motion Graphics',
      ar: 'موشن جرافيك',
    },
    aspect: '9:16',
    featured: false,
    year: '2026',
    totalAssetsCount: 1,
    summary: {
      en: 'A 44-second 2026 showreel combining selected editing, commercial, and motion graphics works inside a custom 3D showcase sequence.',
      ar: 'شورييل 2026 مدته 44 ثانية يجمع مختارات من أعمال المونتاج والإعلانات والموشن جرافيك ضمن عرض ثلاثي الأبعاد.',
    },
    overview: {
      en: 'Built as a concise visual introduction to Ahmed Nagdy’s 2026 portfolio, featuring floating card choreography, custom sound design, and rapid highlights across commercial, national day, medical, and motion projects.',
      ar: 'مقدمة بصرية مكثفة لبورتفوليو أحمد نجدي لعام 2026، تعرض أبرز المشاريع الإعلانية والوطنية والطبية والموشن ضمن تصميم حركي مخصص ومؤثرات صوتية.',
    },
    role: {
      en: 'Creative Direction, Motion Choreography, Editing & Sound Design',
      ar: 'الإخراج الإبداعي، تصميم الحركة، المونتاج وهندسة الصوت',
    },
    creativeDirection: {
      en: 'Dark cinematic backdrop with layered 3D card depth, disciplined blue accent framing, and tight audio-driven transitions.',
      ar: 'خلفية سينمائية داكنة مع عمق بطاقات ثلاثية الأبعاد ولمسات لونية زرقاء متزنة وانتقالات محكمة مع الصوت.',
    },
    productionProcess: [
      { en: 'Curated signature moments from delivered 2026 projects.', ar: 'اختيار أقوى اللقطات من المشاريع المُسلّمة.' },
      { en: 'Choreographed floating reel cards and titles in After Effects.', ar: 'تحريك بطاقات العرض والعناوين في أفتر إفكتس.' },
      { en: 'Synthesized SFX layers and finalized vertical export.', ar: 'إضافة المؤثرات الصوتية وتجهيز النسخة النهائية.' },
    ],
    deliverables: [
      { en: 'Official 2026 Showreel (1080×1920, 44s)', ar: 'الشورييل الرسمي 2026 (1080×1920، 44 ثانية)' },
    ],
    toolsUsed: ['Adobe After Effects', 'Adobe Premiere Pro', 'DaVinci Resolve'],
    heroVideoSlug: 'showreel-2026',
    posterPosition: 'object-center',
    accentTint: '#60A5FA',
    videos: [
      {
        id: 'sr-1',
        slug: 'showreel-2026',
        title: { en: 'Ahmed Nagdy — Showreel 2026', ar: 'أحمد نجدي — شورييل 2026' },
        aspect: '9:16',
        duration: '00:44',
        tag: { en: 'Showreel', ar: 'شورييل' },
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return PROJECTS.filter((p) => p.featured);
}

export function getRelatedProjects(currentSlug: string, limit = 3): Project[] {
  const current = getProjectBySlug(currentSlug);
  const others = PROJECTS.filter((p) => p.slug !== currentSlug);
  if (!current) return others.slice(0, limit);
  const sameCategory = others.filter((p) => p.category === current.category);
  const rest = others.filter((p) => p.category !== current.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
