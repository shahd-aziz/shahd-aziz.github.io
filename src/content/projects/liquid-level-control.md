---
title:
  en: Liquid Level Control System
  ar: نظام التحكم بمستوى السائل
direction: engineering
category:
  en: Control systems
  ar: أنظمة التحكم
status: completed
team: team
context:
  en: Industrial Measurement course (3rd year)
  ar: مقرر القياسات الصناعية (السنة الثالثة)
order: 4
tools: [Arduino Uno, HC-SR04, L298 driver, DC pump, Simulink, Proteus]
summary:
  en: A closed-loop water-level controller. An ultrasonic sensor measures the level, and a Simulink model switches the pump on and off to hold a setpoint.
  ar: نظام تحكم مغلق لمستوى الماء. يقيس حسّاس فوق صوتي المستوى، ويشغّل نموذج Simulink المضخة ويطفئها للحفاظ على قيمة مستهدفة.
whatItDoes:
  en:
    - Calculates the level as tank height minus the distance measured from the top of the tank.
    - Uses on/off control. The pump runs while the level is at or below the setpoint.
    - Runs directly on the Arduino through the Simulink Arduino Support Package; the full circuit was also simulated in Proteus.
  ar:
    - يحسب المستوى بطرح المسافة المقيسة من أعلى الخزان من ارتفاع الخزان.
    - يستخدم تحكم التشغيل والإطفاء، فتعمل المضخة ما دام المستوى عند القيمة المستهدفة أو أقل.
    - يعمل مباشرة على Arduino عبر حزمة دعم Arduino في Simulink، وحُوكيت الدائرة كاملة في Proteus أيضًا.
result:
  en: The level held around the setpoint with small oscillations, which is expected from on/off control. Hysteresis or PID control are the natural next steps.
  ar: حافظ المستوى على قيمته حول الهدف مع تذبذب بسيط، وهو أمر متوقع في تحكم التشغيل والإطفاء. والخطوة التالية الطبيعية هي إضافة هامش تخلّف (Hysteresis) أو تحكم PID.
media:
  gallery: []
---
