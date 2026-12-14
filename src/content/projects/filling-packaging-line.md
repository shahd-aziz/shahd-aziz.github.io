---
title:
  en: Automated Liquid Filling and Packaging Line
  ar: خط آلي لتعبئة السوائل وتغليفها
direction: engineering
category:
  en: Industrial automation
  ar: أتمتة صناعية
status: simulation
team: team
year: 2026
context:
  en: Final project, PLC course (7th semester)
  ar: المشروع النهائي لمقرر PLC (الفصل السابع)
order: 1
featured: true
tools: [Siemens S7-1200, TIA Portal V17, Ladder Logic, S7-PLCSIM, NetToPLCSIM, Factory I/O]
summary:
  en: A PLC-controlled production line, simulated in Factory I/O, that fills, caps, inspects and sorts containers.
  ar: خط إنتاج يتحكم به PLC ومحاكى في Factory I/O، يملأ العبوات ويغلقها ويفحصها ويفرزها.
whatItDoes:
  en:
    - Start, stop and emergency stop through a self-holding master run circuit.
    - Conveyor speed follows an analog potentiometer signal instead of simple on/off control.
    - A sensor stops each container under the tank and the valve fills it for a timed 5 seconds; an analog level meter refills the tank automatically.
    - A pneumatic pusher caps the container, moving only when its limit switches confirm it is safe to.
    - A vision sensor sorts products by colour and a second pusher diverts rejected products to a reject conveyor.
    - Counters track total and accepted products and show them on digital displays.
  ar:
    - تشغيل وإيقاف وإيقاف طوارئ عبر دائرة تشغيل رئيسية ذاتية الإمساك.
    - سرعة السير تتبع إشارة تناظرية من مقاومة متغيرة، بدلًا من التشغيل والإطفاء فقط.
    - حسّاس يوقف كل عبوة تحت الخزان ويملؤها الصمام لمدة 5 ثوانٍ، ومقياس مستوى تناظري يعيد ملء الخزان تلقائيًا.
    - مكبس هوائي يغلق العبوة، ولا يتحرك إلا عندما تؤكد مفاتيح النهاية أن الحركة آمنة.
    - حسّاس رؤية يفرز المنتجات حسب اللون، ومكبس ثانٍ يحوّل المرفوض إلى سير الرفض.
    - عدّادات تحصي إجمالي المنتجات والمقبول منها وتعرضها على شاشات رقمية.
result:
  en: All eight test cases passed in simulation. Along the way we fixed double counting (one product counted on several PLC scans) with F_TRIG edge detection.
  ar: نجحت حالات الاختبار الثماني كلها في المحاكاة. وخلال العمل عالجنا مشكلة العدّ المزدوج (عدّ المنتج الواحد في أكثر من دورة مسح) باستخدام كشف الحافة F_TRIG.
media:
  gallery: []
---
