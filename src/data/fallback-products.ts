import type { Product } from "@/types/elektron";

export const fallbackProducts: Product[] = [
  {
    id: "arduino-uno-r3",
    name: "Arduino Uno R3",
    slug: "arduino-uno-r3",
    category: "لوحات تحكم",
    price_usd: 24.5,
    specs: {
      voltage: "منطق 5 V",
      interface: "USB-B، UART، I²C، SPI",
      type: "لوحة ATmega328P",
      extra_detail: "ساعة 16 MHz"
    },
    safety_note: "افصل USB قبل تغيير الأسلاك وتجنب قصر 5V مع GND.",
    image_url: "/products/arduino-uno-r3.png",
    in_stock: true,
    rating: 4.8
  },
  {
    id: "esp32-devkit-v1",
    name: "لوحة ESP32 DevKit V1",
    slug: "esp32-devkit-v1",
    category: "لوحات تحكم",
    price_usd: 8.5,
    specs: {
      voltage: "منطق 3.3 V",
      interface: "Micro-USB، Wi-Fi، BLE",
      type: "لوحة ESP32-WROOM-32",
      extra_detail: "نسخة DOIT ذات 30 طرفًا"
    },
    safety_note: "لا توصل إشارة 5 V بأي مدخل GPIO.",
    image_url: "/products/esp32-devkit-v1.png",
    in_stock: true,
    rating: 4.7
  },
  {
    id: "raspberry-pi-pico",
    name: "لوحة Raspberry Pi Pico",
    slug: "raspberry-pi-pico",
    category: "لوحات تحكم",
    price_usd: 4.5,
    specs: {
      voltage: "منطق 3.3 V",
      interface: "Micro-USB، UART، I²C، SPI",
      type: "لوحة RP2040",
      extra_detail: "ذاكرة فلاش 2 MB"
    },
    safety_note: "غذّ اللوحة من USB وأبقِ مداخلها ضمن 3.3 V.",
    image_url: "/products/raspberry-pi-pico.png",
    in_stock: true,
    rating: 4.9
  },
  {
    id: "arduino-nano-classic",
    name: "Arduino Nano الكلاسيكية",
    slug: "arduino-nano-classic",
    category: "لوحات تحكم",
    price_usd: 18,
    specs: {
      voltage: "منطق 5 V",
      interface: "Mini-USB، UART، I²C",
      type: "لوحة ATmega328P",
      extra_detail: "ساعة 16 MHz"
    },
    safety_note: "لا تغذِّ محركًا من مخارج اللوحة الرقمية.",
    image_url: "/products/arduino-nano-classic.png",
    in_stock: true,
    rating: 4.6
  },
  {
    id: "dht22-sensor",
    name: "حساس الحرارة والرطوبة DHT22",
    slug: "dht22-sensor",
    category: "حساسات",
    price_usd: 4.5,
    specs: {
      voltage: "3.3–5 V",
      interface: "إشارة بيانات رقمية",
      type: "حساس بأربعة أطراف",
      extra_detail: "تُقرأ عينة كل ثانيتين على الأقل"
    },
    safety_note: "اسحب خط البيانات إلى جهد منطق المتحكم بمقاومة خارجية.",
    image_url: "/products/dht22-sensor.png",
    in_stock: true,
    rating: 4.8
  },
  {
    id: "soil-moisture-sen0193",
    name: "حساس رطوبة التربة السعوي SEN0193",
    slug: "soil-moisture-sen0193",
    category: "حساسات",
    price_usd: 6.9,
    specs: {
      voltage: "3.3–5.5 V",
      interface: "خرج تناظري حتى 3 V",
      type: "مجس سعوي",
      extra_detail: "تحتاج القراءة إلى معايرة في التربة المستخدمة"
    },
    safety_note: "أبقِ الموصل والدائرة أعلى خط الغمر بعيدين عن الماء.",
    image_url: "/products/soil-moisture-sen0193.png",
    in_stock: true,
    rating: 4.7
  },
  {
    id: "hc-sr04",
    name: "حساس المسافة HC-SR04",
    slug: "hc-sr04",
    category: "حساسات",
    price_usd: 2.4,
    specs: {
      voltage: "5 V",
      interface: "نبضتا TRIG وECHO",
      type: "حساس فوق صوتي",
      extra_detail: "مدى اسمي 2–400 cm"
    },
    safety_note: "خرج ECHO بمنطق 5 V ويتطلب خفض المستوى مع متحكم 3.3 V.",
    image_url: "/products/hc-sr04.png",
    in_stock: true,
    rating: 4.9
  },
  {
    id: "bmp280-breakout",
    name: "وحدة الضغط BMP280 بمنطق 3.3 V",
    slug: "bmp280-breakout",
    category: "حساسات",
    price_usd: 3.75,
    specs: {
      voltage: "3.3 V للوحدة",
      interface: "I²C أو SPI",
      type: "حساس ضغط جوي",
      extra_detail: "عنوان I²C هو 0x76 أو 0x77 حسب SDO"
    },
    safety_note: "تأكد من جهد الوحدة قبل وصل التغذية وخطوط البيانات.",
    image_url: "/products/bmp280-breakout.png",
    in_stock: false,
    rating: 4.6
  },
  {
    id: "oled-096-i2c",
    name: "شاشة OLED أحادية اللون 0.96 بوصة",
    slug: "oled-096-i2c",
    category: "شاشات",
    price_usd: 4.25,
    specs: {
      voltage: "3.3 V للوحدة المحددة",
      interface: "I²C بعنوان 0x3C",
      type: "شاشة SSD1306",
      extra_detail: "128 × 64 بكسل، أربعة أطراف"
    },
    safety_note: "اتبع أسماء الأطراف المطبوعة فقد يختلف ترتيب VCC وGND.",
    image_url: "/products/oled-096-i2c.png",
    in_stock: true,
    rating: 4.8
  },
  {
    id: "lcd1602-i2c",
    name: "شاشة LCD 1602 مع محوّل I²C",
    slug: "lcd1602-i2c",
    category: "شاشات",
    price_usd: 5.2,
    specs: {
      voltage: "5 V",
      interface: "I²C عبر PCF8574",
      type: "شاشة محارف",
      extra_detail: "سطران من 16 محرفًا"
    },
    safety_note: "استخدم محوّل مستويات إذا كانت مقاومات السحب متصلة بـ5 V مع ESP32.",
    image_url: "/products/lcd1602-i2c.png",
    in_stock: true,
    rating: 4.7
  },
  {
    id: "tft-st7735s",
    name: "شاشة TFT ملونة ST7735S",
    slug: "tft-st7735s",
    category: "شاشات",
    price_usd: 6.8,
    specs: {
      voltage: "3.3 V للوحدة المحددة",
      interface: "SPI",
      type: "شاشة TFT",
      extra_detail: "128 × 160 بكسل"
    },
    safety_note: "أبقِ إشارات التحكم والبيانات ضمن جهد الوحدة.",
    image_url: "/products/tft-st7735s.png",
    in_stock: false,
    rating: 4.9
  },
  {
    id: "tm1637-display",
    name: "شاشة أرقام TM1637",
    slug: "tm1637-display",
    category: "شاشات",
    price_usd: 2.2,
    specs: {
      voltage: "5 V للوحدة المحددة",
      interface: "CLK وDIO",
      type: "شاشة LED رباعية",
      extra_detail: "أربع خانات سباعية المقاطع"
    },
    safety_note: "تحقق من جهد سحب DIO قبل الربط بمتحكم 3.3 V.",
    image_url: "/products/tm1637-display.png",
    in_stock: true,
    rating: 4.6
  },
  {
    id: "resistor-kit-220-10k",
    name: "طقم مقاومات من 220 Ω إلى 10 kΩ",
    slug: "resistor-kit-220-10k",
    category: "مقاومات",
    price_usd: 2.5,
    specs: {
      voltage: "الحد حسب القيمة والقدرة",
      interface: "طرفان بلا قطبية",
      type: "مقاومات ثابتة",
      extra_detail: "قدرة 0.25 W، يتضمن 10 kΩ"
    },
    safety_note: "تحقق من القيمة بالأفوميتر قبل تركيب مقاومة السحب.",
    image_url: "/products/resistor-kit-220-10k.png",
    in_stock: true,
    rating: 4.8
  },
  {
    id: "resistor-330",
    name: "مقاومة 330 Ω",
    slug: "resistor-330",
    category: "مقاومات",
    price_usd: 0.1,
    specs: {
      voltage: "الحد حسب القدرة",
      interface: "طرفان بلا قطبية",
      type: "مقاومة معدنية",
      extra_detail: "0.25 W، سماحية 1%"
    },
    safety_note: "احسب القدرة المبددة قبل توصيل حمل مستمر.",
    image_url: "/products/resistor-330.png",
    in_stock: true,
    rating: 4.7
  },
  {
    id: "resistor-4k7",
    name: "مقاومة 4.7 kΩ",
    slug: "resistor-4k7",
    category: "مقاومات",
    price_usd: 0.1,
    specs: {
      voltage: "الحد حسب القدرة",
      interface: "طرفان بلا قطبية",
      type: "مقاومة معدنية",
      extra_detail: "0.25 W، سماحية 1%"
    },
    safety_note: "اربط مقاومة سحب البيانات بجهد المنطق الصحيح.",
    image_url: "/products/resistor-4k7.png",
    in_stock: true,
    rating: 4.9
  },
  {
    id: "potentiometer-b10k",
    name: "مقاومة متغيرة خطية B10K",
    slug: "potentiometer-b10k",
    category: "مقاومات",
    price_usd: 0.85,
    specs: {
      voltage: "حسب قدرة المسار",
      interface: "ثلاثة أطراف",
      type: "مقياس جهد دوار",
      extra_detail: "مقاومة كلية 10 kΩ"
    },
    safety_note: "استخدمها كمقسّم إشارة وتجنب تمرير تيار الحمل عبر المنزلق.",
    image_url: "/products/potentiometer-b10k.png",
    in_stock: true,
    rating: 4.6
  },
  {
    id: "breadboard-power-supply",
    name: "وحدة تغذية لوحة التجارب MB102",
    slug: "breadboard-power-supply",
    category: "مصادر طاقة",
    price_usd: 2.8,
    specs: {
      voltage: "خرج 3.3 أو 5 V",
      interface: "قضبان لوحة التجارب",
      type: "منظم خطي",
      extra_detail: "اختيار جهد مستقل لكل جانب"
    },
    safety_note: "قِس الجهد والقطبية على القضبان قبل تركيب المتحكم.",
    image_url: "/products/breadboard-power-supply.png",
    in_stock: true,
    rating: 4.8
  },
  {
    id: "lm2596-buck",
    name: "وحدة خفض جهد LM2596",
    slug: "lm2596-buck",
    category: "مصادر طاقة",
    price_usd: 3.2,
    specs: {
      voltage: "دخل 7–24 V للتجربة",
      interface: "IN+/IN− وOUT+/OUT−",
      type: "منظم خافض قابل للضبط",
      extra_detail: "يتطلب جهد دخل أعلى من الخرج"
    },
    safety_note: "اضبط الخرج بالأفوميتر قبل توصيل الحمل.",
    image_url: "/products/lm2596-buck.png",
    in_stock: true,
    rating: 4.7
  },
  {
    id: "usb-5v-adapter",
    name: "محوّل USB منظم 5 V",
    slug: "usb-5v-adapter",
    category: "مصادر طاقة",
    price_usd: 5.5,
    specs: {
      voltage: "خرج 5 V DC",
      interface: "USB-A",
      type: "محوّل جداري مغلق",
      extra_detail: "تيار خرج اسمي 2 A"
    },
    safety_note: "استخدم المحوّل مغلقًا وكابلًا سليم العزل.",
    image_url: "/products/usb-5v-adapter.png",
    in_stock: true,
    rating: 4.9
  },
  {
    id: "aa-battery-holder",
    name: "حامل أربع بطاريات AA",
    slug: "aa-battery-holder",
    category: "مصادر طاقة",
    price_usd: 1.3,
    specs: {
      voltage: "6 V اسميًا مع الخلايا القلوية",
      interface: "سلكان أحمر وأسود",
      type: "حامل بطاريات تسلسلي",
      extra_detail: "يسع أربع خلايا AA"
    },
    safety_note: "لا تخلط بين خلايا قديمة وجديدة وتحقق من القطبية.",
    image_url: "/products/aa-battery-holder.png",
    in_stock: true,
    rating: 4.6
  }
];
