import { fallbackPresets } from "./fallback-presets";
import { fallbackProducts } from "./fallback-products";

export const PAYMENT_METHODS = [
  { name: "مصرف الكريمي للتمويل الأصغر الإسلامي", logo: "/payments/alkuraimi.png" },
  { name: "بنك القطيبي الإسلامي", logo: "/payments/qutaibi.png" },
  { name: "بنك البسيري الدولي", logo: "/payments/albasiri.png" },
  { name: "بنك بن دول للتمويل الأصغر الإسلامي", logo: "/payments/bin-dowal.png" },
] as const;

export const paymentNotes = {
  footer: "بعد إرسال مسودة الطلب، نؤكّد معك عبر واتساب تفاصيل التحويل البنكي بالدولار أو ما يعادله.",
  cart: "متاح التحويل عبر الكريمي، القطيبي، البسيري، وبن دول — تُرسل بيانات الحساب بعد تأكيد الطلب في واتساب",
};

export const announcements = ["أسعار القطع بالدولار الأمريكي ($)", "جمّع قطع مشروعك مجانًا مع مساعد إلكترون", "أكّد طلب القطع أو استفسر عن الصيانة عبر واتساب"];
export const vendors = ["Arduino", "Espressif / ESP32", "Raspberry Pi", "STMicroelectronics", "Texas Instruments", "Mean Well"];
export const categories = [...new Set(fallbackProducts.map(product => product.category))];
export const steps = [
  ["اختَر فكرتك", "ابدأ بحزمة جاهزة أو اشرح للمساعد أيش ناوي تسوّي."],
  ["راجع قطع مشروعك", "شوف وظيفة كل قطعة، وتحقّق من التوافق والكميات والتكلفة."],
  ["جهّز طلبك", "افتح مسودة واتساب وراجعها قبل إرسالها للمتجر."],
];
export const kitItems = fallbackPresets.find(preset => preset.id === "esp32-weather-station")!.items.map(item => ({
  product: fallbackProducts.find(product => product.id === item.product_id)!,
  quantity: item.quantity,
}));
export const kit = {
  title: "باقة البداية المتكاملة للمشاريع الذكية",
  description: "ابنِ محطة طقس مكتبية بلوحة ESP32 وحساس حرارة ورطوبة وشاشة OLED وطقم مقاومات. جهّز كابل البيانات ولوحة التجارب والأسلاك بشكل منفصل.",
  price: kitItems.reduce((total, item) => total + item.product.price_usd * item.quantity, 0),
};
export const pillars = [
  ["مواصفات واضحة", "الجهد وواجهة الاتصال ونوع القطعة أمامك عند الاختيار."],
  ["توافق قابل للمراجعة", "للحزم المعتمدة مخطط توصيل، وللأفكار الجديدة مراجعة قبل التركيب."],
  ["تكلفة مفصّلة", "تعرف سعر القطعة ومجموع الكمية بالدولار قبل الطلب."],
  ["ابدأ كزائر", "تصفّح وجهّز طلبك مباشرة، وسجّل دخولك عند حفظ مشروعك."],
];
export const projectScenarios = [
  ["محطة طقس", "اخترت اللوحة والحساس؟ راجع قائمة القطع عشان ما تنسى أسلاك التوصيل."],
  ["مختبر الإلكترونيات", "قبل ما توصل الحساس، قارن جهد تشغيله بجهد التغذية المتاح على اللوحة."],
  ["مشروع جماعي", "حدّد كمية كل قطعة وراجع الإجمالي مع زملائك قبل إرسال الطلب."],
];
export const phone = "+967716249288";
export const contact = "https://wa.me/" + phone.slice(1);
export const maintenance = {
  title: "صيانة الإلكترونيات",
  description: "عندك شاحن بطاريات منزلي، إنفرتر، أو لوحة إلكترونية تحتاج فحص؟ أرسل نوع الجهاز ووصف العطل على واتساب، أو زُر أقرب فرع.",
  branches: ["عدن · إنماء", "حضرموت · تريم"],
  whatsapp: contact + "?text=" + encodeURIComponent("السلام عليكم، عندي استفسار عن صيانة جهاز."),
};
export const faqs = [
  { question: "هل أحتاج إلى حساب لتأكيد الطلب؟", answer: "نعم، تحتاج إلى تسجيل الدخول لتأكيد طلبك عبر واتساب أو حفظ مشروعك. يمكنك تصفّح المنتجات وتجهيز سلّتك كزائر." },
  { question: "بأي عملة تُعرض الأسعار؟", answer: "نعرض الأسعار بالدولار الأمريكي ($). نؤكد معك توفّر القطع والمبلغ وطريقة الدفع عبر واتساب." },
  { question: "كيف أتحقق من توافق القطع؟", answer: "للمشاريع الجاهزة، اتبع مخطط التوصيل الذي راجعه فريقنا. إذا اقترح المساعد قطعًا لفكرتك، قارن مواصفاتها وتأكد من توافقها قبل التركيب." },
  { question: "ماذا يحدث إذا نفدت إحدى القطع؟", answer: "تظهر القطعة غير المتوفرة ضمن النواقص في قائمة مشروعك. لا نضيفها إلى مسودة الطلب ولا نحسب سعرها ضمن الإجمالي." },
  { question: "كيف أستخدم مساعد المشاريع؟", answer: "اكتب فكرة مشروعك أو اختر مشروعًا جاهزًا ليقترح المساعد قائمة القطع ويقدّر تكلفتها.", href: "#ai-assembler", label: "افتح المساعد" },
  { question: "هل تشمل باقة محطة الطقس كل ما أحتاجه للتركيب؟", answer: "لا، ستحتاج أيضًا إلى لوحة تجارب وأسلاك توصيل وكابل بيانات تُباع منفصلة. تشمل الباقة لوحة التحكم والحساس والشاشة وطقم المقاومات.", href: "#starter-kit", label: "استعرض الباقة" },
  { question: "كيف أطلب فحص جهازي الإلكتروني؟", answer: "أرسل نوع الجهاز ووصف العطل عبر واتساب، أو أحضر جهازك إلى فرع إنماء في عدن أو فرع تريم في حضرموت.", href: "#maintenance", label: "تواصل مع الصيانة" },
];
export const footerColumns = [
  { title: "المتجر", links: [["كتالوج القطع", "#catalog"], ["باقة البداية", "#starter-kit"]] },
  { title: "المشاريع", links: [["مساعد المشاريع", "#ai-assembler"], ["كيف يعمل؟", "#how"]] },
  { title: "خدمة العملاء", links: [["الصيانة", "#maintenance"], ["الأسئلة الشائعة", "#faq"]] },
  { title: "تواصل معنا", links: [["واتساب المتجر", contact], [phone, "tel:" + phone]] },
];
