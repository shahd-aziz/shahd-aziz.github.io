---
title:
  en: Smart Floor Cleaning Robot
  ar: روبوت تنظيف الأرضيات الذكي
direction: engineering
category:
  en: Embedded systems and robotics
  ar: أنظمة مدمجة وروبوتات
status: completed
team: team
context:
  en: Developed over two courses, Signals and Systems and Embedded Systems
  ar: "طُوّر عبر مقررين: الإشارات والأنظمة، والأنظمة المدمجة"
order: 2
featured: true
tools: [ESP32, Arduino Uno, Ultrasonic sensors, IR sensor, L298N, LM2596, MATLAB GUIDE, Proteus, C/C++]
summary:
  en: An autonomous floor-cleaning robot with sweeping brushes and suction that senses obstacles with three ultrasonic sensors. Its second version was rebuilt around an ESP32.
  ar: روبوت ذاتي الحركة لتنظيف الأرضيات بفرشاة وشفط، يستشعر العوائق بثلاثة حساسات فوق صوتية، وأُعيد بناؤه حول ESP32 في نسخته الثانية.
whatItDoes:
  en:
    - Reads three ultrasonic sensors (front, left and right) one after another to avoid interference between them.
    - Decides whether the path is clear and drives forward or turns away from obstacles while it keeps cleaning.
    - Sweeps with brush motors and uses a fan for suction.
    - Runs from a 12 V battery, with a buck converter supplying the controller.
    - The first version, on Arduino, included an IR safety sensor and a MATLAB GUIDE interface for viewing the ultrasonic readings.
  ar:
    - يقرأ ثلاثة حساسات فوق صوتية (أمام ويمين ويسار) واحدًا تلو الآخر لتجنّب التداخل بينها.
    - يقرر إن كان الطريق خاليًا، فيتقدم أو ينعطف بعيدًا عن العوائق وهو مستمر في التنظيف.
    - ينظف بمحركات الفرش ويستخدم مروحة للشفط.
    - يعمل ببطارية 12 فولت، مع محوّل خافض يغذّي المتحكم.
    - النسخة الأولى على Arduino كان فيها حسّاس أمان بالأشعة تحت الحمراء، وواجهة MATLAB GUIDE لعرض قراءات الحساسات فوق الصوتية.
media:
  gallery: []
---
