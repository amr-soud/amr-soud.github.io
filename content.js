/*
  كل الكلام والصور والروابط بتاعة الموقع هنا. ده الملف الوحيد اللي محتاج تعدله.
  - كل نص ليه نسختين: ar و en
  - الصور: حط الملف في فولدر images واكتب مساره في القسم المناسب. القسم الفاضي مش بيظهر.
  - فيديو من ملف:     { video: "images/video/1.mp4", poster: "images/video/1.avif" }
  - فيديو من تيك توك: { tiktok: "رقم الفيديو", poster: "images/video/1.avif" }
*/
window.SITE = {
  name: { ar: "عمرو سعود", en: "Amr Soud" },
  logo: "",                 // مثال: "images/logo.svg" (سيبه فاضي عشان تظهر الشماعة)
  photo: "images/me.jpg",

  whatsapp: "201021874563",
  links: {                  // الفاضي مش بيظهر في الموقع
    "Instagram": "https://www.instagram.com/amr.soud_/",
    "Atlas on Instagram": "https://www.instagram.com/atlas_eg_/",
    "Atlas on TikTok": "https://www.tiktok.com/@atlas_eg_",
    "Atlas on Facebook": "https://www.facebook.com/people/Atlas-Eg/61596421746076/",
    Behance: "",
    LinkedIn: ""
  },

  // main: الخلفية، tape: اللون المميز، ink: الكلام والخطوط
  colors: { main: "#cfe2f0", tape: "#7a1a2f", ink: "#101d3a" },

  hero: {
    line1: { ar: "علامات تُرى،", en: "Brands to see," },
    line2: { ar: "وتصاميم تُلبس.", en: "designs to wear." },
    intro: {
      ar: "أنا {name}، مصمم جرافيك وصانع محتوى، وصاحب علامة الملابس أطلس. أساعد العلامات التجارية على الظهور بهوية واضحة ومحتوى يلفت الانتباه.",
      en: "I'm {name}, a graphic designer, content creator and owner of the clothing brand Atlas. I help brands show up with a clear identity and content that earns attention."
    }
  },

  work: [
    {
      title: { ar: "أطلس", en: "Atlas" },
      note: { ar: "علامتي للملابس، من الهوية والتصميم إلى الوقوف أمام الكاميرا", en: "My clothing brand, from identity and design to standing in front of the camera" },
      color: "#7a1a2f",
      images: ["images/atlas/1.jpg", "images/atlas/2.jpg", "images/atlas/3.jpg", "images/atlas/4.jpg"]
    },
    {
      title: { ar: "حملات إعلانية", en: "Campaigns" },
      note: { ar: "حملة المجموعة الشتوية لأطلس", en: "The Atlas winter collection campaign" },
      color: "#2b557c",
      images: ["images/campaigns/1.jpg", "images/campaigns/2.jpg", "images/campaigns/3.jpg"]
    },
    {
      title: { ar: "محتوى وفيديو", en: "Content and video" },
      note: { ar: "فيديوهات أطلس على السوشيال ميديا", en: "Atlas videos for social media" },
      color: "#101d3a",
      images: [
        { tiktok: "7719242739514100998", poster: "images/video/1.avif" },
        { tiktok: "7723348300895882548", poster: "images/video/2.avif" },
        { tiktok: "7722913543703661842", poster: "images/video/3.avif" },
        { tiktok: "7724450906753731892", poster: "images/video/4.avif" }
      ]
    },
    {
      title: { ar: "تصميم جرافيك", en: "Graphic design" },
      note: { ar: "بوسترات وتصاميم سوشيال ميديا", en: "Posters and social media design" },
      color: "#4a5468",
      images: ["images/design/1.jpg", "images/design/2.jpg", "images/design/3.jpg"]
    }
  ],

  about: {
    title: { ar: "من الفكرة إلى القطعة النهائية.", en: "From the idea to the finished piece." },
    text: {
      ar: "أعمل بين التصميم الجرافيكي وصناعة المحتوى والملابس. في أطلس، العلامة التي أملكها، أتولى العمل بالكامل: الهوية، وتصميم القطع، والحملات، والمحتوى، وأحيانًا الظهور أمام الكاميرا. لذلك أنظر إلى كل مشروع بعين صاحب العلامة، وليس بعين المصمم فقط.",
      en: "I work across graphic design, content and clothing. At Atlas, the brand I own, I handle everything: identity, garment design, campaigns and content, and sometimes I step in front of the camera too. That is why I look at every project as a brand owner, not only as a designer."
    }
  },
  tools: ["Photoshop", "Illustrator"],

  services: [
    {
      title: { ar: "تصميم جرافيك", en: "Graphic design" },
      text: { ar: "هويات بصرية وتصاميم سوشيال ميديا بأسلوب واحد متماسك، من الفكرة إلى الملفات النهائية.", en: "Visual identities and social media design with one consistent look, from concept to final files." }
    },
    {
      title: { ar: "حملات إعلانية", en: "Campaigns" },
      text: { ar: "مشاهد إعلانية تضع المنتج في عالم يناسبه، بمقاسات جاهزة للنشر.", en: "Advertising visuals that place your product in the right world, sized and ready to publish." }
    },
    {
      title: { ar: "محتوى و UGC", en: "Content and UGC" },
      text: { ar: "ريلز وفيديوهات بأسلوب طبيعي تعرض المنتج أثناء ارتدائه أو استخدامه، من الفكرة إلى التصوير.", en: "Reels and natural-looking videos that show your product being worn or used, from concept to filming." }
    },
    {
      title: { ar: "تصميم ملابس", en: "Clothing design" },
      text: { ar: "تصاميم للتيشيرتات والهوديز، مع عرضها على القطعة قبل التنفيذ.", en: "T-shirt and hoodie designs, shown on the garment before production." }
    }
  ],

  contact: {
    title: { ar: "لنبدأ مشروعك القادم.", en: "Let's start your next project." },
    text: { ar: "أرسل فكرتك وما تحتاج إليه، وسأرد عليك عبر واتساب.", en: "Send me your idea and what you need, and I'll reply on WhatsApp." },
    other: { ar: "تصوير أو تعاون", en: "A shoot or collaboration" }   // آخر اختيار في الفورم
  }
};
