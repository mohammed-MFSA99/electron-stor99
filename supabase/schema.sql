-- Run as the project owner in Supabase SQL Editor.
begin;

create table if not exists public.products (
  id text primary key,
  name text not null,
  slug text unique not null,
  category text not null check (category in ('لوحات تحكم', 'حساسات', 'شاشات', 'مقاومات', 'مصادر طاقة')),
  price_usd numeric(10,2) not null check (price_usd >= 0),
  specs jsonb not null,
  safety_note text not null,
  image_url text not null,
  in_stock boolean not null default true,
  rating numeric(2,1) not null default 4.8 check (rating between 0 and 5)
);

create table if not exists public.presets (
  id text primary key,
  title text not null,
  prompt text not null,
  level text not null,
  summary text not null,
  items jsonb not null,
  special_items jsonb not null default '[]'::jsonb,
  wiring_map jsonb not null,
  safety_warning text not null
);

create table if not exists public.saved_projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  prompt text not null,
  bundle_data jsonb not null,
  total_usd numeric(10,2) not null check (total_usd >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  items jsonb not null,
  total_usd numeric(10,2) not null check (total_usd >= 0),
  created_at timestamptz not null default now()
);

create index if not exists saved_projects_user_id_idx on public.saved_projects (user_id);
create index if not exists orders_user_id_idx on public.orders (user_id);

alter table public.products enable row level security;
alter table public.presets enable row level security;
alter table public.saved_projects enable row level security;
alter table public.orders enable row level security;

revoke all privileges on public.products, public.presets, public.saved_projects, public.orders
  from public, anon, authenticated;
grant select on public.products, public.presets to anon, authenticated;
grant select, insert, update, delete on public.saved_projects to authenticated;
grant insert on public.orders to anon, authenticated;
grant select on public.orders to authenticated;

drop policy if exists catalog_read on public.products;
create policy catalog_read on public.products for select to anon, authenticated using (true);
drop policy if exists presets_read on public.presets;
create policy presets_read on public.presets for select to anon, authenticated using (true);

drop policy if exists own_projects on public.saved_projects;
create policy own_projects on public.saved_projects for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists guest_order on public.orders;
create policy guest_order on public.orders for insert to anon with check (user_id is null);
drop policy if exists own_order_insert on public.orders;
create policy own_order_insert on public.orders for insert to authenticated
  with check ((select auth.uid()) = user_id);
drop policy if exists own_order_read on public.orders;
create policy own_order_read on public.orders for select to authenticated
  using ((select auth.uid()) = user_id);

-- Demo products; matches src/data/fallback-products.ts.
insert into public.products (id, name, slug, category, price_usd, specs, safety_note, image_url, in_stock, rating)
select id, name, slug, category, price_usd, specs, safety_note, image_url, in_stock, rating
from jsonb_populate_recordset(null::public.products, $seed$[
  {"id":"arduino-uno-r3","name":"Arduino Uno R3","slug":"arduino-uno-r3","category":"لوحات تحكم","price_usd":24.5,"specs":{"voltage":"منطق 5 V","interface":"USB-B، UART، I²C، SPI","type":"لوحة ATmega328P","extra_detail":"ساعة 16 MHz"},"safety_note":"افصل USB قبل تغيير الأسلاك وتجنب قصر 5V مع GND.","image_url":"/products/arduino-uno-r3.png","in_stock":true,"rating":4.8},
  {"id":"esp32-devkit-v1","name":"لوحة ESP32 DevKit V1","slug":"esp32-devkit-v1","category":"لوحات تحكم","price_usd":8.5,"specs":{"voltage":"منطق 3.3 V","interface":"Micro-USB، Wi-Fi، BLE","type":"لوحة ESP32-WROOM-32","extra_detail":"نسخة DOIT ذات 30 طرفًا"},"safety_note":"لا توصل إشارة 5 V بأي مدخل GPIO.","image_url":"/products/esp32-devkit-v1.png","in_stock":true,"rating":4.7},
  {"id":"raspberry-pi-pico","name":"لوحة Raspberry Pi Pico","slug":"raspberry-pi-pico","category":"لوحات تحكم","price_usd":4.5,"specs":{"voltage":"منطق 3.3 V","interface":"Micro-USB، UART، I²C، SPI","type":"لوحة RP2040","extra_detail":"ذاكرة فلاش 2 MB"},"safety_note":"غذّ اللوحة من USB وأبقِ مداخلها ضمن 3.3 V.","image_url":"/products/raspberry-pi-pico.png","in_stock":true,"rating":4.9},
  {"id":"arduino-nano-classic","name":"Arduino Nano الكلاسيكية","slug":"arduino-nano-classic","category":"لوحات تحكم","price_usd":18,"specs":{"voltage":"منطق 5 V","interface":"Mini-USB، UART، I²C","type":"لوحة ATmega328P","extra_detail":"ساعة 16 MHz"},"safety_note":"لا تغذِّ محركًا من مخارج اللوحة الرقمية.","image_url":"/products/arduino-nano-classic.png","in_stock":true,"rating":4.6},
  {"id":"dht22-sensor","name":"حساس الحرارة والرطوبة DHT22","slug":"dht22-sensor","category":"حساسات","price_usd":4.5,"specs":{"voltage":"3.3–5 V","interface":"إشارة بيانات رقمية","type":"حساس بأربعة أطراف","extra_detail":"تُقرأ عينة كل ثانيتين على الأقل"},"safety_note":"اسحب خط البيانات إلى جهد منطق المتحكم بمقاومة خارجية.","image_url":"/products/dht22-sensor.png","in_stock":true,"rating":4.8},
  {"id":"soil-moisture-sen0193","name":"حساس رطوبة التربة السعوي SEN0193","slug":"soil-moisture-sen0193","category":"حساسات","price_usd":6.9,"specs":{"voltage":"3.3–5.5 V","interface":"خرج تناظري حتى 3 V","type":"مجس سعوي","extra_detail":"تحتاج القراءة إلى معايرة في التربة المستخدمة"},"safety_note":"أبقِ الموصل والدائرة أعلى خط الغمر بعيدين عن الماء.","image_url":"/products/soil-moisture-sen0193.png","in_stock":true,"rating":4.7},
  {"id":"hc-sr04","name":"حساس المسافة HC-SR04","slug":"hc-sr04","category":"حساسات","price_usd":2.4,"specs":{"voltage":"5 V","interface":"نبضتا TRIG وECHO","type":"حساس فوق صوتي","extra_detail":"مدى اسمي 2–400 cm"},"safety_note":"خرج ECHO بمنطق 5 V ويتطلب خفض المستوى مع متحكم 3.3 V.","image_url":"/products/hc-sr04.png","in_stock":true,"rating":4.9},
  {"id":"bmp280-breakout","name":"وحدة الضغط BMP280 بمنطق 3.3 V","slug":"bmp280-breakout","category":"حساسات","price_usd":3.75,"specs":{"voltage":"3.3 V للوحدة","interface":"I²C أو SPI","type":"حساس ضغط جوي","extra_detail":"عنوان I²C هو 0x76 أو 0x77 حسب SDO"},"safety_note":"تأكد من جهد الوحدة قبل وصل التغذية وخطوط البيانات.","image_url":"/products/bmp280-breakout.png","in_stock":false,"rating":4.6},
  {"id":"oled-096-i2c","name":"شاشة OLED أحادية اللون 0.96 بوصة","slug":"oled-096-i2c","category":"شاشات","price_usd":4.25,"specs":{"voltage":"3.3 V للوحدة المحددة","interface":"I²C بعنوان 0x3C","type":"شاشة SSD1306","extra_detail":"128 × 64 بكسل، أربعة أطراف"},"safety_note":"اتبع أسماء الأطراف المطبوعة فقد يختلف ترتيب VCC وGND.","image_url":"/products/oled-096-i2c.png","in_stock":true,"rating":4.8},
  {"id":"lcd1602-i2c","name":"شاشة LCD 1602 مع محوّل I²C","slug":"lcd1602-i2c","category":"شاشات","price_usd":5.2,"specs":{"voltage":"5 V","interface":"I²C عبر PCF8574","type":"شاشة محارف","extra_detail":"سطران من 16 محرفًا"},"safety_note":"استخدم محوّل مستويات إذا كانت مقاومات السحب متصلة بـ5 V مع ESP32.","image_url":"/products/lcd1602-i2c.png","in_stock":true,"rating":4.7},
  {"id":"tft-st7735s","name":"شاشة TFT ملونة ST7735S","slug":"tft-st7735s","category":"شاشات","price_usd":6.8,"specs":{"voltage":"3.3 V للوحدة المحددة","interface":"SPI","type":"شاشة TFT","extra_detail":"128 × 160 بكسل"},"safety_note":"أبقِ إشارات التحكم والبيانات ضمن جهد الوحدة.","image_url":"/products/tft-st7735s.png","in_stock":false,"rating":4.9},
  {"id":"tm1637-display","name":"شاشة أرقام TM1637","slug":"tm1637-display","category":"شاشات","price_usd":2.2,"specs":{"voltage":"5 V للوحدة المحددة","interface":"CLK وDIO","type":"شاشة LED رباعية","extra_detail":"أربع خانات سباعية المقاطع"},"safety_note":"تحقق من جهد سحب DIO قبل الربط بمتحكم 3.3 V.","image_url":"/products/tm1637-display.png","in_stock":true,"rating":4.6},
  {"id":"resistor-kit-220-10k","name":"طقم مقاومات من 220 Ω إلى 10 kΩ","slug":"resistor-kit-220-10k","category":"مقاومات","price_usd":2.5,"specs":{"voltage":"الحد حسب القيمة والقدرة","interface":"طرفان بلا قطبية","type":"مقاومات ثابتة","extra_detail":"قدرة 0.25 W، يتضمن 10 kΩ"},"safety_note":"تحقق من القيمة بالأفوميتر قبل تركيب مقاومة السحب.","image_url":"/products/resistor-kit-220-10k.png","in_stock":true,"rating":4.8},
  {"id":"resistor-330","name":"مقاومة 330 Ω","slug":"resistor-330","category":"مقاومات","price_usd":0.1,"specs":{"voltage":"الحد حسب القدرة","interface":"طرفان بلا قطبية","type":"مقاومة معدنية","extra_detail":"0.25 W، سماحية 1%"},"safety_note":"احسب القدرة المبددة قبل توصيل حمل مستمر.","image_url":"/products/resistor-330.png","in_stock":true,"rating":4.7},
  {"id":"resistor-4k7","name":"مقاومة 4.7 kΩ","slug":"resistor-4k7","category":"مقاومات","price_usd":0.1,"specs":{"voltage":"الحد حسب القدرة","interface":"طرفان بلا قطبية","type":"مقاومة معدنية","extra_detail":"0.25 W، سماحية 1%"},"safety_note":"اربط مقاومة سحب البيانات بجهد المنطق الصحيح.","image_url":"/products/resistor-4k7.png","in_stock":true,"rating":4.9},
  {"id":"potentiometer-b10k","name":"مقاومة متغيرة خطية B10K","slug":"potentiometer-b10k","category":"مقاومات","price_usd":0.85,"specs":{"voltage":"حسب قدرة المسار","interface":"ثلاثة أطراف","type":"مقياس جهد دوار","extra_detail":"مقاومة كلية 10 kΩ"},"safety_note":"استخدمها كمقسّم إشارة وتجنب تمرير تيار الحمل عبر المنزلق.","image_url":"/products/potentiometer-b10k.png","in_stock":true,"rating":4.6},
  {"id":"breadboard-power-supply","name":"وحدة تغذية لوحة التجارب MB102","slug":"breadboard-power-supply","category":"مصادر طاقة","price_usd":2.8,"specs":{"voltage":"خرج 3.3 أو 5 V","interface":"قضبان لوحة التجارب","type":"منظم خطي","extra_detail":"اختيار جهد مستقل لكل جانب"},"safety_note":"قِس الجهد والقطبية على القضبان قبل تركيب المتحكم.","image_url":"/products/breadboard-power-supply.png","in_stock":true,"rating":4.8},
  {"id":"lm2596-buck","name":"وحدة خفض جهد LM2596","slug":"lm2596-buck","category":"مصادر طاقة","price_usd":3.2,"specs":{"voltage":"دخل 7–24 V للتجربة","interface":"IN+/IN− وOUT+/OUT−","type":"منظم خافض قابل للضبط","extra_detail":"يتطلب جهد دخل أعلى من الخرج"},"safety_note":"اضبط الخرج بالأفوميتر قبل توصيل الحمل.","image_url":"/products/lm2596-buck.png","in_stock":true,"rating":4.7},
  {"id":"usb-5v-adapter","name":"محوّل USB منظم 5 V","slug":"usb-5v-adapter","category":"مصادر طاقة","price_usd":5.5,"specs":{"voltage":"خرج 5 V DC","interface":"USB-A","type":"محوّل جداري مغلق","extra_detail":"تيار خرج اسمي 2 A"},"safety_note":"استخدم المحوّل مغلقًا وكابلًا سليم العزل.","image_url":"/products/usb-5v-adapter.png","in_stock":true,"rating":4.9},
  {"id":"aa-battery-holder","name":"حامل أربع بطاريات AA","slug":"aa-battery-holder","category":"مصادر طاقة","price_usd":1.3,"specs":{"voltage":"6 V اسميًا مع الخلايا القلوية","interface":"سلكان أحمر وأسود","type":"حامل بطاريات تسلسلي","extra_detail":"يسع أربع خلايا AA"},"safety_note":"لا تخلط بين خلايا قديمة وجديدة وتحقق من القطبية.","image_url":"/products/aa-battery-holder.png","in_stock":true,"rating":4.6}
]$seed$::jsonb)
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category = excluded.category,
  price_usd = excluded.price_usd,
  specs = excluded.specs,
  safety_note = excluded.safety_note,
  image_url = excluded.image_url,
  in_stock = excluded.in_stock,
  rating = excluded.rating;

-- Demo presets; matches src/data/fallback-presets.ts.
insert into public.presets (id, title, prompt, level, summary, items, special_items, wiring_map, safety_warning)
select id, title, prompt, level, summary, items, special_items, wiring_map, safety_warning
from jsonb_populate_recordset(null::public.presets, $seed$[
  {"id":"esp32-weather-station","title":"محطة طقس مكتبية","prompt":"أريد عرض حرارة الغرفة ورطوبتها.","level":"مبتدئ","summary":"يقرأ ESP32 حساس DHT22 كل ثانيتين ويعرض القيم على OLED.","items":[{"product_id":"esp32-devkit-v1","quantity":1,"role":"قراءة الحساس"},{"product_id":"dht22-sensor","quantity":1,"role":"قياس الحرارة والرطوبة"},{"product_id":"oled-096-i2c","quantity":1,"role":"عرض القراءات"},{"product_id":"resistor-kit-220-10k","quantity":1,"role":"استخدام مقاومة واحدة بقيمة 10 kΩ لسحب البيانات"}],"special_items":[{"name":"لوحة تجارب وأسلاك توصيل","reason":"ملحقات خارج الكتالوج لتجميع الدائرة."},{"name":"كابل بيانات Micro-USB","reason":"يلزم لبرمجة اللوحة وتغذيتها من الحاسوب."}],"wiring_map":[{"from_part":"esp32-devkit-v1","from_pin":"3V3","to_part":"dht22-sensor","to_pin":"1 (VCC)"},{"from_part":"esp32-devkit-v1","from_pin":"GPIO27","to_part":"dht22-sensor","to_pin":"2 (DATA)"},{"from_part":"esp32-devkit-v1","from_pin":"GND","to_part":"dht22-sensor","to_pin":"4 (GND)"},{"from_part":"esp32-devkit-v1","from_pin":"3V3","to_part":"resistor-kit-220-10k","to_pin":"A","note":"طرف مقاومة 10 kΩ المختارة"},{"from_part":"resistor-kit-220-10k","from_pin":"B","to_part":"dht22-sensor","to_pin":"2 (DATA)","note":"الطرف الآخر للمقاومة نفسها"},{"from_part":"esp32-devkit-v1","from_pin":"3V3","to_part":"oled-096-i2c","to_pin":"VCC"},{"from_part":"esp32-devkit-v1","from_pin":"GND","to_part":"oled-096-i2c","to_pin":"GND"},{"from_part":"esp32-devkit-v1","from_pin":"GPIO21","to_part":"oled-096-i2c","to_pin":"SDA"},{"from_part":"esp32-devkit-v1","from_pin":"GPIO22","to_part":"oled-096-i2c","to_pin":"SCL"}],"safety_warning":"افصل USB أثناء التركيب. مع مواجهة شبكة الحساس لك والأرجل لأسفل يبدأ العد من اليسار. اترك الطرف الثالث فارغًا وغذِّ الدائرة من 3.3 V."},
  {"id":"soil-moisture-monitor","title":"مؤشر حاجة التربة إلى الري","prompt":"أريد معرفة متى تحتاج النبتة إلى الري.","level":"مبتدئ","summary":"يقيس المجس رطوبة التربة ويعرض تنبيهًا على الشاشة عند بلوغ عتبة الجفاف بعد المعايرة.","items":[{"product_id":"esp32-devkit-v1","quantity":1,"role":"قراءة المدخل التناظري"},{"product_id":"soil-moisture-sen0193","quantity":1,"role":"قياس رطوبة التربة"},{"product_id":"oled-096-i2c","quantity":1,"role":"عرض حالة الري"}],"special_items":[{"name":"لوحة تجارب وأسلاك توصيل","reason":"ملحقات خارج الكتالوج لتجميع الدائرة."},{"name":"كابل بيانات Micro-USB","reason":"يلزم لبرمجة اللوحة وتغذيتها من الحاسوب."}],"wiring_map":[{"from_part":"esp32-devkit-v1","from_pin":"3V3","to_part":"soil-moisture-sen0193","to_pin":"VCC"},{"from_part":"esp32-devkit-v1","from_pin":"GND","to_part":"soil-moisture-sen0193","to_pin":"GND"},{"from_part":"soil-moisture-sen0193","from_pin":"AOUT","to_part":"esp32-devkit-v1","to_pin":"GPIO34","note":"مدخل ADC1؛ عاير قراءتي الجفاف والرطوبة."},{"from_part":"esp32-devkit-v1","from_pin":"3V3","to_part":"oled-096-i2c","to_pin":"VCC"},{"from_part":"esp32-devkit-v1","from_pin":"GND","to_part":"oled-096-i2c","to_pin":"GND"},{"from_part":"esp32-devkit-v1","from_pin":"GPIO21","to_part":"oled-096-i2c","to_pin":"SDA"},{"from_part":"esp32-devkit-v1","from_pin":"GPIO22","to_part":"oled-096-i2c","to_pin":"SCL"}],"safety_warning":"اترك إلكترونيات المجس واللوحة جافة. هذه الحزمة تعرض تنبيهًا للري اليدوي."},
  {"id":"ultrasonic-proximity-alert","title":"إنذار اقتراب ضوئي","prompt":"أريد إشارة ضوئية عند اقتراب جسم من الحساس.","level":"مبتدئ","summary":"يقيس Uno زمن الصدى ويضيء المؤشر المدمج على D13 عندما تقل المسافة عن العتبة المحددة.","items":[{"product_id":"arduino-uno-r3","quantity":1,"role":"حساب المسافة وتشغيل المؤشر المدمج"},{"product_id":"hc-sr04","quantity":1,"role":"إرسال النبضة وقياس الصدى"}],"special_items":[{"name":"لوحة تجارب وأسلاك توصيل","reason":"ملحقات خارج الكتالوج لتجميع الدائرة."},{"name":"كابل بيانات USB-B","reason":"يلزم لبرمجة اللوحة وتغذيتها من الحاسوب."}],"wiring_map":[{"from_part":"arduino-uno-r3","from_pin":"5V","to_part":"hc-sr04","to_pin":"VCC"},{"from_part":"arduino-uno-r3","from_pin":"GND","to_part":"hc-sr04","to_pin":"GND"},{"from_part":"arduino-uno-r3","from_pin":"D9","to_part":"hc-sr04","to_pin":"TRIG"},{"from_part":"hc-sr04","from_pin":"ECHO","to_part":"arduino-uno-r3","to_pin":"D10"}],"safety_warning":"هذه الخريطة للوحة Uno R3 بمنطق 5 V. افصل USB قبل التوصيل ولا تنقل خط ECHO مباشرة إلى مدخل ESP32."}
]$seed$::jsonb)
on conflict (id) do update set
  title = excluded.title,
  prompt = excluded.prompt,
  level = excluded.level,
  summary = excluded.summary,
  items = excluded.items,
  special_items = excluded.special_items,
  wiring_map = excluded.wiring_map,
  safety_warning = excluded.safety_warning;

commit;
