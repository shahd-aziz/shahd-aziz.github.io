---
title:
  en: Smart Home Model
  ar: مجسم منزل ذكي
direction: engineering
category:
  en: Electronics
  ar: إلكترونيات
status: completed
team: team
context:
  en: Electronics course
  ar: مقرر الإلكترونيات
order: 6
tools: [433 MHz RF, HT12E / HT12D, 555 timer, IRFZ44N MOSFET, Arduino Uno, Servo motor, IR sensor]
summary:
  en: A model house that combines a radio remote control, PWM dimming and an automatic door.
  ar: مجسم منزل يجمع تحكمًا لاسلكيًا عن بُعد، والتحكم بشدة الإضاءة بتقنية PWM، وبابًا آليًا.
whatItDoes:
  en:
    - A 433 MHz radio link with an HT12E encoder and HT12D decoder switches a fan and LEDs remotely.
    - A 555-timer PWM circuit driving a MOSFET adjusts LED brightness and fan speed.
    - An IR sensor and an Arduino open the door with a servo, then close it after a delay.
  ar:
    - وصلة لاسلكية بتردد 433 ميغاهرتز مع مُرمِّز HT12E ومفكِّك HT12D تشغّل مروحة ومصابيح LED عن بُعد.
    - دائرة PWM بمؤقت 555 تقود ترانزستور MOSFET لضبط شدة الإضاءة وسرعة المروحة.
    - حسّاس أشعة تحت حمراء مع Arduino يفتح الباب بمحرك سيرفو، ثم يغلقه بعد مهلة.
result:
  en: We fixed a weak radio signal by adding an antenna, and tuned the sensor sensitivity and the PWM range by hand.
  ar: عالجنا ضعف الإشارة اللاسلكية بإضافة هوائي، وضبطنا حساسية الحسّاس ومدى PWM يدويًا.
media:
  gallery: []
---
