import type { Locale } from './types';

export const TRANSLATIONS = {
  en: {
    brand: {
      name: 'AHMED NAGDY',
      role: 'Video Editor & Motion Graphics Designer',
      shortRole: 'Video Editing · Motion Graphics · Color Grading',
      domain: 'ahmednagdy.online',
    },
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      services: 'Services',
      colorGrading: 'Color Grading',
      howIWork: 'How I Work',
      faq: 'FAQ',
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
      eyebrow: 'AHMED NAGDY — VIDEO EDITOR & MOTION DESIGNER',
      headlineLine1: 'Every story has its own rhythm.',
      headlineLine2: 'I make sure it gets seen,',
      headlineLine3: 'felt, and remembered.',
      subtitle:
        'From fast-paced reels and commercial ads to long-form videos, podcasts, cinematic films, and documentaries — I craft visual experiences shaped by pacing, motion, sound, and color.',
      ctaPrimary: 'Explore Work',
      ctaSecondary: 'Start a Project',
      stats: {
        experienceValue: '3+',
        experienceLabel: 'Years of Experience',
        videosValue: '1,000+',
        videosLabel: 'Videos Edited',
      },
      showreelLabel: 'SHOWREEL 2026',
      showreelTitle: 'Selected Works Reel',
      watchReel: 'Watch Showreel',
      scrollHint: 'Scroll to explore',
      hudStatus: 'AVAILABLE FOR PROJECTS',
      hudFormat: 'SHORT · LONG-FORM · PODCAST · FILM',
      hudDisciplines: 'EDITING / MOTION / COLOR / SOUND',
    },
    clientsSection: {
      eyebrow: 'SELECTED BRANDS',
      heading: "BRANDS I'VE WORKED WITH",
    },
    aboutSection: {
      eyebrow: '01 / ABOUT',
      heading: 'Different formats demand different storytelling.',
      body:
        'I am Ahmed Nagdy, a Video Editor and Motion Graphics Designer working across short-form social reels, long-form YouTube videos, podcasts, cinematic films, documentaries, commercials, and educational content. Every format carries its own pace — sharp hooks for social feeds, narrative continuity for long-form, natural dialogue flow for podcasts, atmosphere for documentary storytelling, and visual polish through motion graphics, sound design, and color grading.',
      cta: 'More About Me',
      focusLabels: [
        { k: 'FORMATS', v: 'Reels, Long-Form, Podcasts & Films' },
        { k: 'CRAFT', v: 'Editing, Motion, Sound & Color' },
        { k: 'EXPERIENCE', v: 'Abrq Digital · Al Wasq' },
      ],
    },
    projectsSection: {
      eyebrow: '02 / SELECTED WORK',
      heading: 'Real Editing. Real Variety.',
      subtitle:
        'Curated with real post-production, corporate films, commercials, medical content, color grading, and UI motion graphics leading the showcase.',
      viewAll: 'View Full Archive',
      viewCaseStudy: 'Open Case Study',
      reelsLabel: 'assets',
      reelSingular: 'asset',
      toolsLabel: 'tools',
      hoverPreview: 'Hover to preview',
      filters: {
        all: 'All Work',
        medical: 'Medical & Healthcare',
        commercial: 'Commercial & Advertising',
        automotive: 'Automotive',
        events: 'Events & Corporate',
        motion: 'Motion Graphics',
        social: 'Social Media',
        longform: 'Long-Form',
        grading: 'Color Grading',
      },
    },
    colorGradingSection: {
      eyebrow: 'COLOR GRADING SHOWCASE',
      heading: 'COLOR GRADING & VISUAL FINISHING',
      subtitle:
        'Color is more than a finishing touch. It shapes the mood, guides attention, and gives every frame its own visual identity.',
      note: 'Genuine Before / After breakdowns & DaVinci Resolve scopes — zero simulated sliders.',
    },
    servicesSection: {
      eyebrow: '03 / SERVICES',
      heading: 'Full-Range Video Production & Post.',
      subtitle:
        'Every video format requires its own editing approach — from punchy social reels to long-form narratives, podcasts, commercials, and cinematic finishing.',
      deliverablesLabel: 'WHAT’S INCLUDED',
      items: [
        {
          num: '01',
          title: 'Video Editing & Post-Production',
          description:
            'Structured storytelling, clean cuts, audio sync, and polished pacing tailored to the platform and audience.',
          deliverables: [
            'Short-form & Long-form editing',
            'YouTube & Social media videos',
            'Interviews & Event videos',
            'Story-driven editing',
            'Audio sync & Sound design',
            'Platform-ready final delivery',
          ],
          tag: 'PREMIERE PRO',
        },
        {
          num: '02',
          title: 'Podcast & Long-Form Editing',
          description:
            'Dialogue-first editing that preserves natural conversation flow while keeping viewers engaged across longer runtimes.',
          deliverables: [
            'Full podcast episode editing',
            'Multi-camera editing where applicable',
            'Dialogue-focused pacing',
            'Audio/video synchronization',
            'Long-form storytelling',
            'Short-form podcast highlights & clips',
          ],
          tag: 'PODCAST · LONG-FORM',
        },
        {
          num: '03',
          title: 'Cinematic, Documentary & Commercial Videos',
          description:
            'Atmosphere, narrative continuity, and persuasive visual direction for brand stories, events, and campaigns.',
          deliverables: [
            'Cinematic & Documentary storytelling',
            'Brand & Corporate films',
            'Commercial advertisements',
            'Promotional & Event films',
          ],
          tag: 'FILM · COMMERCIAL',
        },
        {
          num: '04',
          title: 'Motion Graphics & Animation',
          description:
            'Visual explanation, animated typography, and cohesive motion elements engineered to reinforce your message.',
          deliverables: [
            '2D Motion graphics',
            'Animated typography',
            'Explainer videos',
            'Compositing & Transitions',
            'Visual storytelling through movement',
          ],
          tag: 'AFTER EFFECTS',
        },
        {
          num: '05',
          title: 'Color Grading & Visual Finishing',
          description:
            'Mood creation, skin tone balance, and shot-to-shot consistency so every frame looks intentional and cohesive.',
          deliverables: [
            'Cinematic color grading',
            'Mood & look creation',
            'Visual consistency & shot matching',
            'Color correction & final polish',
          ],
          tag: 'DAVINCI RESOLVE',
        },
      ],
    },
    workflowSection: {
      eyebrow: '04 / HOW I WORK',
      heading: 'HOW I WORK',
      subtitle:
        'A clear, adaptable process shaped around whether you are producing a 15-second reel, a full podcast episode, or a brand film.',
      stepLabel: 'STEP',
      steps: [
        {
          num: '01',
          title: 'Discovery',
          description:
            'Understand the idea, audience, purpose, and project requirements.',
        },
        {
          num: '02',
          title: 'Creative Direction',
          description:
            'Define the visual style, storytelling approach, and creative direction.',
        },
        {
          num: '03',
          title: 'Production',
          description:
            'Edit, animate, refine, and develop the project according to its format.',
        },
        {
          num: '04',
          title: 'Final Delivery',
          description:
            'Review, finalize, and deliver the finished work.',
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
          role: 'Primary NLE, multicam, long-form & rhythmic editing',
        },
        {
          code: 'Ae',
          name: 'Adobe After Effects',
          level: 'Advanced',
          percent: 92,
          role: 'Motion graphics, compositing & animated typography',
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
    faqSection: {
      eyebrow: '07 / FAQ',
      heading: 'FREQUENTLY ASKED QUESTIONS',
      subtitle: 'Straight answers covering short-form, long-form, podcasts, motion, and starting a project.',
      items: [
        {
          q: 'What types of videos do you edit?',
          a: 'I edit short-form social reels, long-form YouTube videos, podcasts, commercial ads, corporate and event films, documentary-style stories, medical/educational content, and motion graphics explainers.',
        },
        {
          q: 'Do you edit long-form videos?',
          a: 'Yes. Long-form editing is a core part of my workflow — focusing on narrative structure, pacing, visual continuity, and viewer retention rather than quick flashy cuts.',
        },
        {
          q: 'Do you edit full podcast episodes?',
          a: 'Yes. I handle full podcast episode editing including clean dialogue flow, audio/video sync, multi-camera switching where applicable, and engaging visual framing.',
        },
        {
          q: 'Do you work on cinematic and documentary projects?',
          a: 'Yes. I enjoy narrative-driven cinematic and documentary editing where atmosphere, emotion, sound design, and color grading shape the viewing experience.',
        },
        {
          q: 'Can you turn long-form videos or podcasts into short clips?',
          a: 'Yes. I can extract high-impact moments from long-form videos or full podcast episodes and repurpose them into platform-ready vertical clips for Reels, TikTok, and Shorts.',
        },
        {
          q: 'Do you provide both video editing and motion graphics?',
          a: 'Yes. I combine editing with custom 2D motion graphics, animated typography, explainer visuals, transitions, and color grading in one cohesive workflow.',
        },
        {
          q: 'Do you work with clients remotely?',
          a: 'Yes. Projects can be handled completely remotely with clear briefs, organized asset sharing, structured review rounds, and final platform-ready exports.',
        },
        {
          q: 'How can I start a project with you?',
          a: 'Send a message through the contact form with a brief overview of your idea, video format, and target platform. From there we align on scope and next steps.',
        },
        {
          q: 'What information do you need before starting?',
          a: 'Sharing the project goal, target audience, format and aspect ratio, available raw footage or brand assets, and visual references helps kick things off smoothly.',
        },
      ],
    },
    contactSection: {
      eyebrow: '08 / LET’S COLLABORATE',
      heading: 'LET’S CREATE SOMETHING THAT MOVES.',
      subtitle:
        "Have a project in mind? Whether it's a short-form campaign, a long-form video, a podcast, or a cinematic story, let's turn your idea into a visual experience that connects, engages, and makes an impact.",
      ctaPrimary: 'Start a Project',
      ctaSecondary: 'View Selected Work',
    },
    footer: {
      statement:
        'Video Editor & Motion Graphics Designer crafting short-form, long-form, podcast, commercial, and cinematic visual stories.',
      navigation: 'Navigation',
      connect: 'Connect',
      phoneLabel: 'Phone',
      whatsappCta: 'Chat on WhatsApp',
      followMe: 'Follow Me',
      socialLabels: {
        instagram: 'Instagram',
        linkedin: 'LinkedIn',
        tiktok: 'TikTok',
        facebook: 'Facebook',
        whatsapp: 'WhatsApp',
      },
      domainLabel: 'Domain',
      rights: 'All rights reserved.',
      builtNote: 'Bilingual Portfolio · EN / AR',
      socialPending: '',
    },
    aboutPage: {
      eyebrow: 'ABOUT AHMED NAGDY',
      title: 'Every format has its own rhythm and visual language.',
      lead:
        'I am Ahmed Nagdy, a Video Editor and Motion Graphics Designer working across short-form social reels, long-form videos, podcasts, cinematic films, documentaries, commercials, and educational content.',
      philosophyEyebrow: 'EDITING PHILOSOPHY',
      philosophyTitle: 'Pacing, story, motion, sound, and color — each tuned to the purpose.',
      philosophyParagraphs: [
        'Short-form content needs strong hooks, fast pacing, and immediate clarity. Long-form and YouTube editing call for narrative structure, continuity, and retention. Podcasts thrive on natural conversation flow, clean dialogue, and thoughtful camera switching.',
        'Cinematic, documentary, and commercial films demand atmosphere, visual continuity, and intentional color grading. Whatever the format, I focus on the details that help each project carry its own identity and connect with its audience.',
      ],
      approachEyebrow: 'WORKING APPROACH',
      approachTitle: 'Built for brands, creators & production teams.',
      approachItems: [
        {
          title: 'Story & Clarity First',
          text: 'Every cut, title, and transition is chosen to guide attention and make the message effortless to follow.',
        },
        {
          title: 'Format-Aware Craft',
          text: 'I adapt pacing, sound design, typography, and grading to fit whether the video is a 20-second reel or a multi-minute film.',
        },
        {
          title: 'Organized Delivery',
          text: 'Clear creative direction, structured review rounds, and exports ready for the platforms where your audience watches.',
        },
      ],
      skillsTitle: 'Core Capabilities',
      skills: [
        'Short-Form Social Media Content',
        'Long-Form & YouTube Video Editing',
        'Podcast Editing & Highlights',
        'Cinematic & Documentary Editing',
        'Commercial & Brand Films',
        'Event Videos & Highlights',
        '2D Motion Graphics & Animation',
        'Color Grading & Visual Finishing',
        'Educational & Medical Content',
      ],
    },
    projectsPage: {
      eyebrow: 'PROJECT ARCHIVE',
      title: 'Selected Works & Campaigns',
      subtitle:
        'A curated archive spanning real event and corporate films, automotive commercials, medical series, color grading breakdowns, motion graphics, and social campaigns.',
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
      aiNote: 'AI-assisted visual',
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
        'Tell me about your campaign, long-form video, podcast, event film, or motion graphics project. I will respond with next steps and availability.',
      form: {
        name: 'Full Name',
        namePlaceholder: 'Your name',
        email: 'Email Address',
        emailPlaceholder: 'you@company.com',
        company: 'Company / Brand (Optional)',
        companyPlaceholder: 'Company or brand name',
        projectType: 'Project Type',
        projectTypes: [
          'Video Editing & Post-Production',
          'Podcast & Long-Form Editing',
          'Cinematic / Documentary / Commercial',
          'Social Media Reels Package',
          'Motion Graphics & Animation',
          'Color Grading & Finishing',
          'Other',
        ],
        message: 'Project Details',
        messagePlaceholder: 'Share scope, video format, target platform, and any references...',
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
      role: 'Video Editor & Motion Graphics Designer',
      shortRole: 'Video Editing · Motion Graphics · Color Grading',
      domain: 'ahmednagdy.online',
    },
    nav: {
      home: 'الرئيسية',
      about: 'عني',
      projects: 'الأعمال',
      services: 'الخدمات',
      colorGrading: 'تلوين الفيديو',
      howIWork: 'إزاي بشتغل',
      faq: 'الأسئلة الشائعة',
      contact: 'تواصل',
      startProject: 'ابدأ مشروعك',
      switchLang: 'English',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
    },
    preloader: {
      loading: 'بنجهّزلك التجربة',
      ready: 'جاهز',
    },
    hero: {
      eyebrow: 'AHMED NAGDY — VIDEO EDITOR & MOTION DESIGNER',
      headlineLine1: 'أهلًا، أنا أحمد نجدي 👋🏻',
      headlineLine2: 'أحوّل اللقطات إلى حكايات،',
      headlineLine3: 'والأفكار إلى مشاهد.',
      subtitle:
        'بالنسبة لي المونتاج مش مجرد ترتيب لقطات، والـ Motion Graphics مش مجرد حركة. بشتغل من الـ Reels والإعلانات، للفيديوهات الطويلة والـ Podcast والأفلام السينمائية والوثائقية — عشان كل مشروع يطلع بهويته الخاصة.',
      ctaPrimary: 'شوف أعمالي',
      ctaSecondary: 'خلينا نبدأ مشروعك',
      stats: {
        experienceValue: '+3',
        experienceLabel: 'سنين خبرة',
        videosValue: 'أكثر من 1,000',
        videosLabel: 'فيديو تم مونتاجه',
      },
      showreelLabel: 'SHOWREEL 2026',
      showreelTitle: 'مختارات من شغلي',
      watchReel: 'شاهد الـ Showreel',
      scrollHint: 'انزل عشان تشوف أعمالي',
      hudStatus: 'متاح لمشاريع جديدة',
      hudFormat: 'SHORT · LONG-FORM · PODCAST · FILM',
      hudDisciplines: 'EDITING / MOTION / COLOR / SOUND',
    },
    clientsSection: {
      eyebrow: 'شغلي مع براندات حقيقية',
      heading: 'علامات اشتغلت معها',
    },
    aboutSection: {
      eyebrow: '01 / عنّي',
      heading: 'كل نوع فيديو له إيقاعه وطريقته في الحكي.',
      body:
        'أنا أحمد، وبالنسبة لي المونتاج مش مجرد ترتيب لقطات، والـ Motion Graphics مش مجرد حركة. كل مشروع بيبدأ بفكرة، وتفصيلة صغيرة ممكن تغيّر طريقة وصولها للناس. بشتغل على أنواع مختلفة من الفيديوهات: من الـ Reels والإعلانات ومحتوى السوشيال ميديا، للفيديوهات الطويلة والـ Podcast والأفلام السينمائية والوثائقية. سواء المشروع محتاج إيقاع سريع يخطف الانتباه أو سرد بصري ياخد المشاهد في رحلة كاملة، بهتم بالتفاصيل في الصورة والحركة والصوت والـ Color Grading.',
      cta: 'اعرف أكتر عني',
      focusLabels: [
        { k: 'الأنواع', v: 'Reels، Long-Form، Podcast وأفلام' },
        { k: 'الأسلوب', v: 'Editing، Motion، Sound وColor Grading' },
        { k: 'الخبرة', v: 'Abrq Digital · Al Wasq' },
      ],
    },
    projectsSection: {
      eyebrow: '02 / أعمال مختارة',
      heading: 'مشاريع حقيقية وتنوّع في كل مجال.',
      subtitle:
        'الواجهة هنا بتركّز الأول على شغل المونتاج الحقيقي، أفلام الفعاليات والشركات، الإعلانات، المحتوى الطبي، الـ Color Grading، والـ Motion Graphics.',
      viewAll: 'شوف الأرشيف الكامل',
      viewCaseStudy: 'شوف تفاصيل المشروع',
      reelsLabel: 'مقاطع',
      reelSingular: 'مقطع',
      toolsLabel: 'أدوات',
      hoverPreview: 'مرّر الماوس للمعاينة',
      filters: {
        all: 'كل الأعمال',
        medical: 'طبي وصحي',
        commercial: 'تجاري وإعلانات',
        automotive: 'سيارات',
        events: 'فعاليات وشركات',
        motion: 'Motion Graphics',
        social: 'سوشيال ميديا',
        longform: 'فيديوهات طويلة',
        grading: 'تصحيح الألوان',
      },
    },
    colorGradingSection: {
      eyebrow: 'COLOR GRADING SHOWCASE',
      heading: 'تصحيح الألوان والمعالجة البصرية',
      subtitle:
        'الألوان مش مجرد لمسة أخيرة؛ هي اللي بتحدد إحساس المشهد، وتوجّه عين المشاهد، وتدي كل لقطة هويتها البصرية.',
      note: 'مقارنات حقيقية قبل / بعد مع قراءات DaVinci Resolve Scopes — من غير أي تعديل مصطنع.',
    },
    servicesSection: {
      eyebrow: '03 / الخدمات',
      heading: 'خدمات متكاملة لكل أنواع الفيديو.',
      subtitle:
        'مش نوع واحد من المحتوى — كل فورمات له أسلوب مونتاج وسرد وإيقاع خاص بيه عشان يوصل رسالته صح.',
      deliverablesLabel: 'اللي يشمله الشغل',
      items: [
        {
          num: '01',
          title: 'مونتاج الفيديو والمعالجة النهائية',
          description:
            'ترتيب الفكرة، ضبط الإيقاع، مزامنة الصوت، وتقفيل نضيف يناسب هدف الفيديو والمنصة اللي هينزل عليها.',
          deliverables: [
            'مونتاج الفيديوهات القصيرة والطويلة',
            'فيديوهات YouTube والسوشيال ميديا',
            'المقابلات وتغطية الفعاليات',
            'مونتاج مبني على القصة (Story-driven)',
            'مزامنة الصوت وSound Design',
            'تسليم نهائي جاهز للنشر',
          ],
          tag: 'PREMIERE PRO',
        },
        {
          num: '02',
          title: 'مونتاج البودكاست والفيديوهات الطويلة',
          description:
            'مونتاج بيحافظ على طبيعية الحوار وانسيابية الكلام، ويخلي المشاهد يكمّل الحلقة الطويلة من غير ملل.',
          deliverables: [
            'مونتاج حلقات Podcast كاملة',
            'تقطيع متعدد الكاميرات عند توفرها',
            'تركيز على وضوح الحوار والإيقاع',
            'مزامنة الصوت والصورة',
            'سرد بصري للمحتوى الطويل',
            'استخراج مقاطع قصيرة (Highlights & Clips)',
          ],
          tag: 'PODCAST · LONG-FORM',
        },
        {
          num: '03',
          title: 'الأفلام السينمائية والوثائقية والإعلانات',
          description:
            'أجواء سينمائية، ترابط بصري، وإخراج يخدم رسالة البراند في الإعلانات والأفلام التعريفية والتغطيات.',
          deliverables: [
            'مونتاج سينمائي وسرد وثائقي',
            'أفلام البراند والشركات',
            'الإعلانات التجارية والترويجية',
            'أفلام الفعاليات والمناسبات',
          ],
          tag: 'FILM · COMMERCIAL',
        },
        {
          num: '04',
          title: 'الموشن جرافيك والأنيميشن',
          description:
            'تبسيط الأفكار بالحركة، نصوص متحركة، ودمج بصري يعكس هوية مشروعك ويشد عين المشاهد.',
          deliverables: [
            '2D Motion Graphics',
            'تايبوجرافي حركي (Animated Typography)',
            'فيديوهات شرح (Explainer Videos)',
            'Compositing وانتقالات مخصصة',
            'سرد بصري بالحركة',
          ],
          tag: 'AFTER EFFECTS',
        },
        {
          num: '05',
          title: 'تصحيح الألوان والمعالجة البصرية',
          description:
            'بناء إحساس المشهد، تناسق ألوان اللقطات، وتوازن درجات البشرة عشان الفيديو يطلع متماسك واحترافي.',
          deliverables: [
            'Color Grading سينمائي',
            'بناء المود والـ Look البصري',
            'توحيد ألوان المشاهد (Visual Consistency)',
            'تصحيح الألوان والتقفيل النهائي',
          ],
          tag: 'DAVINCI RESOLVE',
        },
      ],
    },
    workflowSection: {
      eyebrow: '04 / طريقة الشغل',
      heading: 'إزاي بنشتغل مع بعض',
      subtitle:
        'خطوات مرنة وواضحة تناسب سواء مشروعك ريل سريع، حلقة Podcast كاملة، أو فيلم سينمائي للبراند.',
      stepLabel: 'خطوة',
      steps: [
        {
          num: '01',
          title: 'نفهم فكرتك',
          description:
            'نفهم هدف المشروع والجمهور والرسالة اللي عايز توصلها.',
        },
        {
          num: '02',
          title: 'نحدد الاتجاه الإبداعي',
          description:
            'نختار الأسلوب البصري وطريقة السرد المناسبة للمشروع.',
        },
        {
          num: '03',
          title: 'نبدأ التنفيذ',
          description:
            'نشتغل على المونتاج والحركة والصوت والألوان والتفاصيل.',
        },
        {
          num: '04',
          title: 'المراجعة والتسليم',
          description:
            'نراجع النتيجة ونجهز العمل للتسليم بالشكل المطلوب.',
        },
      ],
    },
    experienceSection: {
      eyebrow: '05 / الخبرة',
      heading: 'المشوار المهني',
      subtitle: 'شغل فعلي وتعاون مستمر مع شركات ووكالات تسويق.',
      present: 'مستمر',
      items: [
        {
          period: 'نوفمبر 2025 — مستمر',
          organization: 'Al Wasq (الوسق)',
          location: 'إنتاج تجاري ورقمي',
          summary:
            'شغال على مشاريع Video Editing وMotion Graphics مستمرة من نوفمبر 2025.',
          current: true,
        },
        {
          period: 'أغسطس 2024 — مستمر',
          organization: 'Abrq Digital Marketing (أبرق)',
          location: 'وكالة تسويق رقمي',
          summary:
            'إنتاج Reels للسوشيال ميديا، حملات فيديو إعلانية، وشغل Motion Graphics من أغسطس 2024.',
          current: true,
        },
      ],
    },
    toolkitSection: {
      eyebrow: '06 / الأدوات',
      heading: 'البرامج اللي بشتغل بيها',
      subtitle: 'الأدوات الأساسية اللي بعتمد عليها يومياً في المونتاج والحركة والتلوين.',
      tools: [
        {
          code: 'Pr',
          name: 'Adobe Premiere Pro',
          level: 'متقدم',
          percent: 94,
          role: 'المونتاج الأساسي، الطويل، المتعدد الكاميرات والإيقاع',
        },
        {
          code: 'Ae',
          name: 'Adobe After Effects',
          level: 'متقدم',
          percent: 92,
          role: 'Motion Graphics، الدمج والنصوص المتحركة',
        },
        {
          code: 'Ps',
          name: 'Adobe Photoshop',
          level: 'متقدم',
          percent: 88,
          role: 'تجهيز العناصر البصرية والأغلفة',
        },
        {
          code: 'Dr',
          name: 'DaVinci Resolve',
          level: 'متوسط إلى متقدم',
          percent: 78,
          role: 'Color Grading وموازنة ألوان المشاهد',
        },
        {
          code: 'Ai',
          name: 'Adobe Illustrator',
          level: 'متوسط',
          percent: 68,
          role: 'تجهيز الرسومات والأيقونات للتحريك',
        },
      ],
    },
    faqSection: {
      eyebrow: '07 / أسئلة بتتكرر',
      heading: 'الأسئلة الشائعة',
      subtitle: 'إجابات سريعة وواضحة عشان تعرف كل حاجة قبل ما نبدأ مع بعض.',
      items: [
        {
          q: 'إيه أنواع الفيديوهات اللي بتشتغل عليها؟',
          a: 'بشتغل على الـ Reels ومحتوى السوشيال ميديا، الفيديوهات الطويلة وYouTube، حلقات الـ Podcast، الإعلانات التجارية، أفلام الفعاليات والشركات، المحتوى السينمائي والوثائقي، الفيديوهات الطبية والتوعوية، والـ Motion Graphics.',
        },
        {
          q: 'بتشتغل على الفيديوهات الطويلة؟',
          a: 'أكيد، الفيديوهات الطويلة جزء أساسي من شغلي. هنا التركيز بيكون على بناء القصة والتسلسل والإيقاع عشان المشاهد يكمّل الفيديو بتركيز ومتعة.',
        },
        {
          q: 'تقدر تمنتج حلقات بودكاست كاملة؟',
          a: 'طبعاً. بشتغل على حلقات الـ Podcast كاملة: تنظيف وترتيب الحوار، مزامنة الصوت والصورة، التقطيع بين الكاميرات عند توفرها، وإخراج بصري مريح للعين.',
        },
        {
          q: 'بتشتغل على الأفلام السينمائية والوثائقية؟',
          a: 'إيوه، بحب جداً المشاريع السينمائية والوثائقية اللي فيها إحساس وقصة، وبنهتم فيها بالجو العام والصوت والترابط البصري والـ Color Grading.',
        },
        {
          q: 'ممكن تحوّل الفيديو الطويل أو البودكاست لمقاطع قصيرة؟',
          a: 'أكيد، بختار أقوى اللحظات والأفكار من الفيديو الطويل أو الحلقة الكاملة وأجهزها كمقاطع قصيرة جاهزة للنشر على Reels وTikTok وShorts.',
        },
        {
          q: 'بتقدم المونتاج والموشن جرافيك مع بعض؟',
          a: 'إيوه، بدمج بين Video Editing والـ Motion Graphics والـ Sound Design والـ Color Grading في مشروع واحد متناسق من البداية للتسليم.',
        },
        {
          q: 'ممكن نشتغل مع بعض عن بُعد؟',
          a: 'طبعاً، نقدر نشتغل عن بُعد بكل سلاسة بمجرد ما نتفق على الـ Brief والملفات، وبنتابع المراجعات لحد التسليم النهائي.',
        },
        {
          q: 'إزاي أبدأ مشروع معاك؟',
          a: 'ابعتلي من صفحة التواصل وحكيلي باختصار عن فكرتك ونوع الفيديو والمنصة اللي هينزل عليها. بعدها نتكلم ونحدد الخطوات الجاية مع بعض.',
        },
        {
          q: 'إيه المعلومات اللي محتاجها قبل ما نبدأ؟',
          a: 'مفيد تشاركني هدف الفيديو، الجمهور اللي بتخاطبه، الفورمات والمقاس المطلوب، اللقطات أو ملفات البراند المتاحة عندك، ولو في مراجع بصرية عاجباك بتساعدنا نوصل للشكل المناسب أسرع.',
        },
      ],
    },
    contactSection: {
      eyebrow: '08 / خلينا نتعاون',
      heading: 'لا أصنع مجرد فيديوهات، بل أصنع تجارب بصرية تحكي قصصًا.',
      subtitle:
        'عندك فكرة أو مشروع؟ سواء فيديو قصير، مشروع طويل، بودكاست، أو حكاية سينمائية، خلينا نتكلم ونشوف إزاي نحوله لتجربة بصرية مميزة.',
      ctaPrimary: 'خلينا نبدأ مشروعك',
      ctaSecondary: 'شوف أعمالي',
    },
    footer: {
      statement:
        'Video Editor & Motion Graphics Designer بشتغل على الـ Reels، الفيديوهات الطويلة، الـ Podcast، الإعلانات، والأفلام السينمائية.',
      navigation: 'التنقل',
      connect: 'التواصل',
      phoneLabel: 'الهاتف',
      whatsappCta: 'تواصل عبر واتساب',
      followMe: 'تابعني',
      socialLabels: {
        instagram: 'إنستجرام',
        linkedin: 'لينكدإن',
        tiktok: 'تيك توك',
        facebook: 'فيسبوك',
        whatsapp: 'واتساب',
      },
      domainLabel: 'الموقع',
      rights: 'جميع الحقوق محفوظة.',
      builtNote: 'بورتفوليو ثنائي اللغة · عربي / EN',
      socialPending: '',
    },
    aboutPage: {
      eyebrow: 'عن أحمد نجدي',
      title: 'كل مشروع له إيقاعه وحكايته وتفاصيله.',
      lead:
        'أنا أحمد، Video Editor وMotion Graphics Designer. بشتغل على الفيديوهات القصيرة والطويلة، الـ Podcast، الأفلام السينمائية والوثائقية، الإعلانات، ومحتوى السوشيال ميديا.',
      philosophyEyebrow: 'طريقتي في المونتاج',
      philosophyTitle: 'المونتاج مش مجرد ترتيب لقطات — هو فن توصيل الإحساس والفكرة.',
      philosophyParagraphs: [
        'الريلز ومحتوى السوشيال ميديا محتاج بداية قوية وإيقاع سريع يشد الانتباه من أول ثانية. الفيديوهات الطويلة وYouTube محتاجة سرد متماسك واستمرارية تخلي المشاهد يكمّل، والـ Podcast محتاج حوار طبيعي وتقطيع ذكي مريح للعين والأذن.',
        'أما الإعلانات والأفلام السينمائية والوثائقية فتركيزها على الأجواء، التفاصيل، الـ Sound Design، والـ Color Grading عشان تطلع الصورة متكاملة ولها شخصية خاصة بيها.',
      ],
      approachEyebrow: 'أسلوب الشغل',
      approachTitle: 'مناسب للبراندات وصنّاع المحتوى وفرق الإنتاج.',
      approachItems: [
        {
          title: 'القصة والوضوح أولاً',
          text: 'كل قطع وحركة وصوت بيتختار عشان يخدم الرسالة ويخلي المشاهد يتفاعل مع الفكرة.',
        },
        {
          title: 'أسلوب يناسب نوع الفيديو',
          text: 'بكيّف الإيقاع والموشن والتلوين حسب إذا كان المشروع ريل قصير، حلقة طويلة، أو فيلم تعريفي.',
        },
        {
          title: 'شغل مرتب وجاهز للنشر',
          text: 'تواصل واضح، مراجعات منظمة، وتصدير نهائي مظبوط على مقاسات كل منصة.',
        },
      ],
      skillsTitle: 'اللي بقدر أساعدك فيه',
      skills: [
        'محتوى السوشيال ميديا (Reels / TikTok / Shorts)',
        'مونتاج الفيديوهات الطويلة وYouTube',
        'مونتاج حلقات الـ Podcast والمقاطع القصيرة',
        'المونتاج السينمائي والوثائقي',
        'الإعلانات التجارية وأفلام البراند',
        'تغطية الفعاليات والـ Highlights',
        '2D Motion Graphics والأنيميشن',
        'Color Grading وتصحيح الألوان',
        'المحتوى الطبي والتوعوي',
      ],
    },
    projectsPage: {
      eyebrow: 'أرشيف الأعمال',
      title: 'مشاريع وحملات مختارة',
      subtitle:
        'مجموعة حقيقية بتضم أفلام الفعاليات والشركات، إعلانات السيارات، المحتوى الطبي، مقارنات Color Grading، Motion Graphics، ومحتوى السوشيال ميديا.',
      showing: 'معروض',
      of: 'من',
      projectsWord: 'مشاريع',
      empty: 'مفيش مشاريع في التصنيف ده حالياً.',
    },
    caseStudy: {
      backToProjects: 'ارجع للأعمال',
      client: 'العميل / البراند',
      industry: 'المجال',
      role: 'دوري في المشروع',
      year: 'السنة',
      format: 'المقاس الأساسي',
      overview: 'فكرة المشروع',
      creativeDirection: 'الاتجاه الإبداعي',
      process: 'خطوات التنفيذ',
      selectedVisuals: 'فيديوهات ومقاطع المشروع',
      selectClipHint: 'اختر أي مقطع تحت عشان يشتغل في المشغّل الرئيسي.',
      deliverables: 'المخرجات النهائية',
      tools: 'البرامج المستخدمة',
      relatedProjects: 'مشاريع قريبة من ده',
      highlightNote: 'مقتطف سريع للويب من فيديو أصلي أطول.',
      aiNote: 'بصريات مدعومة بالذكاء الاصطناعي',
      playVideo: 'شغّل الفيديو',
      pauseVideo: 'وقف مؤقت',
      muteVideo: 'اكتم الصوت',
      unmuteVideo: 'شغّل الصوت',
      fullscreen: 'ملء الشاشة',
    },
    contactPage: {
      eyebrow: 'تواصل معايا',
      title: 'خلينا نبدأ مشروعك',
      subtitle:
        'احكيلي عن مشروعك — سواء فيديو قصير، فيديو طويل، Podcast، برومو فعالية، أو Motion Graphics — وهرد عليك بالخطوات الجاية والتوافر.',
      form: {
        name: 'الاسم الكامل',
        namePlaceholder: 'اسمك',
        email: 'البريد الإلكتروني',
        emailPlaceholder: 'you@company.com',
        company: 'الشركة / البراند (اختياري)',
        companyPlaceholder: 'اسم الشركة أو البراند',
        projectType: 'نوع المشروع',
        projectTypes: [
          'مونتاج الفيديو والمعالجة النهائية',
          'مونتاج Podcast أو فيديو طويل',
          'فيلم سينمائي / وثائقي / إعلان',
          'باقة Reels للسوشيال ميديا',
          'Motion Graphics وأنيميشن',
          'Color Grading وتقفيل نهائي',
          'حاجة تانية',
        ],
        message: 'تفاصيل المشروع',
        messagePlaceholder: 'احكيلي عن الفكرة، نوع الفيديو، المنصة المستهدفة، وأي مراجع حابب تشاركها...',
        submit: 'ابعت الرسالة',
        sending: 'بيتبعت...',
        successTitle: 'الرسالة وصلت تمام',
        successBody: 'شكراً لتواصلك! رسالتك اتبعتت بنجاح وهرد عليك في أقرب وقت.',
        unconfiguredTitle: 'تفعيل الإرسال المباشر لسه محتاج إعداد',
        unconfiguredBody:
          'النموذج مربوط فعلاً بـ /api/contact وفيه تحقق كامل، بس مفاتيح الإرسال (RESEND_API_KEY و CONTACT_TO_EMAIL) لسه مش مضافة في متغيرات البيئة. تقدر تراجع docs/DEPLOYMENT.md عشان تفعّل الإرسال.',
        errorTitle: 'حصل مشكلة في الإرسال',
        errorGeneric: 'حصل خطأ بسيط أثناء الإرسال. راجع البيانات وجرّب تاني.',
        validationName: 'اكتب اسمك من فضلك (حرفين على الأقل).',
        validationEmail: 'اكتب بريد إلكتروني صحيح.',
        validationMessage: 'اكتب نبذة بسيطة عن المشروع (10 حروف على الأقل).',
      },
      infoTitle: 'معلومات سريعة',
      infoItems: [
        { label: 'الموقع', value: 'ahmednagdy.online' },
        { label: 'التوافر', value: 'متاح للفريلانس والتعاون مع الوكالات' },
        { label: 'اللغات', value: 'العربية والإنجليزية' },
      ],
      socialTitle: 'حسابات التواصل',
      socialNote: '',
    },
    notFound: {
      code: '404',
      title: 'الصفحة دي مش موجودة',
      description: 'يبدو إن اللقطة أو الصفحة اللي بتدور عليها مش موجودة على التايم لاين.',
      backHome: 'ارجع للرئيسية',
      viewProjects: 'شوف الأعمال',
    },
  },
} as const;

export function getDictionary(locale: Locale) {
  return TRANSLATIONS[locale];
}
