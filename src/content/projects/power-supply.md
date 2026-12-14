---
title:
  en: AC-to-DC Power Supply (USB Phone Charger)
  ar: مزوّد طاقة من المتردد إلى المستمر (شاحن جوال)
direction: engineering
category:
  en: Electronics
  ar: إلكترونيات
status: completed
team: individual
context:
  en: Electric Circuits 1 course
  ar: مقرر الدوائر الكهربائية 1
order: 3
featured: true
tools: [Multisim, Transformer 220 V to 12 V, Bridge rectifier (1N4007), LM7805, Perfboard soldering]
summary:
  en: A phone charger built from first principles. I designed it by calculation, checked it in Multisim, then soldered it and tested it on a real phone.
  ar: شاحن جوال مبني من الأساس. صمّمته بالحسابات، وتحققت منه في Multisim، ثم لحّمته واختبرته على جوال حقيقي.
whatItDoes:
  en:
    - A transformer steps mains 220 V AC down to 12 V AC.
    - A four-diode bridge rectifies it, and a 1000 µF capacitor smooths the ripple (the calculated minimum was about 600 µF).
    - An LM7805 regulator holds the output at a steady 5 V on a USB socket, with an LED indicator.
  ar:
    - محوّل يخفض جهد الشبكة من 220 فولت متردد إلى 12 فولت متردد.
    - قنطرة من أربعة ثنائيات تقوّم التيار، ومكثف 1000 ميكروفاراد ينعّم التموّج (الحد الأدنى المحسوب كان نحو 600 ميكروفاراد).
    - منظّم LM7805 يثبّت الخرج على 5 فولت في منفذ USB، مع مؤشر LED.
result:
  en: The simulation gave a regulated output of about 5.0 V, and the soldered circuit charged a phone.
  ar: أعطت المحاكاة خرجًا منظمًا بنحو 5.0 فولت، وشحنت الدائرة الملحومة جوالًا فعليًا.
media:
  gallery: []
---
