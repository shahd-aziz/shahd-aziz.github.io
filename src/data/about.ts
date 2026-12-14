// Text for the About page. Edit the sentences here; the page layout stays the same.

export const about = {
  title: { en: 'About', ar: 'نبذة عني' },
  lead: {
    en: 'I’m Shahd, a fourth-year mechatronics engineering student at Sana’a University, graduating in 2027.',
    ar: 'أنا شهد، طالبة في السنة الرابعة بقسم هندسة الميكاترونكس في جامعة صنعاء، ومن المتوقع أن أتخرج عام 2027.',
  },
  paragraphs: {
    en: [
      'I like knowing how things work at the level of the circuit. My first projects were about exactly that: a power supply that turns 220 V AC into a steady 5 V for charging a phone, a home-security system built only from logic gates and flip-flops, and a smart-home model with a radio link and an automatic door.',
      'Later projects added control and code: a water tank that keeps its own level, a cleaning robot that avoids obstacles on its own, a hydraulic excavator driven by PLC logic, and a PLC program that runs a simulated filling and packaging line.',
      'Web development started as a tool and became a second direction. Using modern platforms and AI-assisted development, I built a maintenance-management app for factories. It brings the engineering side and the software side together in one product. I now design and build websites as well.',
      'I also share short Arabic explainers about Arduino and ESP32 on Instagram, for people starting out in electronics.',
      'Most of my engineering work so far comes from university courses and team projects. I’m open to small website projects, electronics prototypes, and helping other students understand their projects.',
    ],
    ar: [
      'أحب أن أفهم كيف تعمل الأشياء على مستوى الدائرة. مشاريعي الأولى كانت عن هذا تحديدًا: مزوّد طاقة يحوّل 220 فولت متردد إلى 5 فولت ثابتة لشحن الجوال، ونظام أمان منزلي مبني بالكامل من البوابات المنطقية والقلّابات، ومجسم لمنزل ذكي فيه اتصال لاسلكي وباب آلي.',
      'ثم أضافت المشاريع اللاحقة التحكم والبرمجة: خزان ماء يحافظ على مستواه تلقائيًا، وروبوت تنظيف يتفادى العوائق وحده، وحفّار هيدروليكي تتحكم به منطقيات PLC، وبرنامج PLC يشغّل خط تعبئة وتغليف في بيئة محاكاة.',
      'بدأ تطوير الويب عندي كأداة، ثم صار اتجاهًا ثانيًا. باستخدام منصات حديثة والتطوير بمساعدة الذكاء الاصطناعي، بنيتُ تطبيقًا لإدارة الصيانة في المصانع، يجمع الجانب الهندسي والبرمجي في منتج واحد. وأصمم اليوم المواقع وأطوّرها أيضًا.',
      'وأشارك على إنستغرام شروحات قصيرة بالعربية عن Arduino وESP32 للمبتدئين في الإلكترونيات.',
      'معظم أعمالي الهندسية حتى الآن من مقررات الجامعة ومشاريع جماعية. وأنا منفتحة على مشاريع المواقع الصغيرة، والنماذج الأولية الإلكترونية، ومساعدة الطلاب على فهم مشاريعهم.',
    ],
  },
  facts: [
    {
      label: { en: 'Education', ar: 'الدراسة' },
      value: {
        en: 'B.Sc. Mechatronics Engineering, Sana’a University. Expected 2027. Cumulative GPA 88% (years 1–3).',
        ar: 'بكالوريوس هندسة الميكاترونكس، جامعة صنعاء. التخرج المتوقع 2027. المعدل التراكمي 88% (السنوات 1–3).',
      },
    },
    {
      label: { en: 'Volunteering', ar: 'التطوع' },
      value: {
        en: 'Scientific committee member for my mechatronics class for three years.',
        ar: 'عضوة في اللجنة العلمية لدفعة الميكاترونكس لمدة ثلاث سنوات.',
      },
    },
    {
      label: { en: 'Languages', ar: 'اللغات' },
      value: { en: 'Arabic (native) · English (very good)', ar: 'العربية (لغة أم) · الإنجليزية (جيد جدًا)' },
    },
    {
      label: { en: 'Sharing', ar: 'المشاركة' },
      value: {
        en: 'Arabic electronics explainers on Instagram, @shahd.tech',
        ar: 'شروحات إلكترونيات بالعربية على إنستغرام، ‎@shahd.tech',
      },
    },
  ],
} as const;
