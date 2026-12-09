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
export const quotes = [
  ["كنت أعرف أي لوحة أحتاج، لكن طقم المقاومات كان غايب عن بالي.", "مشروع محطة الطقس"],
  ["لما شفت جهد الحساس جنب مواصفات اللوحة، عرفت أيش أسأل قبل ما أوصّل.", "مختبر الإلكترونيات"],
  ["جمعت القطع وشفت الإجمالي قبل ما أرسل القائمة لزملائي.", "مشروع جماعي"],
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
  ["بأي عملة تظهر الأسعار؟", "الأسعار بالدولار الأمريكي ($). يؤكّد المتجر معك التوفر والمبلغ وطريقة الدفع عبر واتساب."],
  ["هل أحتاج إلى حساب عشان أطلب؟", "تقدر تجهّز قائمة القطع وترسلها كزائر. تحتاج الحساب عند حفظ مشروعك أو فتح ملفك."],
  ["كيف أعرف إن القطع متوافقة؟", "الحزم الجاهزة لها مخطط مراجَع. عند وصف فكرة جديدة تظهر علامة «يحتاج إلى مراجعة» حتى تتأكد من المواصفات."],
  ["ماذا لو احتجت قطعة غير متوفرة؟", "تظهر ضمن النواقص وتُستبعد من إجمالي الشراء ومسودة الطلب."],
  ["كيف أرتّب فحص جهاز؟", "تواصل مع الفريق على واتساب أو أحضر الجهاز إلى فرع إنماء في عدن أو تريم في حضرموت."],
];
export const footerColumns = [
  { title: "المتجر", links: [["كتالوج القطع", "#catalog"], ["باقة البداية", "#starter-kit"]] },
  { title: "المشاريع", links: [["مساعد المشاريع", "#ai-assembler"], ["كيف يعمل؟", "#how"]] },
  { title: "خدمة العملاء", links: [["الصيانة", "#maintenance"], ["الأسئلة الشائعة", "#faq"]] },
  { title: "تواصل معنا", links: [["واتساب المتجر", contact], [phone, "tel:" + phone]] },
];
