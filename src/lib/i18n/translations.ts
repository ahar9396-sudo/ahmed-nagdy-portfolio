import type { Locale } from './types';

export const TRANSLATIONS = {
  en: {
    brand: {
      name: 'AHMED NAGDY',
      role: 'Video Editor & Motion Graphics Designer',
      shortRole: 'Video Editing · Motion Design',
      domain: 'ahmednagdy.online',
    },
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      services: 'Services',
      contact: 'Contact',
      startProject: 'Start a Project',
      switchLang: 'العربية',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    preloader: {
      loading: 'LOADING EXPERIENCE',
      ready: 'READY',
    },
    hero: {
      eyebrow: 'PORTFOLIO · 2026 EDITION',
      headlineLine1: 'CRAFTING',
      headlineLine2: 'STORIES',
      headlineLine3: 'INTO MOTION.',
      subtitle:
        'Video Editor & Motion Graphics Designer creating visual experiences that connect brands with people.',
      ctaPrimary: 'Explore Projects',
      ctaSecondary: 'Book a Project',
      showreelLabel: 'SHOWREEL 2026',
      showreelTitle: 'Selected Works Reel',
      watchReel: 'Watch Showreel',
      scrollHint: 'Scroll to explore',
      hudStatus: 'AVAILABLE FOR PROJECTS',
      hudFormat: '9:16 · 16:9 · 4K',
      hudDisciplines: 'EDITING / MOTION / COLOR',
    },
    aboutSection: {
      eyebrow: '01 / INTRODUCTION',
      heading: 'Precision editing meets visual storytelling.',
      body:
        'I am Ahmed Nagdy, a Video Editor and Motion Graphics Designer focused on commercial reels, healthcare campaigns, event films, and brand motion systems. Every cut, keyframe, and sound cue is built to hold attention and communicate with clarity.',
      cta: 'More About Me',
      focusLabels: [
        { k: 'FOCUS', v: 'Commercials, Reels & Motion Design' },
        { k: 'FORMATS', v: 'Vertical 9:16 & Widescreen 16:9' },
        { k: 'EXPERIENCE', v: 'Abrq Digital · Al Wasq' },
      ],
    },
    projectsSection: {
      eyebrow: '02 / SELECTED WORK',
      heading: 'Featured Case Studies',
      subtitle:
        'Real client campaigns, commercial reels, motion graphics, and widescreen event films drawn directly from delivered projects.',
      viewAll: 'View Full Archive',
      viewCaseStudy: 'Open Case Study',
      reelsLabel: 'assets',
      reelSingular: 'asset',
      toolsLabel: 'tools',
      hoverPreview: 'Hover to preview',
      filters: {
        all: 'All Work',
        commercial: 'Commercial & Automotive',
        medical: 'Medical & Healthcare',
        events: 'Events & Corporate',
        motion: 'Motion Graphics',
        food: 'Food & Social',
      },
    },
    servicesSection: {
      eyebrow: '03 / CAPABILITIES',
      heading: 'Creative Services',
      subtitle:
        'End-to-end post-production and motion design tailored for brands, agencies, and modern digital platforms.',
      items: [
        {
          num: '01',
          title: 'Video Editing',
          description:
            'Narrative-driven pacing, seamless transitions, story structuring, and rhythmic cuts built for retention across social and broadcast formats.',
          tag: 'PREMIERE PRO · STORYTELLING',
        },
        {
          num: '02',
          title: 'Motion Graphics',
          description:
            'Custom 2D animation, kinetic typography, UI product explainers, lower thirds, and brand motion systems engineered in After Effects.',
          tag: 'AFTER EFFECTS · 2D SYSTEMS',
        },
        {
          num: '03',
          title: 'Commercial Advertising',
          description:
            'High-impact promotional films and product ads designed to grab attention in the opening seconds and guide viewers toward action.',
          tag: 'CAMPAIGNS · CONVERSION',
        },
        {
          num: '04',
          title: 'Social Media Content',
          description:
            'Vertical 9:16 reels crafted for Instagram, TikTok, and YouTube Shorts with crisp captions, hook framing, and mobile-first composition.',
          tag: 'REELS · SHORT-FORM',
        },
        {
          num: '05',
          title: 'AI Video Production',
          description:
            'Modern AI-assisted visual workflows integrated alongside traditional editing to expand creative possibilities while preserving polish.',
          tag: 'HYBRID WORKFLOW · INNOVATION',
        },
        {
          num: '06',
          title: 'Color Grading',
          description:
            'Clean color balancing, skin tone consistency, and cinematic look development in DaVinci Resolve for cohesive brand imagery.',
          tag: 'DAVINCI RESOLVE · LOOK DEV',
        },
        {
          num: '07',
          title: 'Sound Design',
          description:
            'Layered SFX, risers, whooshes, dialogue cleanup, and music synchronization that give every frame weight and energy.',
          tag: 'AUDIO MIX · RHYTHM',
        },
      ],
    },
    workflowSection: {
      eyebrow: '04 / PROCESS',
      heading: 'Creative Workflow',
      subtitle:
        'A structured, transparent production pipeline designed to keep every project clear, timely, and visually consistent.',
      steps: [
        {
          num: '01',
          title: 'Brief & Creative Direction',
          description:
            'Understanding the goal, target audience, platform format, and visual references before cutting a single frame.',
        },
        {
          num: '02',
          title: 'Story & Pacing Blueprint',
          description:
            'Selecting the strongest footage, structuring the opening hook, and shaping the narrative rhythm with voiceover or music.',
        },
        {
          num: '03',
          title: 'Editing & Motion Craft',
          description:
            'Assembling the sequence, building custom After Effects graphics, animated captions, and dynamic transitions.',
        },
        {
          num: '04',
          title: 'Color & Sound Polish',
          description:
            'Refining contrast, color harmony, audio clarity, and sound effects so the final edit feels cohesive and cinematic.',
        },
        {
          num: '05',
          title: 'Review & Final Delivery',
          description:
            'Collaborative revisions and platform-ready exports optimized for quality, aspect ratio, and fast playback.',
        },
      ],
    },
    experienceSection: {
      eyebrow: '05 / EXPERIENCE',
      heading: 'Professional Timeline',
      subtitle: 'Confirmed roles and ongoing agency collaborations.',
      present: 'Present',
      items: [
        {
          period: 'November 2025 — Present',
          organization: 'Al Wasq',
          location: 'Commercial & Digital Production',
          summary:
            'Contributing to ongoing video editing and motion graphics projects, starting November 2025.',
          current: true,
        },
        {
          period: 'August 2024 — Present',
          organization: 'Abrq Digital Marketing',
          location: 'Digital Marketing Agency',
          summary:
            'Producing social media reels, commercial video campaigns, and motion graphics deliverables, starting August 2024.',
          current: true,
        },
      ],
    },
    toolkitSection: {
      eyebrow: '06 / CREATIVE TOOLKIT',
      heading: 'Software & Craft',
      subtitle: 'Industry-standard tools powering daily editing, motion, and finishing workflows.',
      tools: [
        {
          code: 'Pr',
          name: 'Adobe Premiere Pro',
          level: 'Advanced',
          percent: 94,
          role: 'Primary NLE, multicam & rhythmic editing',
        },
        {
          code: 'Ae',
          name: 'Adobe After Effects',
          level: 'Advanced',
          percent: 92,
          role: 'Motion graphics, compositing & UI animation',
        },
        {
          code: 'Ps',
          name: 'Adobe Photoshop',
          level: 'Advanced',
          percent: 88,
          role: 'Visual assets, key art & thumbnail design',
        },
        {
          code: 'Dr',
          name: 'DaVinci Resolve',
          level: 'Intermediate to Advanced',
          percent: 78,
          role: 'Color grading, matching & look development',
        },
        {
          code: 'Ai',
          name: 'Adobe Illustrator',
          level: 'Intermediate',
          percent: 68,
          role: 'Vector shapes, icons & motion prep',
        },
      ],
    },
    contactSection: {
      eyebrow: '07 / LET’S COLLABORATE',
      heading: 'Ready to move your next story?',
      subtitle:
        'Available for commercial campaigns, social media reel packages, corporate promos, and motion design collaborations.',
      ctaPrimary: 'Start a Conversation',
      ctaSecondary: 'Browse Projects',
    },
    footer: {
      statement: 'Crafting visual experiences that connect brands with people.',
      navigation: 'Navigation',
      connect: 'Connect',
      domainLabel: 'Domain',
      rights: 'All rights reserved.',
      builtNote: 'Bilingual Portfolio · EN / AR',
      socialPending: '',
    },
    aboutPage: {
      eyebrow: 'ABOUT AHMED NAGDY',
      title: 'Designing rhythm, clarity, and emotion frame by frame.',
      lead:
        'I am a Video Editor and Motion Graphics Designer working across commercial advertising, medical communication, corporate events, and short-form social content.',
      philosophyEyebrow: 'CREATIVE PHILOSOPHY',
      philosophyTitle: 'Motion should serve the message — never distract from it.',
      philosophyParagraphs: [
        'Great post-production begins before effects are added. It starts with identifying the exact second a viewer decides to keep watching, structuring every visual cue to guide attention, and eliminating anything that slows down the story.',
        'Whether cutting a 15-second vertical ad for automotive leasing, animating clear medical explanations, or shaping a widescreen conference promo, I combine clean technical precision with strong pacing and cohesive visual design.',
      ],
      approachEyebrow: 'WORKING APPROACH',
      approachTitle: 'Built for modern brands & fast creative teams.',
      approachItems: [
        {
          title: 'Clarity First',
          text: 'Typography, pacing, and visual hierarchy designed so audiences grasp the message effortlessly on both mobile and desktop screens.',
        },
        {
          title: 'Brand Consistency',
          text: 'Respecting color systems, identity guidelines, and tone of voice across single ads and full campaign series.',
        },
        {
          title: 'Reliable Delivery',
          text: 'Organized project timelines, clean revision rounds, and properly formatted exports ready for publishing.',
        },
      ],
      skillsTitle: 'Core Capabilities',
      skills: [
        'Commercial Video Editing',
        'Short-Form Reels & TikTok',
        '2D Motion Graphics',
        'Kinetic Typography',
        'Medical & Educational Reels',
        'Event & Conference Promos',
        'Color Correction & Grading',
        'Sound Design & Sync',
        'AI-Assisted Video Workflows',
      ],
    },
    projectsPage: {
      eyebrow: 'PROJECT ARCHIVE',
      title: 'Selected Works & Campaigns',
      subtitle:
        'A curated archive of real video editing and motion graphics projects across automotive, healthcare, events, food brands, and digital campaigns.',
      showing: 'Showing',
      of: 'of',
      projectsWord: 'projects',
      empty: 'No projects match this category yet.',
    },
    caseStudy: {
      backToProjects: 'Back to Projects',
      client: 'Client / Brand',
      industry: 'Industry',
      role: 'My Role',
      year: 'Year',
      format: 'Primary Format',
      overview: 'Project Overview',
      creativeDirection: 'Creative Direction',
      process: 'Production Process',
      selectedVisuals: 'Project Videos & Reels',
      selectClipHint: 'Select any clip below to load and play it in the main viewer.',
      deliverables: 'Final Deliverables',
      tools: 'Tools Used',
      relatedProjects: 'Related Projects',
      highlightNote: 'Web preview clip from a longer master video.',
      playVideo: 'Play video',
      pauseVideo: 'Pause video',
      muteVideo: 'Mute',
      unmuteVideo: 'Unmute',
      fullscreen: 'Fullscreen',
    },
    contactPage: {
      eyebrow: 'CONTACT',
      title: 'Start a Project',
      subtitle:
        'Tell me about your campaign, video series, or motion graphics project. I will respond with next steps and availability.',
      form: {
        name: 'Full Name',
        namePlaceholder: 'Your name',
        email: 'Email Address',
        emailPlaceholder: 'you@company.com',
        company: 'Company / Brand (Optional)',
        companyPlaceholder: 'Company or brand name',
        projectType: 'Project Type',
        projectTypes: [
          'Commercial Advertising',
          'Social Media Reels Package',
          'Motion Graphics & Explainer',
          'Event / Corporate Promo',
          'Medical / Educational Content',
          'Color Grading & Finishing',
          'Other',
        ],
        message: 'Project Details',
        messagePlaceholder: 'Share scope, number of videos, target platform, and desired timeline...',
        submit: 'Send Message',
        sending: 'Sending...',
        successTitle: 'Message Sent',
        successBody: 'Thank you for reaching out. Your inquiry has been delivered.',
        unconfiguredTitle: 'Email Delivery Pending Setup',
        unconfiguredBody:
          'This form is validated and wired to /api/contact, but email delivery credentials (RESEND_API_KEY and CONTACT_TO_EMAIL) are not yet configured in the environment. Please see docs/DEPLOYMENT.md to activate live delivery.',
        errorTitle: 'Could Not Send Message',
        errorGeneric: 'Something went wrong. Please verify your inputs and try again.',
        validationName: 'Please enter your name (at least 2 characters).',
        validationEmail: 'Please enter a valid email address.',
        validationMessage: 'Please share a brief message (at least 10 characters).',
      },
      infoTitle: 'Project Inquiries',
      infoItems: [
        { label: 'Domain', value: 'ahmednagdy.online' },
        { label: 'Availability', value: 'Open for freelance & agency collaborations' },
        { label: 'Languages', value: 'English & Arabic' },
      ],
      socialTitle: 'Social Channels',
      socialNote: '',
    },
    notFound: {
      code: '404',
      title: 'Scene Not Found',
      description: 'The frame or page you requested could not be located on this timeline.',
      backHome: 'Back to Home',
      viewProjects: 'Browse Projects',
    },
  },

  ar: {
    brand: {
      name: 'أحمد نجدي',
      role: 'مونتير ومصمم موشن جرافيك',
      shortRole: 'مونتاج فيديو · موشن جرافيك',
      domain: 'ahmednagdy.online',
    },
    nav: {
      home: 'الرئيسية',
      about: 'عني',
      projects: 'الأعمال',
      services: 'الخدمات',
      contact: 'تواصل',
      startProject: 'ابدأ مشروعك',
      switchLang: 'English',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
    },
    preloader: {
      loading: 'جاري تجهيز التجربة',
      ready: 'جاهز',
    },
    hero: {
      eyebrow: 'بورتفوليو · نسخة 2026',
      headlineLine1: 'أحوّل',
      headlineLine2: 'الأفكار إلى',
      headlineLine3: 'حركة بصرية.',
      subtitle: 'أحوّل الأفكار إلى تجارب بصرية وقصص تستحق المشاهدة.',
      ctaPrimary: 'استكشف الأعمال',
      ctaSecondary: 'احجز مشروعاً',
      showreelLabel: 'شورييل 2026',
      showreelTitle: 'مختارات من الأعمال',
      watchReel: 'شاهد الشورييل',
      scrollHint: 'مرّر للاستكشاف',
      hudStatus: 'متاح للمشاريع الجديدة',
      hudFormat: '9:16 · 16:9 · 4K',
      hudDisciplines: 'مونتاج / موشن / ألوان',
    },
    aboutSection: {
      eyebrow: '01 / نبذة',
      heading: 'دقة المونتاج تلتقي بقوة السرد البصري.',
      body:
        'أنا أحمد نجدي، مونتير ومصمم موشن جرافيك متخصص في الإعلانات التجارية، الحملات الطبية، أفلام الفعاليات، وأنظمة الموشن جرافيك للعلامات التجارية. كل قطع وحركة ومؤثر صوتي مصمم لجذب الانتباه وإيصال الرسالة بوضوح.',
      cta: 'المزيد عني',
      focusLabels: [
        { k: 'التخصص', v: 'الإعلانات التجارية، الريلز والموشن جرافيك' },
        { k: 'المقاسات', v: 'طولي 9:16 وأفقي 16:9' },
        { k: 'الخبرة', v: 'أبرق للتسويق الرقمي · الوسق' },
      ],
    },
    projectsSection: {
      eyebrow: '02 / أعمال مختارة',
      heading: 'دراسات حالة مختارة',
      subtitle:
        'حملات حقيقية، ريلز إعلانية، تصاميم موشن جرافيك، وأفلام فعاليات أفقية مستخرجة مباشرة من المشاريع المُسلّمة.',
      viewAll: 'عرض الأرشيف الكامل',
      viewCaseStudy: 'عرض تفاصيل المشروع',
      reelsLabel: 'مقاطع',
      reelSingular: 'مقطع',
      toolsLabel: 'أدوات',
      hoverPreview: 'مرّر للمعاينة',
      filters: {
        all: 'كل الأعمال',
        commercial: 'تجاري وسيارات',
        medical: 'طبي وصحي',
        events: 'فعاليات وشركات',
        motion: 'موشن جرافيك',
        food: 'مطاعم وسوشيال',
      },
    },
    servicesSection: {
      eyebrow: '03 / الخدمات',
      heading: 'الخدمات الإبداعية',
      subtitle:
        'حلول متكاملة لما بعد الإنتاج والموشن جرافيك مصممة للعلامات التجارية والوكالات والمنصات الرقمية.',
      items: [
        {
          num: '01',
          title: 'مونتاج الفيديو',
          description:
            'إيقاع سردي متقن، انتقالات سلسة، وبناء بصري يشد المشاهد ويحافظ على تفاعله عبر منصات السوشيال ميديا والإعلانات.',
          tag: 'بريمير برو · سرد بصري',
        },
        {
          num: '02',
          title: 'الموشن جرافيك',
          description:
            'تحريك ثنائي الأبعاد مخصص، تايبوجرافي حركي، شروحات واجهات ومنتجات، وهويات حركية متكاملة باستخدام أفتر إفكتس.',
          tag: 'أفتر إفكتس · تحريك 2D',
        },
        {
          num: '03',
          title: 'الإعلانات التجارية',
          description:
            'أفلام ترويجية وإعلانات منتجات ذات أثر بصري قوي تبدأ بخطاف واضح في الثواني الأولى وتوجه المشاهد نحو الإجراء المطلوب.',
          tag: 'حملات · إعلانات',
        },
        {
          num: '04',
          title: 'محتوى السوشيال ميديا',
          description:
            'ريلز طولية 9:16 مصممة لإنستغرام وتيك توك وشورتس مع نصوص واضحة وإيقاع سريع مناسب للمشاهدة على الهاتف.',
          tag: 'ريلز · محتوى قصير',
        },
        {
          num: '05',
          title: 'إنتاج الفيديو بالذكاء الاصطناعي',
          description:
            'دمج أدوات الذكاء الاصطناعي الحديثة مع المونتاج الاحترافي لتوسيع الخيارات البصرية مع الحفاظ على جودة التنفيذ.',
          tag: 'سير عمل هجين · ابتكار',
        },
        {
          num: '06',
          title: 'تلوين الفيديو',
          description:
            'موازنة لونية دقيقة، توحيد درجات البشرة، وبناء طابع سينمائي متماسك عبر دافنشي ريزولف.',
          tag: 'دافنشي ريزولف · تلوين',
        },
        {
          num: '07',
          title: 'تصميم الصوت',
          description:
            'مؤثرات صوتية متدرجة، تنقية للحوار، ومزامنة دقيقة للموسيقى تمنح كل مشهد ثقلاً وطاقة.',
          tag: 'هندسة صوت · إيقاع',
        },
      ],
    },
    workflowSection: {
      eyebrow: '04 / منهجية العمل',
      heading: 'خطوات التنفيذ الإبداعي',
      subtitle:
        'مسار عمل منظم وواضح يضمن جودة التنفيذ والالتزام بالمواعيد في كل مشروع.',
      steps: [
        {
          num: '01',
          title: 'الفكرة والتوجيه الإبداعي',
          description:
            'فهم الهدف والجمهور المستهدف والمنصة المناسبة والمراجع البصرية قبل بدء المونتاج.',
        },
        {
          num: '02',
          title: 'بناء القصة والإيقاع',
          description:
            'اختيار أقوى اللقطات، صياغة البداية الجاذبة، وتحديد إيقاع القصة مع الصوت والموسيقى.',
        },
        {
          num: '03',
          title: 'المونتاج وتنفيذ الموشن',
          description:
            'تجميع المشاهد وبناء عناصر الموشن جرافيك والنصوص المتحركة والانتقالات المخصصة.',
        },
        {
          num: '04',
          title: 'التلوين والمعالجة الصوتية',
          description:
            'ضبط الألوان والتباين وتنقية الصوت وإضافة المؤثرات لإخراج نهائي سينمائي متماسك.',
        },
        {
          num: '05',
          title: 'المراجعة والتسليم النهائي',
          description:
            'تعديلات منظمة وتصدير النسخ النهائية بأفضل جودة وأبعاد مناسبة لكل منصة.',
        },
      ],
    },
    experienceSection: {
      eyebrow: '05 / الخبرة المهنية',
      heading: 'المسار المهني',
      subtitle: 'الخبرات المهنية المؤكدة والتعاون المستمر مع الوكالات.',
      present: 'الآن',
      items: [
        {
          period: 'نوفمبر 2025 — الآن',
          organization: 'الوسق',
          location: 'الإنتاج التجاري والرقمي',
          summary:
            'المساهمة في مشاريع المونتاج والموشن جرافيك المستمرة، بدايةً من نوفمبر 2025.',
          current: true,
        },
        {
          period: 'أغسطس 2024 — الآن',
          organization: 'أبرق للتسويق الرقمي',
          location: 'وكالة تسويق رقمي',
          summary:
            'إنتاج ريلز السوشيال ميديا والحملات الإعلانية ومخرجات الموشن جرافيك، بدايةً من أغسطس 2024.',
          current: true,
        },
      ],
    },
    toolkitSection: {
      eyebrow: '06 / الأدوات والبرامج',
      heading: 'الأدوات الاحترافية',
      subtitle: 'البرامج الأساسية التي أعتمد عليها يومياً في المونتاج والموشن والتلوين.',
      tools: [
        {
          code: 'Pr',
          name: 'Adobe Premiere Pro',
          level: 'متقدم',
          percent: 94,
          role: 'المونتاج الأساسي وبناء الإيقاع والسرد',
        },
        {
          code: 'Ae',
          name: 'Adobe After Effects',
          level: 'متقدم',
          percent: 92,
          role: 'الموشن جرافيك والدمج وتحريك الواجهات',
        },
        {
          code: 'Ps',
          name: 'Adobe Photoshop',
          level: 'متقدم',
          percent: 88,
          role: 'تجهيز العناصر البصرية والأغلفة والصور المصغرة',
        },
        {
          code: 'Dr',
          name: 'DaVinci Resolve',
          level: 'متوسط إلى متقدم',
          percent: 78,
          role: 'تلوين الفيديو وموازنة المشاهد وبناء المظهر البصري',
        },
        {
          code: 'Ai',
          name: 'Adobe Illustrator',
          level: 'متوسط',
          percent: 68,
          role: 'تجهيز الرسوم المتجهة والأيقونات للتحريك',
        },
      ],
    },
    contactSection: {
      eyebrow: '07 / لنتعاون معاً',
      heading: 'جاهز لتحريك قصتك القادمة؟',
      subtitle:
        'متاح للحملات الإعلانية، باقات الريلز، أفلام الفعاليات والشركات، ومشاريع الموشن جرافيك.',
      ctaPrimary: 'ابدأ المحادثة',
      ctaSecondary: 'تصفح الأعمال',
    },
    footer: {
      statement: 'أحوّل الأفكار إلى تجارب بصرية وقصص تستحق المشاهدة.',
      navigation: 'التنقل',
      connect: 'التواصل',
      domainLabel: 'النطاق',
      rights: 'جميع الحقوق محفوظة.',
      builtNote: 'بورتفوليو ثنائي اللغة · عربي / EN',
      socialPending: '',
    },
    aboutPage: {
      eyebrow: 'عن أحمد نجدي',
      title: 'أصمم الإيقاع والوضوح والتأثير لقطة بعد لقطة.',
      lead:
        'أنا مونتير ومصمم موشن جرافيك أعمل في الإعلانات التجارية، المحتوى الطبي التوعوي، أفلام الفعاليات والشركات، ومحتوى السوشيال ميديا القصير.',
      philosophyEyebrow: 'الفلسفة الإبداعية',
      philosophyTitle: 'الحركة تخدم الرسالة دائماً ولا تشتت عنها.',
      philosophyParagraphs: [
        'جودة ما بعد الإنتاج تبدأ قبل إضافة أي مؤثرات. تبدأ بتحديد اللحظة التي يقرر فيها المشاهد الاستمرار في المتابعة، وترتيب كل عنصر بصري لتوجيه الانتباه وإزالة ما يبطئ القصة.',
        'سواء كان العمل إعلاناً طولياً مدته 15 ثانية لتأجير السيارات، أو فيديو طبياً توعوياً واضحاً، أو برومو أفقياً لمؤتمر، أجمع بين الدقة التقنية والإيقاع المحكم والتصميم البصري المتماسك.',
      ],
      approachEyebrow: 'أسلوب العمل',
      approachTitle: 'مصمم للعلامات التجارية والفرق الإبداعية السريعة.',
      approachItems: [
        {
          title: 'الوضوح أولاً',
          text: 'تايبوجرافي وإيقاع وتسلسل بصري يساعد المشاهد على استيعاب الرسالة فوراً على الهاتف وسطح المكتب.',
        },
        {
          title: 'تناسق الهوية',
          text: 'الالتزام بألوان العلامة التجارية ونبرة خطابها في الإعلان الواحد وعلى مستوى الحملة الكاملة.',
        },
        {
          title: 'تسليم موثوق',
          text: 'تنظيم واضح للملفات، جولات مراجعة مرتبة، وتصدير جاهز للنشر بأفضل جودة.',
        },
      ],
      skillsTitle: 'المهارات الأساسية',
      skills: [
        'مونتاج الإعلانات التجارية',
        'ريلز وتيك توك ومحتوى قصير',
        'موشن جرافيك ثنائي الأبعاد',
        'تايبوجرافي حركي',
        'المحتوى الطبي والتوعوي',
        'أفلام الفعاليات والمؤتمرات',
        'تلوين وتصحيح الألوان',
        'تصميم ومزامنة الصوت',
        'سير عمل مدعوم بالذكاء الاصطناعي',
      ],
    },
    projectsPage: {
      eyebrow: 'أرشيف المشاريع',
      title: 'الأعمال والحملات المختارة',
      subtitle:
        'أرشيف منتقى من مشاريع مونتاج الفيديو والموشن جرافيك الحقيقية في قطاعات السيارات، الصحة، الفعاليات، الأغذية، والحملات الرقمية.',
      showing: 'عرض',
      of: 'من',
      projectsWord: 'مشاريع',
      empty: 'لا توجد مشاريع في هذا التصنيف حالياً.',
    },
    caseStudy: {
      backToProjects: 'العودة للأعمال',
      client: 'العميل / العلامة',
      industry: 'القطاع',
      role: 'دوري في المشروع',
      year: 'السنة',
      format: 'المقاس الأساسي',
      overview: 'نظرة عامة على المشروع',
      creativeDirection: 'التوجيه الإبداعي',
      process: 'مراحل التنفيذ',
      selectedVisuals: 'مقاطع وريلز المشروع',
      selectClipHint: 'اختر أي مقطع بالأسفل لتحميله وتشغيله في المشغّل الرئيسي.',
      deliverables: 'المخرجات النهائية',
      tools: 'البرامج المستخدمة',
      relatedProjects: 'مشاريع مشابهة',
      highlightNote: 'مقتطف معاينة ويب من فيديو رئيسي أطول.',
      playVideo: 'تشغيل الفيديو',
      pauseVideo: 'إيقاف مؤقت',
      muteVideo: 'كتم الصوت',
      unmuteVideo: 'تشغيل الصوت',
      fullscreen: 'ملء الشاشة',
    },
    contactPage: {
      eyebrow: 'التواصل',
      title: 'ابدأ مشروعك',
      subtitle:
        'شاركني تفاصيل حملتك أو سلسلة الفيديوهات أو مشروع الموشن جرافيك، وسأرد عليك بالخطوات القادمة والتوافر.',
      form: {
        name: 'الاسم الكامل',
        namePlaceholder: 'اسمك',
        email: 'البريد الإلكتروني',
        emailPlaceholder: 'you@company.com',
        company: 'الشركة / العلامة (اختياري)',
        companyPlaceholder: 'اسم الشركة أو العلامة التجارية',
        projectType: 'نوع المشروع',
        projectTypes: [
          'إعلان تجاري',
          'باقة ريلز للسوشيال ميديا',
          'موشن جرافيك وفيديو تعريفي',
          'برومو فعالية / شركة',
          'محتوى طبي / توعوي',
          'تلوين وإخراج نهائي',
          'أخرى',
        ],
        message: 'تفاصيل المشروع',
        messagePlaceholder: 'اذكر نطاق العمل، عدد الفيديوهات، المنصة المستهدفة، والمدة المطلوبة...',
        submit: 'إرسال الرسالة',
        sending: 'جاري الإرسال...',
        successTitle: 'تم إرسال الرسالة',
        successBody: 'شكراً لتواصلك. تم استلام طلبك بنجاح.',
        unconfiguredTitle: 'تفعيل خدمة البريد الإلكتروني مطلوب',
        unconfiguredBody:
          'النموذج مربوط بمسار /api/contact مع تحقق كامل، لكن مفاتيح الإرسال (RESEND_API_KEY و CONTACT_TO_EMAIL) غير مُضافة بعد في إعدادات البيئة. راجع docs/DEPLOYMENT.md لتفعيل الإرسال المباشر.',
        errorTitle: 'تعذّر إرسال الرسالة',
        errorGeneric: 'حدث خطأ أثناء الإرسال. يرجى التحقق من البيانات والمحاولة مجدداً.',
        validationName: 'يرجى إدخال الاسم (حرفان على الأقل).',
        validationEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
        validationMessage: 'يرجى كتابة نبذة عن المشروع (10 أحرف على الأقل).',
      },
      infoTitle: 'استفسارات المشاريع',
      infoItems: [
        { label: 'النطاق', value: 'ahmednagdy.online' },
        { label: 'التوافر', value: 'متاح للعمل الحر والتعاون مع الوكالات' },
        { label: 'اللغات', value: 'العربية والإنجليزية' },
      ],
      socialTitle: 'قنوات التواصل',
      socialNote: '',
    },
    notFound: {
      code: '404',
      title: 'المشهد غير موجود',
      description: 'الصفحة أو الإطار الذي تبحث عنه غير موجود على هذا التايم لاين.',
      backHome: 'العودة للرئيسية',
      viewProjects: 'تصفح الأعمال',
    },
  },
} as const;

export function getDictionary(locale: Locale) {
  return TRANSLATIONS[locale];
}
