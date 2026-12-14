// All interface text (menus, buttons, labels) in both languages.
// Page content lives in src/content/ — this file is only for the "chrome" around it.

export const languages = {
  en: 'English',
  ar: 'العربية',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'site.title': 'Shahd Aziz',
    'site.description':
      'Mechatronics engineering student building circuits, machines and websites. Engineering projects, web development and services.',
    'skip': 'Skip to content',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.engineering': 'Engineering',
    'nav.web': 'Web',
    'nav.skills': 'Skills',
    'nav.certificates': 'Certificates',
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'nav.close': 'Close',
    'lang.switch': 'العربية',
    'lang.switchLabel': 'Read this page in Arabic',

    'home.eyebrow': 'Mechatronics engineering student · Web developer',
    'home.tagline': 'I build circuits, machines and websites, and I like the places where they meet.',
    'home.intro':
      'I study mechatronics engineering at Sana’a University. So far I’ve built a phone charger from a bare transformer, a floor-cleaning robot, a PLC-controlled filling line and a maintenance app for factories.',
    'home.doors.label': 'Two directions',
    'home.doors.eng.title': 'Engineering projects',
    'home.doors.eng.text': 'Electronics, embedded systems, PLC automation and mechanical design.',
    'home.doors.web.title': 'Web development',
    'home.doors.web.text': 'Websites and web apps built with modern tools and AI-assisted development.',
    'home.selected': 'Selected work',
    'home.allEng': 'All engineering projects',
    'home.cta.title': 'Let’s work together',
    'home.cta.text':
      'I take on website projects and small electronics builds alongside my studies.',
    'home.cta.button': 'See services',

    'cta.title': 'Let’s work together',
    'cta.text': 'Tell me what you want to build, and I’ll reply by email.',
    'cta.button': 'Email me',

    'project.status.completed': 'Completed',
    'project.status.simulation': 'Simulation',
    'project.status.prototype': 'Working prototype',
    'project.status.in-progress': 'In progress',
    'project.team.individual': 'Individual project',
    'project.team.team': 'Team project',
    'project.tools': 'Tools',
    'project.whatItDoes': 'What it does',
    'project.result': 'Result',
    'project.credit': 'Credit',
    'project.context': 'Context',
    'project.year': 'Year',
    'project.gallery': 'Gallery',
    'project.mediaSoon': 'Photos and video for this project will be added soon.',
    'project.view': 'View project',
    'project.visit': 'Open the app',
    'project.back.engineering': 'All engineering projects',
    'project.back.web': 'All web projects',
    'project.next': 'Next project',

    'page.engineering.label': 'Hardware, control and automation',
    'page.engineering.title': 'Engineering projects',
    'page.engineering.intro':
      'Electronics, embedded systems, PLC automation and mechanical design. Most of these come from university courses, and many were team projects.',
    'page.web.label': 'Websites and web apps',
    'page.web.title': 'Web development',
    'page.web.intro':
      'I design and build for the web with modern tools and AI-assisted development. This section is new, and it will grow as I finish more work.',
    'page.skills.label': 'Toolkit',
    'page.skills.title': 'Skills and tools',
    'page.skills.intro': 'Each group links to the projects where I actually used it.',
    'page.skills.usedIn': 'Used in',
    'page.certificates.label': 'Learning',
    'page.certificates.title': 'Certificates and courses',
    'page.certificates.intro': 'Courses I’ve completed alongside my degree.',
    'page.services.label': 'Work with me',
    'page.services.title': 'Services',
    'page.services.intro':
      'I take on a small number of projects alongside my studies. Tell me what you have in mind and I’ll tell you honestly whether I’m the right fit.',
    'page.services.includes': 'What’s included',
    'page.contact.label': 'Say hello',
    'page.contact.title': 'Contact',
    'page.contact.intro': 'The fastest way to reach me is email. I usually reply within a few days.',

    'footer.made': 'Designed and built by Shahd Aziz with Astro.',
    'footer.links': 'Find me online',

    'notFound.title': 'Page not found',
    'notFound.text': 'This page doesn’t exist, or it moved.',
    'notFound.home': 'Back to home',
  },
  ar: {
    'site.title': 'شهد عزيز',
    'site.description':
      'طالبة هندسة ميكاترونكس، أبني دوائر وآلات ومواقع. مشاريع هندسية وتطوير ويب وخدمات.',
    'skip': 'انتقل إلى المحتوى',
    'nav.home': 'الرئيسية',
    'nav.about': 'نبذة',
    'nav.engineering': 'الهندسة',
    'nav.web': 'الويب',
    'nav.skills': 'المهارات',
    'nav.certificates': 'الشهادات',
    'nav.services': 'الخدمات',
    'nav.contact': 'تواصل',
    'nav.menu': 'القائمة',
    'nav.close': 'إغلاق',
    'lang.switch': 'English',
    'lang.switchLabel': 'Read this page in English',

    'home.eyebrow': 'طالبة هندسة ميكاترونكس · مطوّرة مواقع',
    'home.tagline': 'أبني دوائر وآلات ومواقع، ويستهويني المكان الذي تلتقي فيه.',
    'home.intro':
      'أدرس هندسة الميكاترونكس في جامعة صنعاء. بنيتُ حتى الآن شاحن جوال من محوّل كهربائي، وروبوتًا لتنظيف الأرضيات، وخط تعبئة يتحكم به PLC، وتطبيقًا لإدارة الصيانة في المصانع.',
    'home.doors.label': 'اتجاهان',
    'home.doors.eng.title': 'المشاريع الهندسية',
    'home.doors.eng.text': 'إلكترونيات، وأنظمة مدمجة، وأتمتة بـ PLC، وتصميم ميكانيكي.',
    'home.doors.web.title': 'تطوير الويب',
    'home.doors.web.text': 'مواقع وتطبيقات ويب بأدوات حديثة وبمساعدة الذكاء الاصطناعي.',
    'home.selected': 'أعمال مختارة',
    'home.allEng': 'كل المشاريع الهندسية',
    'home.cta.title': 'لنعمل معًا',
    'home.cta.text': 'أستقبل مشاريع المواقع ومشاريع الإلكترونيات الصغيرة إلى جانب دراستي.',
    'home.cta.button': 'الخدمات',

    'cta.title': 'لنعمل معًا',
    'cta.text': 'أخبرني بما تريد بناءه، وسأرد عليك عبر البريد.',
    'cta.button': 'راسلني',

    'project.status.completed': 'مكتمل',
    'project.status.simulation': 'محاكاة',
    'project.status.prototype': 'نموذج يعمل',
    'project.status.in-progress': 'قيد التطوير',
    'project.team.individual': 'مشروع فردي',
    'project.team.team': 'مشروع جماعي',
    'project.tools': 'الأدوات',
    'project.whatItDoes': 'ماذا يفعل',
    'project.result': 'النتيجة',
    'project.credit': 'المصدر',
    'project.context': 'السياق',
    'project.year': 'السنة',
    'project.gallery': 'الصور',
    'project.mediaSoon': 'ستُضاف صور وفيديو هذا المشروع قريبًا.',
    'project.view': 'عرض المشروع',
    'project.visit': 'افتح التطبيق',
    'project.back.engineering': 'كل المشاريع الهندسية',
    'project.back.web': 'كل مشاريع الويب',
    'project.next': 'المشروع التالي',

    'page.engineering.label': 'عتاد وتحكم وأتمتة',
    'page.engineering.title': 'المشاريع الهندسية',
    'page.engineering.intro':
      'إلكترونيات، وأنظمة مدمجة، وأتمتة بـ PLC، وتصميم ميكانيكي. معظمها من مقررات الجامعة، وكثير منها مشاريع جماعية.',
    'page.web.label': 'مواقع وتطبيقات ويب',
    'page.web.title': 'تطوير الويب',
    'page.web.intro':
      'أصمم وأطوّر للويب بأدوات حديثة وبمساعدة الذكاء الاصطناعي. هذا القسم جديد، وسيكبر كلما أنهيت أعمالًا أخرى.',
    'page.skills.label': 'الأدوات',
    'page.skills.title': 'المهارات والأدوات',
    'page.skills.intro': 'كل مجموعة مرتبطة بالمشاريع التي استخدمتها فيها فعلًا.',
    'page.skills.usedIn': 'استُخدمت في',
    'page.certificates.label': 'التعلّم',
    'page.certificates.title': 'الشهادات والدورات',
    'page.certificates.intro': 'دورات أكملتها إلى جانب دراستي الجامعية.',
    'page.services.label': 'لنعمل معًا',
    'page.services.title': 'الخدمات',
    'page.services.intro':
      'أستقبل عددًا محدودًا من المشاريع إلى جانب دراستي. أخبرني بفكرتك، وسأقول لك بصراحة إن كنت مناسبة لها.',
    'page.services.includes': 'ماذا يشمل',
    'page.contact.label': 'مرحبًا',
    'page.contact.title': 'تواصل معي',
    'page.contact.intro': 'أسرع طريقة للتواصل معي هي البريد الإلكتروني، وعادةً أرد خلال أيام قليلة.',

    'footer.made': 'صمّمته وبنته شهد عزيز باستخدام Astro.',
    'footer.links': 'تجدني على',

    'notFound.title': 'الصفحة غير موجودة',
    'notFound.text': 'هذه الصفحة غير موجودة، أو نُقلت.',
    'notFound.home': 'العودة للرئيسية',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Text direction for a language. */
export const dirOf = (lang: Lang) => (lang === 'ar' ? 'rtl' : 'ltr');

/** Build a URL for a page in a given language. `path` is the English path, e.g. "/about". */
export function localizePath(path: string, lang: Lang): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path === '/' ? '' : path.replace(/\/$/, '');
  const prefix = lang === defaultLang ? '' : `/${lang}`;
  return `${base}${prefix}${clean}/`.replace(/\/{2,}/g, '/');
}

/** Pick the right language from a bilingual field like { en: '...', ar: '...' }. */
export function pick<T>(value: { en: T; ar: T }, lang: Lang): T {
  return value[lang];
}
