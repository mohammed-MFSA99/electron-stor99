import type { Preset } from "@/types/elektron";

export const fallbackPresets: Preset[] = [
  {
    id: "esp32-weather-station",
    title: "محطة طقس مكتبية",
    prompt: "أريد عرض حرارة الغرفة ورطوبتها.",
    level: "مبتدئ",
    summary: "يقرأ ESP32 حساس DHT22 كل ثانيتين ويعرض القيم على OLED.",
    items: [
      {
        product_id: "esp32-devkit-v1",
        quantity: 1,
        role: "قراءة الحساس"
      },
      {
        product_id: "dht22-sensor",
        quantity: 1,
        role: "قياس الحرارة والرطوبة"
      },
      {
        product_id: "oled-096-i2c",
        quantity: 1,
        role: "عرض القراءات"
      },
      {
        product_id: "resistor-kit-220-10k",
        quantity: 1,
        role: "استخدام مقاومة واحدة بقيمة 10 kΩ لسحب البيانات"
      }
    ],
    special_items: [
      {
        name: "لوحة تجارب وأسلاك توصيل",
        reason: "ملحقات خارج الكتالوج لتجميع الدائرة."
      },
      {
        name: "كابل بيانات Micro-USB",
        reason: "يلزم لبرمجة اللوحة وتغذيتها من الحاسوب."
      }
    ],
    wiring_map: [
      {
        from_part: "esp32-devkit-v1",
        from_pin: "3V3",
        to_part: "dht22-sensor",
        to_pin: "1 (VCC)"
      },
      {
        from_part: "esp32-devkit-v1",
        from_pin: "GPIO27",
        to_part: "dht22-sensor",
        to_pin: "2 (DATA)"
      },
      {
        from_part: "esp32-devkit-v1",
        from_pin: "GND",
        to_part: "dht22-sensor",
        to_pin: "4 (GND)"
      },
      {
        from_part: "esp32-devkit-v1",
        from_pin: "3V3",
        to_part: "resistor-kit-220-10k",
        to_pin: "A",
        note: "طرف مقاومة 10 kΩ المختارة"
      },
      {
        from_part: "resistor-kit-220-10k",
        from_pin: "B",
        to_part: "dht22-sensor",
        to_pin: "2 (DATA)",
        note: "الطرف الآخر للمقاومة نفسها"
      },
      {
        from_part: "esp32-devkit-v1",
        from_pin: "3V3",
        to_part: "oled-096-i2c",
        to_pin: "VCC"
      },
      {
        from_part: "esp32-devkit-v1",
        from_pin: "GND",
        to_part: "oled-096-i2c",
        to_pin: "GND"
      },
      {
        from_part: "esp32-devkit-v1",
        from_pin: "GPIO21",
        to_part: "oled-096-i2c",
        to_pin: "SDA"
      },
      {
        from_part: "esp32-devkit-v1",
        from_pin: "GPIO22",
        to_part: "oled-096-i2c",
        to_pin: "SCL"
      }
    ],
    safety_warning: "افصل USB أثناء التركيب. مع مواجهة شبكة الحساس لك والأرجل لأسفل يبدأ العد من اليسار. اترك الطرف الثالث فارغًا وغذِّ الدائرة من 3.3 V."
  },
  {
    id: "soil-moisture-monitor",
    title: "مؤشر حاجة التربة إلى الري",
    prompt: "أريد معرفة متى تحتاج النبتة إلى الري.",
    level: "مبتدئ",
    summary: "يقيس المجس رطوبة التربة ويعرض تنبيهًا على الشاشة عند بلوغ عتبة الجفاف بعد المعايرة.",
    items: [
      {
        product_id: "esp32-devkit-v1",
        quantity: 1,
        role: "قراءة المدخل التناظري"
      },
      {
        product_id: "soil-moisture-sen0193",
        quantity: 1,
        role: "قياس رطوبة التربة"
      },
      {
        product_id: "oled-096-i2c",
        quantity: 1,
        role: "عرض حالة الري"
      }
    ],
    special_items: [
      {
        name: "لوحة تجارب وأسلاك توصيل",
        reason: "ملحقات خارج الكتالوج لتجميع الدائرة."
      },
      {
        name: "كابل بيانات Micro-USB",
        reason: "يلزم لبرمجة اللوحة وتغذيتها من الحاسوب."
      }
    ],
    wiring_map: [
      {
        from_part: "esp32-devkit-v1",
        from_pin: "3V3",
        to_part: "soil-moisture-sen0193",
        to_pin: "VCC"
      },
      {
        from_part: "esp32-devkit-v1",
        from_pin: "GND",
        to_part: "soil-moisture-sen0193",
        to_pin: "GND"
      },
      {
        from_part: "soil-moisture-sen0193",
        from_pin: "AOUT",
        to_part: "esp32-devkit-v1",
        to_pin: "GPIO34",
        note: "مدخل ADC1؛ عاير قراءتي الجفاف والرطوبة."
      },
      {
        from_part: "esp32-devkit-v1",
        from_pin: "3V3",
        to_part: "oled-096-i2c",
        to_pin: "VCC"
      },
      {
        from_part: "esp32-devkit-v1",
        from_pin: "GND",
        to_part: "oled-096-i2c",
        to_pin: "GND"
      },
      {
        from_part: "esp32-devkit-v1",
        from_pin: "GPIO21",
        to_part: "oled-096-i2c",
        to_pin: "SDA"
      },
      {
        from_part: "esp32-devkit-v1",
        from_pin: "GPIO22",
        to_part: "oled-096-i2c",
        to_pin: "SCL"
      }
    ],
    safety_warning: "اترك إلكترونيات المجس واللوحة جافة. هذه الحزمة تعرض تنبيهًا للري اليدوي."
  },
  {
    id: "ultrasonic-proximity-alert",
    title: "إنذار اقتراب ضوئي",
    prompt: "أريد إشارة ضوئية عند اقتراب جسم من الحساس.",
    level: "مبتدئ",
    summary: "يقيس Uno زمن الصدى ويضيء المؤشر المدمج على D13 عندما تقل المسافة عن العتبة المحددة.",
    items: [
      {
        product_id: "arduino-uno-r3",
        quantity: 1,
        role: "حساب المسافة وتشغيل المؤشر المدمج"
      },
      {
        product_id: "hc-sr04",
        quantity: 1,
        role: "إرسال النبضة وقياس الصدى"
      }
    ],
    special_items: [
      {
        name: "لوحة تجارب وأسلاك توصيل",
        reason: "ملحقات خارج الكتالوج لتجميع الدائرة."
      },
      {
        name: "كابل بيانات USB-B",
        reason: "يلزم لبرمجة اللوحة وتغذيتها من الحاسوب."
      }
    ],
    wiring_map: [
      {
        from_part: "arduino-uno-r3",
        from_pin: "5V",
        to_part: "hc-sr04",
        to_pin: "VCC"
      },
      {
        from_part: "arduino-uno-r3",
        from_pin: "GND",
        to_part: "hc-sr04",
        to_pin: "GND"
      },
      {
        from_part: "arduino-uno-r3",
        from_pin: "D9",
        to_part: "hc-sr04",
        to_pin: "TRIG"
      },
      {
        from_part: "hc-sr04",
        from_pin: "ECHO",
        to_part: "arduino-uno-r3",
        to_pin: "D10"
      }
    ],
    safety_warning: "هذه الخريطة للوحة Uno R3 بمنطق 5 V. افصل USB قبل التوصيل ولا تنقل خط ECHO مباشرة إلى مدخل ESP32."
  }
];
