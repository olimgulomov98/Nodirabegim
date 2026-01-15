import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// Translation resources
const resources = {
  ru: {
    translation: {
      // Navigation
      home: "Главная",
      about: "О нас",
      products: "Продукция",
      contact: "Колл-центр",

      // About section
      aboutTitle: "О нас",
      aboutSubtitle: "Испытайте ежедневную роскошь с полотенцами NODIRABEGIM",
      aboutDescription: [
        "NODIRABEGIM — это больше, чем просто бренд полотенец, это символ элегантности, комфорта и повседневной роскоши.",
        "Мы создаем высококачественные полотенца для женщин, мужчин и семей, которые ценят мягкость, долговечность и утончённый стиль в каждой детали.",
        "Наши полотенца изготавливаются из тщательно отобранных прочных материалов, обеспечивая отличную впитываемость, долгий срок службы и нежное прикосновение к коже.",
        "Каждое изделие сочетает в себе функциональность и современный дизайн, идеально подходя для повседневного использования дома, в отелях, SPA и для особых случаев.",
        "Наша миссия — привнести тепло, заботу и утонченность в вашу повседневную жизнь с помощью продуманных полотенец, отражающих индивидуальность и качество.",
        "Каждое изделие создается с вниманием к деталям, объединяя практичность и современную эстетику.",
        "NODIRABEGIM — ваш комфорт, ваша уверенность, ваш стиль.",
      ],
      // Products section
      productsTitle: "Продукция",

      // Footer
      callCenter: "Колл-центр",
      generalDirector: "Генеральный директор",
      phoneNumber: "Номер телефона",
      email: "Электронная почта",
      address: "Адрес",
      addressText:
        "Мингбулакский район, городок Джамашуй, махалля Курикобод, улица Озодлик",

      // Language names
      language: "Язык",
      russian: "Русский",
      english: "English",
      uzbek: "O'zbek",
    },
  },
  en: {
    translation: {
      // Navigation
      home: "Home",
      about: "About",
      products: "Products",
      contact: "Contact",

      // About section
      aboutTitle: "About Us",
      aboutSubtitle: "Experience daily luxury with NODIRABEGIM towels",
      aboutDescription: [
        "NODIRABEGIM is more than just a towel brand — it is a symbol of elegance, comfort, and everyday luxury.",
        "We create high-quality towels designed for women, men, and families who value softness, durability, and refined style in every detail.",
        "Our towels are crafted from carefully selected, durable fabrics that provide exceptional absorbency, long-lasting quality, and a gentle touch on the skin.",
        "Each product combines functionality with modern design, making it perfect for daily use at home, in hotels, spas, and special occasions.",
        "Our mission is to bring warmth, care, and sophistication into your daily life through thoughtfully designed towels that reflect individuality and quality.",
        "Every piece is made with attention to detail, blending practicality with a contemporary aesthetic.",
        "NODIRABEGIM — your comfort, your confidence, your style.",
      ],
      // Products section
      productsTitle: "Products",

      // Footer
      callCenter: "Call Center",
      generalDirector: "General Director",
      phoneNumber: "Phone Number",
      email: "Email",
      address: "Address",
      addressText:
        "Mingbulak District, Jamashuy Town, Quriqobod MFY, Ozodlik Street",

      // Language names
      language: "Language",
      russian: "Русский",
      english: "English",
      uzbek: "O'zbek",
    },
  },
  uz: {
    translation: {
      // Navigation
      home: "Bosh sahifa",
      about: "Biz haqimizda",
      products: "Mahsulotlar",
      contact: "Aloqa",

      // About section
      aboutTitle: "Biz haqimizda",
      aboutSubtitle:
        "NODIRABEGIM sochiqlari bilan kundalik hashamatni his eting",
      aboutDescription: [
        "NODIRABEGIM — bu shunchaki sochiq brendi emas, balki nafislik, qulaylik va kundalik hashamat ramzidir.",
        "Biz yumshoqlik, mustahkamlik va har bir detallarda nafis uslubni qadrlaydigan ayollar, erkaklar va oilalar uchun yuqori sifatli sochiqlar ishlab chiqaramiz.",
        "Sochiqlarimiz ehtiyotkorlik bilan tanlangan, mustahkam matolardan tayyorlanib, yuqori nam shimish xususiyati, uzoq xizmat muddati va teriga yoqimli teginishni ta’minlaydi.",
        "Har bir mahsulot funksionallik va zamonaviy dizayn uyg‘unligida yaratilgan bo‘lib, uy sharoitida, mehmonxonalar, SPA markazlar va maxsus holatlar uchun juda mos keladi.",
        "Bizning vazifamiz — sifat va individuallikni aks ettiruvchi, puxta o‘ylangan sochiqlar orqali kundalik hayotingizga iliqlik, g‘amxo‘rlik va nafislik olib kirishdir.",
        "Har bir mahsulot zamonaviy uslub va amaliylik uyg‘unligida, mayda detallarigacha e’tibor bilan ishlab chiqiladi.",
        "NODIRABEGIM — sizning qulayligingiz, ishonchingiz va uslubingiz.",
      ],
      // Products section
      productsTitle: "Mahsulotlar",

      // Footer
      callCenter: "Aloqa markazi",
      generalDirector: "Bosh direktor",
      phoneNumber: "Telefon raqami",
      email: "Elektron pochta",
      address: "Manzil",
      addressText:
        "Mingbuloq tumani, Jamashuy shaharchasi, Quriqobod MFY, Ozodlik ko'chasi",

      // Language names
      language: "Til",
      russian: "Русский",
      english: "English",
      uzbek: "O'zbek",
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "ru",
    debug: false,

    detection: {
      order: ["localStorage", "navigator", "htmlTag"],
      caches: ["localStorage"],
    },

    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
