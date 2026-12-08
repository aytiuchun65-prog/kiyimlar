/* ==========================================================================
   AURA LUXE — QUIET LUXURY E-COMMERCE & AURA AI STYLIST ENGINE (ES6+)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. I18N TRANSLATIONS (UZ / RU / EN)
     ------------------------------------------------------------------------ */
  const I18N = {
    uz: {
      announcement: "Yangi kolleksiya! <strong>AURA20</strong> promo-kodi bilan 20% chegirmaga ega bo'ling",
      copyCode: "Nusxalash",
      navHome: "Bosh sahifa",
      navCatalog: "Katalog",
      navOutfit: "Obraz yig'ish",
      navWishlist: "Sevimlilar",
      navOrders: "Buyurtmalar",
      heroBadge: "2026 KUZ / QISH QUIET LUXURY KOLLEKSIYASI",
      heroTitle: "Sokin hashamat va benuqson uslub uyg'unligi",
      heroSubtitle: "1050 dan ortiq sara ustki kiyimlar, shimlar, premium poyabzallar va aksessuarlar. Ovozli va aqlli AURA AI stilisti bilan o'z mukammal obrazingizni yarating.",
      heroExploreBtn: "Katalogni ko'rish",
      heroAiBtn: "AURA AI Stilist bilan gaplashish",
      heroOutfitBtn: "Obraz yig'ish",
      metricProducts: "Noyob mahsulot",
      metricAi: "Ovozli AI Stilist",
      metricQuality: "Premium materiallar",
      heroFloatingLabel: "Hafta tanlovi",
      catKicker: "SARALANGAN BO'LIMLAR",
      catTitle: "Asosiy Yo'nalishlar",
      viewAllCatalog: "Barchasini ko'rish →",
      itemsWord: "model",
      catAll: "Barchasi",
      catOuterwear: "Ustki kiyimlar",
      catOuterwearDesc: "Kurtkalar, paltolar, kostyumlar, sviterlar",
      catPants: "Shimlar",
      catPantsDesc: "Jinsi, klassik, kargo, sport va shortilar",
      catFootwear: "Oyoq kiyimlar",
      catFootwearDesc: "Krossovkalar, tuflilar, botinkalar, loferlar",
      catAccessories: "Aksessuarlar",
      catAccessoriesDesc: "Sumkalar, kamarlar, soatlar, ko'zoynaklar",
      trendingKicker: "ENG KO'P TANLANGANLAR",
      trendingTitle: "Haftaning Sara Modellari",
      openFullCatalog: "To'liq katalog (1050+) →",
      aiBannerKicker: "SHAXSIY OVOZLI STILIST",
      aiBannerTitle: "Qaysi tadbirga nima kiyishni bilmayapsizmi?",
      aiBannerDesc: "AURA AI ga ovozingiz yoki matn orqali murojaat qiling: byudjet, ob-havo va tadbirni ayting — u 1050+ mahsulot ichidan eng mos kiyim va poyabzallarni darhol topib beradi.",
      aiBannerBtn: "AI Stilistni ochish",
      bannerOutfitBtn: "Obraz yig'ishga o'tish",
      promoCardLabel: "MAXSUS CHEGIRMA KODI",
      promoCardDesc: "Savatchada barcha xaridlarga 20% chegirma",
      copyCodeBtn: "Kodni nusxalash",
      catalogKicker: "TO'LIQ KOLLEKSIYA",
      catalogTitle: "Eksklyuziv Katalog",
      filterMaxPrice: "Maksimal narx:",
      filterSize: "O'lcham:",
      filterColor: "Rang:",
      filterSort: "Saralash:",
      allShort: "Barchasi",
      sortPopular: "Ommabop",
      sortPriceAsc: "Eng arzon",
      sortPriceDesc: "Eng qimmat",
      sortNewest: "Yangilar",
      sortRating: "Yuqori reyting",
      resetFilters: "Tozalash",
      noResultsTitle: "Mos mahsulot topilmadi",
      noResultsDesc: "Qidiruv so'zini yoki filtrlarni o'zgartirib ko'ring, yoki AURA AI stilistdan yordam so'rang.",
      outfitKicker: "INTERAKTIV STUDIO",
      outfitTitle: "O'z obrazingni yig'",
      outfitSubtitle: "Ustki kiyim, shim, oyoq kiyim va aksessuarni tanlang — tizim ularning uslub va rang mosligini baholab, komplekt sifatida 10% chegirma bilan savatchaga qo'shadi.",
      outfitRandomize: "Aqlli tasodifiy obraz",
      chooseItem: "Tanlash",
      outfitAnalysis: "USLUB TAHLILI",
      outfitHarmonyTitle: "Obraz mosligi",
      colorHarmony: "Ranglar uyg'unligi",
      styleHarmony: "Uslub mosligi",
      seasonHarmony: "Mavsum va ob-havo",
      outfitBasePrice: "Asl narx:",
      outfitBundleDiscount: "Komplekt chegirmasi (10%):",
      outfitTotalPrice: "Jami komplekt:",
      addOutfitToCart: "Komplektni savatchaga qo'shish",
      wishlistKicker: "SHAXSIY TANLOV",
      wishlistTitle: "Sevimli Mahsulotlar",
      clearAll: "Barchasini tozalash",
      wishlistEmptyTitle: "Sevimlilar ro'yxati bo'sh",
      wishlistEmptyDesc: "Katalogdan o'zingizga yoqqan kiyim va poyabzallarni yurakcha belgisi orqali saqlab qo'ying.",
      goToCatalog: "Katalogga o'tish",
      ordersKicker: "XARIDLAR ARXIVI",
      ordersTitle: "Buyurtmalar Tarixi",
      ordersEmptyTitle: "Hali buyurtmalar mavjud emas",
      ordersEmptyDesc: "Savatcha orqali birinchi buyurtmangizni rasmiylashtiring — barcha tarix shu yerda saqlanadi.",
      footerTagline: "Zamonaviy Quiet Luxury kiyim va poyabzal platformasi. Har bir detalda sifat, nafislik va qulaylik.",
      footerCatTitle: "Kategoriyalar",
      footerServiceTitle: "Platforma",
      footerAiLink: "AURA AI Stilist",
      footerPromoTitle: "Promo-kodlar",
      footerRights: "Barcha huquqlar himoyalangan.",
      footerNote: "1050+ Premium Kolleksiya • Pure HTML5 / CSS3 / ES6+",
      cartTitle: "Savatcha",
      cartEmptyTitle: "Savatchangiz bo'sh",
      cartEmptyDesc: "Katalogdan yoki AURA AI tavsiyalaridan mahsulot qo'shing.",
      applyBtn: "Qo'llash",
      subtotal: "Oraliq summa:",
      discount: "Chegirma:",
      grandTotal: "Jami to'lov:",
      checkoutBtn: "Buyurtmani rasmiylashtirish",
      checkoutKicker: "RASMIYLASHTIRISH",
      checkoutTitle: "Buyurtma ma'lumotlari",
      coName: "Ism va familiya",
      coPhone: "Telefon raqami",
      coCity: "Shahar va manzil",
      coDelivery: "Yetkazib berish",
      coPayment: "To'lov turi",
      coSummaryItems: "Mahsulotlar soni:",
      coSummaryPayable: "To'lanadigan summa:",
      confirmOrderBtn: "Buyurtmani tasdiqlash",
      aiOnline: "Ovozli va matnli aqlli stilist",
      addToCart: "Savatchaga",
      quickView: "Ko'rish",
      currency: "so'm",
      toastAddedCart: "Savatchaga qo'shildi",
      toastRemovedCart: "Savatchadan olib tashlandi",
      toastWishlistAdd: "Sevimlilarga qo'shildi",
      toastWishlistRem: "Sevimlilardan olib tashlandi",
      toastCopied: "Promo-kod nusxalandi: AURA20",
      toastOrderSuccess: "Buyurtmangiz qabul qilindi!"
    },
    ru: {
      announcement: "Новая коллекция! Скидка 20% по промокоду <strong>AURA20</strong>",
      copyCode: "Копировать",
      navHome: "Главная",
      navCatalog: "Каталог",
      navOutfit: "Собрать образ",
      navWishlist: "Избранное",
      navOrders: "Заказы",
      heroBadge: "КОЛЛЕКЦИЯ ОСЕНЬ / ЗИМА 2026 QUIET LUXURY",
      heroTitle: "Гармония тихой роскоши и безупречного стиля",
      heroSubtitle: "Более 1050 отобранных моделей верхней одежды, брюк, премиальной обуви и аксессуаров. Создайте идеальный образ с голосовым ИИ-стилистом AURA.",
      heroExploreBtn: "Смотреть каталог",
      heroAiBtn: "Поговорить с AURA AI",
      heroOutfitBtn: "Собрать образ",
      metricProducts: "Уникальных моделей",
      metricAi: "Голосовой ИИ-стилист",
      metricQuality: "Премиум материалы",
      heroFloatingLabel: "Выбор недели",
      catKicker: "ИЗБРАННЫЕ РАЗДЕЛЫ",
      catTitle: "Основные Категории",
      viewAllCatalog: "Смотреть все →",
      itemsWord: "моделей",
      catAll: "Все",
      catOuterwear: "Верхняя одежда",
      catOuterwearDesc: "Куртки, пальто, костюмы, свитеры, худи",
      catPants: "Брюки",
      catPantsDesc: "Джинсы, классика, карго, спорт и шорты",
      catFootwear: "Обувь",
      catFootwearDesc: "Кроссовки, туфли, ботинки, лоферы",
      catAccessories: "Аксессуары",
      catAccessoriesDesc: "Сумки, ремни, часы, очки, головные уборы",
      trendingKicker: "ВЫБОР ПОКУПАТЕЛЕЙ",
      trendingTitle: "Лучшие Модели Недели",
      openFullCatalog: "Весь каталог (1050+) →",
      aiBannerKicker: "ПЕРСОНАЛЬНЫЙ ГОЛОСОВОЙ СТИЛИСТ",
      aiBannerTitle: "Не знаете, что надеть на важное событие?",
      aiBannerDesc: "Обратитесь к AURA AI голосом или текстом: назовите бюджет, погоду и повод — он подберёт идеальные вещи из 1050+ моделей.",
      aiBannerBtn: "Открыть ИИ-стилиста",
      bannerOutfitBtn: "Перейти к конструктору",
      promoCardLabel: "СПЕЦИАЛЬНЫЙ ПРОМОКОД",
      promoCardDesc: "Скидка 20% на весь заказ в корзине",
      copyCodeBtn: "Копировать код",
      catalogKicker: "ПОЛНАЯ КОЛЛЕКЦИЯ",
      catalogTitle: "Эксклюзивный Каталог",
      filterMaxPrice: "Макс. цена:",
      filterSize: "Размер:",
      filterColor: "Цвет:",
      filterSort: "Сортировка:",
      allShort: "Все",
      sortPopular: "Популярные",
      sortPriceAsc: "Сначала дешёвые",
      sortPriceDesc: "Сначала дорогие",
      sortNewest: "Новинки",
      sortRating: "Высокий рейтинг",
      resetFilters: "Сбросить",
      noResultsTitle: "Ничего не найдено",
      noResultsDesc: "Попробуйте изменить фильтры или спросите совет у стилиста AURA AI.",
      outfitKicker: "ИНТЕРАКТИВНАЯ СТУДИЯ",
      outfitTitle: "Собери свой образ",
      outfitSubtitle: "Выберите верх, брюки, обувь и аксессуар — система оценит совместимость и добавит комплект в корзину со скидкой 10%.",
      outfitRandomize: "Умный подбор образа",
      chooseItem: "Выбрать",
      outfitAnalysis: "АНАЛИЗ СТИЛЯ",
      outfitHarmonyTitle: "Совместимость образа",
      colorHarmony: "Гармония цветов",
      styleHarmony: "Единство стиля",
      seasonHarmony: "Сезон и погода",
      outfitBasePrice: "Обычная цена:",
      outfitBundleDiscount: "Скидка за комплект (10%):",
      outfitTotalPrice: "Итого комплект:",
      addOutfitToCart: "Добавить образ в корзину",
      wishlistKicker: "ЛИЧНЫЙ ВЫБОР",
      wishlistTitle: "Избранное",
      clearAll: "Очистить всё",
      wishlistEmptyTitle: "Список избранного пуст",
      wishlistEmptyDesc: "Отмечайте понравившиеся модели сердечком в каталоге.",
      goToCatalog: "Перейти в каталог",
      ordersKicker: "АРХИВ ПОКУПОК",
      ordersTitle: "История Заказов",
      ordersEmptyTitle: "Заказов пока нет",
      ordersEmptyDesc: "Оформите первый заказ через корзину — он появится здесь.",
      footerTagline: "Современная платформа одежды и обуви в стиле Quiet Luxury.",
      footerCatTitle: "Категории",
      footerServiceTitle: "Платформа",
      footerAiLink: "AURA AI Стилист",
      footerPromoTitle: "Промокоды",
      footerRights: "Все права защищены.",
      footerNote: "1050+ Премиум Моделей • Pure HTML5 / CSS3 / ES6+",
      cartTitle: "Корзина",
      cartEmptyTitle: "Корзина пуста",
      cartEmptyDesc: "Добавьте товары из каталога или рекомендаций AURA AI.",
      applyBtn: "Применить",
      subtotal: "Подытог:",
      discount: "Скидка:",
      grandTotal: "К оплате:",
      checkoutBtn: "Оформить заказ",
      checkoutKicker: "ОФОРМЛЕНИЕ",
      checkoutTitle: "Данные заказа",
      coName: "Имя и фамилия",
      coPhone: "Номер телефона",
      coCity: "Город и адрес",
      coDelivery: "Доставка",
      coPayment: "Оплата",
      coSummaryItems: "Товаров:",
      coSummaryPayable: "Итого к оплате:",
      confirmOrderBtn: "Подтвердить заказ",
      aiOnline: "Голосовой и текстовый ИИ-стилист",
      addToCart: "В корзину",
      quickView: "Обзор",
      currency: "сум",
      toastAddedCart: "Добавлено в корзину",
      toastRemovedCart: "Удалено из корзины",
      toastWishlistAdd: "Добавлено в избранное",
      toastWishlistRem: "Удалено из избранного",
      toastCopied: "Промокод скопирован: AURA20",
      toastOrderSuccess: "Ваш заказ оформлен!"
    },
    en: {
      announcement: "New Season! Use promo code <strong>AURA20</strong> for 20% off",
      copyCode: "Copy",
      navHome: "Home",
      navCatalog: "Catalog",
      navOutfit: "Outfit Builder",
      navWishlist: "Wishlist",
      navOrders: "Orders",
      heroBadge: "AUTUMN / WINTER 2026 QUIET LUXURY COLLECTION",
      heroTitle: "Quiet luxury tailored with effortless precision",
      heroSubtitle: "Over 1,050 curated outerwear pieces, tailored trousers, luxury footwear, and refined accessories. Build your signature look with our voice-enabled AURA AI stylist.",
      heroExploreBtn: "Explore Catalog",
      heroAiBtn: "Talk to AURA AI Stylist",
      heroOutfitBtn: "Outfit Builder",
      metricProducts: "Unique pieces",
      metricAi: "Voice AI Stylist",
      metricQuality: "Fine fabrics",
      heroFloatingLabel: "Editor's Pick",
      catKicker: "CURATED DEPARTMENTS",
      catTitle: "Shop by Category",
      viewAllCatalog: "View all →",
      itemsWord: "pieces",
      catAll: "All",
      catOuterwear: "Outerwear & Tops",
      catOuterwearDesc: "Jackets, coats, suits, sweaters, hoodies",
      catPants: "Trousers & Jeans",
      catPantsDesc: "Denim, tailored pants, cargo, joggers, shorts",
      catFootwear: "Footwear",
      catFootwearDesc: "Sneakers, dress shoes, boots, loafers",
      catAccessories: "Accessories",
      catAccessoriesDesc: "Bags, belts, watches, sunglasses, headwear",
      trendingKicker: "MOST DESIRED",
      trendingTitle: "Signature Weekly Picks",
      openFullCatalog: "Full catalog (1050+) →",
      aiBannerKicker: "PERSONAL VOICE STYLIST",
      aiBannerTitle: "Unsure what to wear for your next occasion?",
      aiBannerDesc: "Speak or type to AURA AI with your budget, weather, and occasion — get instant curated picks from 1,050+ pieces.",
      aiBannerBtn: "Launch AI Stylist",
      bannerOutfitBtn: "Try Outfit Builder",
      promoCardLabel: "EXCLUSIVE OFFER",
      promoCardDesc: "Enjoy 20% off your entire cart",
      copyCodeBtn: "Copy code",
      catalogKicker: "COMPLETE ARCHIVE",
      catalogTitle: "Exclusive Catalog",
      filterMaxPrice: "Max price:",
      filterSize: "Size:",
      filterColor: "Color:",
      filterSort: "Sort by:",
      allShort: "All",
      sortPopular: "Popular",
      sortPriceAsc: "Price: Low to High",
      sortPriceDesc: "Price: High to Low",
      sortNewest: "Newest",
      sortRating: "Top Rated",
      resetFilters: "Reset",
      noResultsTitle: "No matching pieces found",
      noResultsDesc: "Try adjusting your filters or ask AURA AI Stylist for tailored suggestions.",
      outfitKicker: "INTERACTIVE STUDIO",
      outfitTitle: "Build Your Outfit",
      outfitSubtitle: "Select top, trousers, footwear, and an accessory — get a live harmony analysis and add the complete bundle with 10% off.",
      outfitRandomize: "Smart Auto-Match",
      chooseItem: "Select",
      outfitAnalysis: "STYLE ANALYSIS",
      outfitHarmonyTitle: "Outfit Compatibility",
      colorHarmony: "Color Harmony",
      styleHarmony: "Style Cohesion",
      seasonHarmony: "Season & Weather",
      outfitBasePrice: "Individual Total:",
      outfitBundleDiscount: "Bundle Discount (10%):",
      outfitTotalPrice: "Bundle Price:",
      addOutfitToCart: "Add Full Outfit to Cart",
      wishlistKicker: "PERSONAL CURATION",
      wishlistTitle: "Your Wishlist",
      clearAll: "Clear all",
      wishlistEmptyTitle: "Your wishlist is empty",
      wishlistEmptyDesc: "Tap the heart icon on any item to save it here.",
      goToCatalog: "Browse Catalog",
      ordersKicker: "PURCHASE ARCHIVE",
      ordersTitle: "Order History",
      ordersEmptyTitle: "No orders placed yet",
      ordersEmptyDesc: "Complete your first checkout to track orders here.",
      footerTagline: "Modern Quiet Luxury apparel and footwear platform crafted for timeless elegance.",
      footerCatTitle: "Categories",
      footerServiceTitle: "Platform",
      footerAiLink: "AURA AI Stylist",
      footerPromoTitle: "Promo Codes",
      footerRights: "All rights reserved.",
      footerNote: "1050+ Curated Pieces • Pure HTML5 / CSS3 / ES6+",
      cartTitle: "Shopping Bag",
      cartEmptyTitle: "Your bag is empty",
      cartEmptyDesc: "Add curated items from the catalog or AURA AI.",
      applyBtn: "Apply",
      subtotal: "Subtotal:",
      discount: "Discount:",
      grandTotal: "Total:",
      checkoutBtn: "Proceed to Checkout",
      checkoutKicker: "CHECKOUT",
      checkoutTitle: "Delivery Details",
      coName: "Full Name",
      coPhone: "Phone Number",
      coCity: "City & Street Address",
      coDelivery: "Delivery Method",
      coPayment: "Payment Method",
      coSummaryItems: "Items:",
      coSummaryPayable: "Total Payable:",
      confirmOrderBtn: "Confirm Order",
      aiOnline: "Voice & text smart stylist",
      addToCart: "Add to Bag",
      quickView: "Quick View",
      currency: "UZS",
      toastAddedCart: "Added to bag",
      toastRemovedCart: "Removed from bag",
      toastWishlistAdd: "Saved to wishlist",
      toastWishlistRem: "Removed from wishlist",
      toastCopied: "Promo code copied: AURA20",
      toastOrderSuccess: "Order confirmed successfully!"
    }
  };

  /* ------------------------------------------------------------------------
     2. VERIFIED EXTERNAL IMAGE BANK (60+ REAL HTTP-200 UNSPLASH URLs)
     Strict Policy: Zero underwear/lingerie. Only outerwear, tops, pants,
     footwear, and accessories. Every URL is full https://... with fallback.
     ------------------------------------------------------------------------ */
  const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80";

  const IMAGE_BANK = {
    kurtkalar: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1727515546577-f7d82a47b51d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1633075708071-14c4406ef497?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515645465-7b60b7242324?auto=format&fit=crop&w=800&q=80"
    ],
    paltolar: [
      "https://images.unsplash.com/photo-1792244210487-e7f7a044493c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1747041942940-195e0e0b6213?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571867424485-369464ed33cc?auto=format&fit=crop&w=800&q=80"
    ],
    kostyumlar: [
      "https://images.unsplash.com/photo-1711385533096-83bd6d587530?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1700940995033-f0102b1f52a3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598915850252-fb07ad1e6768?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1588178454780-441fa5b99fa5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1793416615935-75d4ef46af06?auto=format&fit=crop&w=800&q=80"
    ],
    sviterlar: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545127398-14699f92334b?auto=format&fit=crop&w=800&q=80"
    ],
    xudilar: [
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1619183036291-4dbe7854a859?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80"
    ],
    koylaklar: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1754577060025-9b0831bdc554?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1698885765743-a5e01fcfa58d?auto=format&fit=crop&w=800&q=80"
    ],
    futbolkalar: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=800&q=80"
    ],
    jinsi: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?auto=format&fit=crop&w=800&q=80"
    ],
    klassik_shim: [
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1697659840923-0e6c6c862e8f?auto=format&fit=crop&w=800&q=80"
    ],
    kargo: [
      "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=800&q=80"
    ],
    sport_shim: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=800&q=80"
    ],
    shortilar: [
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1675935726225-5543e0fba822?auto=format&fit=crop&w=800&q=80"
    ],
    krossovkalar: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1770887614743-79d088f6070b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1496202703211-aa28e9500c30?auto=format&fit=crop&w=800&q=80"
    ],
    klassik_tufli: [
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1641893843833-a006778dc00b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1753741821056-abf4de6b206b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1581365116271-53a24977cb44?auto=format&fit=crop&w=800&q=80"
    ],
    botinkalar: [
      "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1558412915-2bd6f9c50249?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1789845137216-5e2dcf981759?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1640654851226-11694753c6e3?auto=format&fit=crop&w=800&q=80"
    ],
    loferlar: [
      "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1777987601447-266e128de448?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515734351777-a9d89b70bff3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1632477575277-ade91dd5d8d5?auto=format&fit=crop&w=800&q=80"
    ],
    kedalar: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1732257119847-4449c364c0fd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1486334803289-1623f249dd1e?auto=format&fit=crop&w=800&q=80"
    ],
    sumkalar: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80"
    ],
    kamarlar: [
      "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1549654929-e63d34779e41?auto=format&fit=crop&w=800&q=80"
    ],
    soatlar: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80"
    ],
    kozoynaklar: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80"
    ],
    bosh_kiyimlar: [
      "https://images.unsplash.com/photo-1533827432537-70133748f5c8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?auto=format&fit=crop&w=800&q=80"
    ]
  };

  /* ------------------------------------------------------------------------
     3. 1050 UNIQUE PRODUCTS GENERATOR (DETERMINISTIC ENGINE)
     ------------------------------------------------------------------------ */
  const BRANDS = [
    "Loro Atelier", "Brunello Studio", "Zegna Heritage", "Brioni Milano",
    "Santoni Craft", "Celine Sartorial", "Theory Minimal", "COS Reserve",
    "Massimo Luxe", "Bottega Sartoria", "Tom Ford Reserve", "Acne Studio",
    "Prada Linea", "Berluti Paris", "Hugo Heritage", "Ralph Sartorial"
  ];

  const COLORS = [
    { key: "black", hex: "#1B1B1D", uz: "Qora", ru: "Чёрный", en: "Obsidian Black" },
    { key: "ivory", hex: "#F2EDE4", uz: "Oq / Fil suyagi", ru: "Молочный", en: "Ivory White" },
    { key: "navy", hex: "#1E2D45", uz: "To'q ko'k", ru: "Тёмно-синий", en: "Midnight Navy" },
    { key: "beige", hex: "#C8B397", uz: "Bej / Qum", ru: "Бежевый", en: "Warm Beige" },
    { key: "brown", hex: "#5C3D28", uz: "Jigarrang", ru: "Коричневый", en: "Espresso Brown" },
    { key: "gray", hex: "#76777A", uz: "Kulrang", ru: "Серый", en: "Slate Gray" },
    { key: "olive", hex: "#4D5B45", uz: "Zaytun yashil", ru: "Оливковый", en: "Olive Green" },
    { key: "burgundy", hex: "#6B2432", uz: "Bordo", ru: "Бордовый", en: "Burgundy" }
  ];

  const MODEL_IMAGES = {
    // Kurtkalar
    "Aero Bomber Kurtka": [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1727515546577-f7d82a47b51d?auto=format&fit=crop&w=800&q=80"
    ],
    "Stormproof Parka Kurtka": [
      "https://images.unsplash.com/photo-1515645465-7b60b7242324?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1633075708071-14c4406ef497?auto=format&fit=crop&w=800&q=80"
    ],
    "Milano Teri Kurtka": [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80"
    ],
    "Denim Atelier Kurtka": [
      "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?auto=format&fit=crop&w=800&q=80"
    ],
    "Urban Puffer Kurtka": [
      "https://images.unsplash.com/photo-1633075708071-14c4406ef497?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1515645465-7b60b7242324?auto=format&fit=crop&w=800&q=80"
    ],
    // Paltolar
    "Cashmere Double-Breasted Palto": [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1747041942940-195e0e0b6213?auto=format&fit=crop&w=800&q=80"
    ],
    "Sartorial Trench Palto": [
      "https://images.unsplash.com/photo-1792244210487-e7f7a044493c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80"
    ],
    "Merino Wool Overcoat": [
      "https://images.unsplash.com/photo-1747041942940-195e0e0b6213?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571867424485-369464ed33cc?auto=format&fit=crop&w=800&q=80"
    ],
    "Belted Atelier Palto": [
      "https://images.unsplash.com/photo-1571867424485-369464ed33cc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1792244210487-e7f7a044493c?auto=format&fit=crop&w=800&q=80"
    ],
    // Kostyumlar
    "Milano Tuxedo Kostyum": [
      "https://images.unsplash.com/photo-1711385533096-83bd6d587530?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80"
    ],
    "Sartorial Ikki Bortli Kostyum": [
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1700940995033-f0102b1f52a3?auto=format&fit=crop&w=800&q=80"
    ],
    "Linen Summer Blazer": [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1598915850252-fb07ad1e6768?auto=format&fit=crop&w=800&q=80"
    ],
    "Executive Wool Kostyum": [
      "https://images.unsplash.com/photo-1588178454780-441fa5b99fa5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1793416615935-75d4ef46af06?auto=format&fit=crop&w=800&q=80"
    ],
    // Sviterlar
    "Cashmere Turtleneck Sviter": [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545127398-14699f92334b?auto=format&fit=crop&w=800&q=80"
    ],
    "Cable-Knit Merino Sviter": [
      "https://images.unsplash.com/photo-1545127398-14699f92334b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80"
    ],
    "Minimalist Crewneck Sviter": [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545127398-14699f92334b?auto=format&fit=crop&w=800&q=80"
    ],
    // Xudilar
    "Heavyweight Loopback Xudi": [
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1619183036291-4dbe7854a859?auto=format&fit=crop&w=800&q=80"
    ],
    "Minimalist Olive Xudi": [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80"
    ],
    "Oversized Atelier Xudi": [
      "https://images.unsplash.com/photo-1619183036291-4dbe7854a859?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80"
    ],
    // Ko'ylaklar
    "Egyptian Cotton Poplin Ko'ylak": [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1754577060025-9b0831bdc554?auto=format&fit=crop&w=800&q=80"
    ],
    "Breeze Linen Rubashka": [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80"
    ],
    "Sartorial Formal Ko'ylak": [
      "https://images.unsplash.com/photo-1754577060025-9b0831bdc554?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1698885765743-a5e01fcfa58d?auto=format&fit=crop&w=800&q=80"
    ],
    // Futbolkalar
    "Supima Essential Futbolka": [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80"
    ],
    "Knit Polo Ko'ylak": [
      "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80"
    ],
    "Boxy Heavy Futbolka": [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=800&q=80"
    ],
    // Jinsi shimlar
    "Selvedge Straight Jinsi": [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?auto=format&fit=crop&w=800&q=80"
    ],
    "Slim Tapered Denim": [
      "https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80"
    ],
    // Klassik shimlar
    "Pleated Wool Klassik Shim": [
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80"
    ],
    "Milano Wide-Leg Shim": [
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1697659840923-0e6c6c862e8f?auto=format&fit=crop&w=800&q=80"
    ],
    // Kargo va Sport shimlar
    "Tactical Ripstop Kargo": [
      "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=800&q=80"
    ],
    "Tech Fleece Sport Shim": [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=800&q=80"
    ],
    // Shortilar
    "Resort Chino Shorti": [
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1675935726225-5543e0fba822?auto=format&fit=crop&w=800&q=80"
    ],
    // Poyabzallar
    "Aura Runner Krossovka": [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80"
    ],
    "Minimalist Leather Sneaker": [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80"
    ],
    "All-Weather Gore Krossovka": [
      "https://images.unsplash.com/photo-1770887614743-79d088f6070b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1496202703211-aa28e9500c30?auto=format&fit=crop&w=800&q=80"
    ],
    "Goodyear Oxford Tufli": [
      "https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1641893843833-a006778dc00b?auto=format&fit=crop&w=800&q=80"
    ],
    "Milano Derby Klassik Tufli": [
      "https://images.unsplash.com/photo-1753741821056-abf4de6b206b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1581365116271-53a24977cb44?auto=format&fit=crop&w=800&q=80"
    ],
    "Chelsea Leather Botinka": [
      "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=800&q=80"
    ],
    "Storm Lug-Sole Botinka": [
      "https://images.unsplash.com/photo-1558412915-2bd6f9c50249?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1789845137216-5e2dcf981759?auto=format&fit=crop&w=800&q=80"
    ],
    "Penny Suede Lofer": [
      "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1777987601447-266e128de448?auto=format&fit=crop&w=800&q=80"
    ],
    "Horsebit Milano Lofer": [
      "https://images.unsplash.com/photo-1515734351777-a9d89b70bff3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1632477575277-ade91dd5d8d5?auto=format&fit=crop&w=800&q=80"
    ],
    "Court Minimalist Keda": [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1732257119847-4449c364c0fd?auto=format&fit=crop&w=800&q=80"
    ],
    // Aksessuarlar
    "Full-Grain Tote Sumka": [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80"
    ],
    "Minimalist Crossbody Sumka": [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1575032617751-6ddec2089882?auto=format&fit=crop&w=800&q=80"
    ],
    "Leather Laptop Backpack": [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80"
    ],
    "Reversible Classic Kamar": [
      "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1549654929-e63d34779e41?auto=format&fit=crop&w=800&q=80"
    ],
    "Chronograph Sapphire Soat": [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80"
    ],
    "Minimalist Dress Soat": [
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80"
    ],
    "Acetate Navigator Ko'zoynak": [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80"
    ],
    "Wool Fedora Shlyapa": [
      "https://images.unsplash.com/photo-1533827432537-70133748f5c8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=800&q=80"
    ],
    "Atelier Baseball Kepka": [
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?auto=format&fit=crop&w=800&q=80"
    ]
  };

  const SUBCATEGORIES = [
    // 1. Ustki kiyimlar (outerwear) - 7 subcategories
    { key: "kurtkalar", cat: "outerwear", uz: "Kurtkalar", ru: "Куртки", en: "Jackets", baseModels: ["Aero Bomber Kurtka", "Stormproof Parka Kurtka", "Milano Teri Kurtka", "Denim Atelier Kurtka", "Urban Puffer Kurtka"], materials: ["Suv o'tkazmaydigan neylon", "Tabiiy Nappa teri", "14oz Yapon denim"], weather: ["rainy", "cool", "cold"], occasion: ["casual", "street", "travel"], style: "smart-casual", priceRange: [580000, 2600000] },
    { key: "paltolar", cat: "outerwear", uz: "Paltolar", ru: "Пальто", en: "Coats", baseModels: ["Cashmere Double-Breasted Palto", "Sartorial Trench Palto", "Merino Wool Overcoat", "Belted Atelier Palto"], materials: ["80% Virgin jun, 20% Kashmer", "100% Italiya kashmeri", "Gabardin paxta"], weather: ["cold", "rainy", "cool"], occasion: ["office", "wedding", "formal", "casual"], style: "quiet-luxury", priceRange: [980000, 4200000] },
    { key: "kostyumlar", cat: "outerwear", uz: "Kostyumlar", ru: "Костюмы", en: "Suits & Blazers", baseModels: ["Milano Tuxedo Kostyum", "Sartorial Ikki Bortli Kostyum", "Linen Summer Blazer", "Executive Wool Kostyum"], materials: ["Super 150s Merino jun", "Ipak va jun aralashmasi", "Nafas oluvchi zig'ir"], weather: ["all", "cool", "warm"], occasion: ["wedding", "office", "formal", "party"], style: "classic", priceRange: [750000, 4500000] },
    { key: "sviterlar", cat: "outerwear", uz: "Sviterlar", ru: "Свитеры", en: "Sweaters", baseModels: ["Cashmere Turtleneck Sviter", "Cable-Knit Merino Sviter", "Minimalist Crewneck Sviter"], materials: ["100% Mo'g'ul kashmeri", "Ekstra nozik merino jun"], weather: ["cold", "cool"], occasion: ["office", "casual", "date"], style: "quiet-luxury", priceRange: [390000, 1850000] },
    { key: "xudilar", cat: "outerwear", uz: "Xudilar", ru: "Худи", en: "Hoodies", baseModels: ["Heavyweight Loopback Xudi", "Minimalist Olive Xudi", "Oversized Atelier Xudi"], materials: ["480gsm organik paxta", "Yumshoq futer paxta"], weather: ["cool", "rainy", "cold"], occasion: ["casual", "sport", "street"], style: "street", priceRange: [290000, 950000] },
    { key: "koylaklar", cat: "outerwear", uz: "Ko'ylaklar", ru: "Рубашки", en: "Dress Shirts", baseModels: ["Egyptian Cotton Poplin Ko'ylak", "Breeze Linen Rubashka", "Sartorial Formal Ko'ylak"], materials: ["100% Misr paxtasi", "Premium zig'ir (Linen)", "Ipak poplin"], weather: ["all", "warm", "hot"], occasion: ["office", "wedding", "formal", "date"], style: "classic", priceRange: [260000, 1200000] },
    { key: "futbolkalar", cat: "outerwear", uz: "Futbolkalar", ru: "Футболки", en: "T-Shirts & Polos", baseModels: ["Supima Essential Futbolka", "Knit Polo Ko'ylak", "Boxy Heavy Futbolka"], materials: ["100% Supima paxta", "Mercerized trikotaj"], weather: ["warm", "hot", "all"], occasion: ["casual", "sport", "travel"], style: "smart-casual", priceRange: [220000, 680000] },

    // 2. Shimlar (pants) - 5 subcategories
    { key: "jinsi", cat: "pants", uz: "Jinsi shimlar", ru: "Джинсы", en: "Denim Jeans", baseModels: ["Selvedge Straight Jinsi", "Slim Tapered Denim"], materials: ["13oz Yapon selvedge denim", "Elastik organik denim"], weather: ["all", "cool", "warm"], occasion: ["casual", "street", "date"], style: "smart-casual", priceRange: [340000, 1350000] },
    { key: "klassik_shim", cat: "pants", uz: "Klassik shimlar", ru: "Классические брюки", en: "Tailored Trousers", baseModels: ["Pleated Wool Klassik Shim", "Milano Wide-Leg Shim"], materials: ["Italiya jun gabardini", "Paxta tvill chino"], weather: ["all", "cool", "warm"], occasion: ["office", "wedding", "formal", "date"], style: "classic", priceRange: [360000, 1650000] },
    { key: "kargo", cat: "pants", uz: "Kargo shimlar", ru: "Брюки карго", en: "Cargo Pants", baseModels: ["Tactical Ripstop Kargo"], materials: ["Mustahkam ripstop paxta", "Suv qaytargich texnik mato"], weather: ["cool", "rainy", "all"], occasion: ["casual", "street", "travel"], style: "street", priceRange: [350000, 1150000] },
    { key: "sport_shim", cat: "pants", uz: "Sport shimlari", ru: "Спортивные брюки", en: "Track Pants", baseModels: ["Tech Fleece Sport Shim"], materials: ["Interlok paxta futer", "Texnik stretch trikotaj"], weather: ["cool", "all", "warm"], occasion: ["sport", "casual", "travel"], style: "sport", priceRange: [280000, 890000] },
    { key: "shortilar", cat: "pants", uz: "Shortilar", ru: "Шорты", en: "Shorts", baseModels: ["Resort Chino Shorti"], materials: ["Yengil zig'ir va paxta", "Tez quriydigan texnik mato"], weather: ["hot", "warm"], occasion: ["casual", "sport", "travel"], style: "smart-casual", priceRange: [220000, 690000] },

    // 3. Oyoq kiyimlar (footwear) - 5 subcategories
    { key: "krossovkalar", cat: "footwear", uz: "Krossovkalar", ru: "Кроссовки", en: "Sneakers", baseModels: ["Aura Runner Krossovka", "Minimalist Leather Sneaker", "All-Weather Gore Krossovka"], materials: ["Tabiiy zamsh va nappa teri", "Suv o'tkazmaydigan membranali to'r"], weather: ["all", "rainy", "warm", "cool"], occasion: ["casual", "sport", "street", "travel"], style: "sport", priceRange: [420000, 2400000] },
    { key: "klassik_tufli", cat: "footwear", uz: "Klassik tuflilar", ru: "Классические туфли", en: "Dress Shoes", baseModels: ["Goodyear Oxford Tufli", "Milano Derby Klassik Tufli"], materials: ["Qo'lda bo'yalgan buzoq terisi", "Laklangan premium teri"], weather: ["all", "cool", "warm"], occasion: ["wedding", "office", "formal", "party"], style: "classic", priceRange: [490000, 3200000] },
    { key: "botinkalar", cat: "footwear", uz: "Botinkalar", ru: "Ботинки", en: "Boots", baseModels: ["Chelsea Leather Botinka", "Storm Lug-Sole Botinka"], materials: ["Suvga chidamli moylangan teri", "Tabiiy zamsh va Vibram taglik"], weather: ["cold", "rainy", "cool"], occasion: ["casual", "office", "street", "travel"], style: "quiet-luxury", priceRange: [650000, 3400000] },
    { key: "loferlar", cat: "footwear", uz: "Loferlar", ru: "Лоферы", en: "Loafers", baseModels: ["Penny Suede Lofer", "Horsebit Milano Lofer"], materials: ["Italiya baxmal zamshi", "Yumshoq nappa teri"], weather: ["warm", "hot", "all"], occasion: ["wedding", "office", "date", "formal", "smart-casual"], style: "quiet-luxury", priceRange: [450000, 2700000] },
    { key: "kedalar", cat: "footwear", uz: "Kedalar", ru: "Кеды", en: "Low-Top Sneakers", baseModels: ["Court Minimalist Keda"], materials: ["Organik kanvas va teri", "Vulkanizatsiya rezina taglik"], weather: ["warm", "hot", "all"], occasion: ["casual", "street", "date"], style: "smart-casual", priceRange: [320000, 1450000] },

    // 4. Aksessuarlar (accessories) - 5 subcategories
    { key: "sumkalar", cat: "accessories", uz: "Sumkalar", ru: "Сумки", en: "Bags", baseModels: ["Full-Grain Tote Sumka", "Minimalist Crossbody Sumka", "Leather Laptop Backpack"], materials: ["Donador buzoq terisi", "Suv o'tkazmaydigan kanvas"], weather: ["all", "rainy"], occasion: ["office", "travel", "casual"], style: "quiet-luxury", priceRange: [480000, 3600000] },
    { key: "kamarlar", cat: "accessories", uz: "Kamarlar", ru: "Ремни", en: "Belts", baseModels: ["Reversible Classic Kamar"], materials: ["Bir bo'lakli Bridle teri", "To'qilgan zamsh"], weather: ["all"], occasion: ["office", "wedding", "formal", "casual"], style: "classic", priceRange: [220000, 950000] },
    { key: "soatlar", cat: "accessories", uz: "Qo'l soatlari", ru: "Наручные часы", en: "Watches", baseModels: ["Chronograph Sapphire Soat", "Minimalist Dress Soat"], materials: ["316L po'lat va sapfir oyna", "Shveytsariya mexanizmi"], weather: ["all"], occasion: ["office", "wedding", "formal", "casual"], style: "quiet-luxury", priceRange: [650000, 4800000] },
    { key: "kozoynaklar", cat: "accessories", uz: "Quyosh ko'zoynaklari", ru: "Солнцезащитные очки", en: "Sunglasses", baseModels: ["Acetate Navigator Ko'zoynak"], materials: ["Italiya Mazzucchelli atsetati", "UV400 polarizatsiya linza"], weather: ["hot", "warm", "all"], occasion: ["casual", "travel", "date"], style: "quiet-luxury", priceRange: [280000, 1650000] },
    { key: "bosh_kiyimlar", cat: "accessories", uz: "Bosh kiyimlar", ru: "Головные уборы", en: "Headwear", baseModels: ["Wool Fedora Shlyapa", "Atelier Baseball Kepka"], materials: ["Yumshoq jun fetr", "Loro paxta tvill"], weather: ["cold", "hot", "warm", "all"], occasion: ["casual", "street", "travel"], style: "smart-casual", priceRange: [220000, 880000] }
  ];

  // Seeded PRNG so 1050 products remain identical across page refreshes
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function generateCatalog(totalCount = 1050) {
    const rand = mulberry32(20261208);
    const products = [];
    const editions = ["Atelier", "Signature", "Reserve", "Milano", "Studio", "Heritage", "Noir", "Edition"];

    for (let i = 0; i < totalCount; i++) {
      const sub = SUBCATEGORIES[i % SUBCATEGORIES.length];
      const brand = BRANDS[Math.floor(rand() * BRANDS.length)];
      const color = COLORS[Math.floor(rand() * COLORS.length)];
      const baseModel = sub.baseModels[Math.floor(rand() * sub.baseModels.length)];
      const edition = editions[Math.floor(rand() * editions.length)];
      const modelNum = Math.floor(i / SUBCATEGORIES.length) + 1;

      const imgs = MODEL_IMAGES[baseModel] || IMAGE_BANK[sub.key];
      const primaryImg = imgs[0];
      const secondaryImg = imgs[1] || imgs[0] || FALLBACK_IMAGE;

      const [minP, maxP] = sub.priceRange;
      const rawPrice = minP + rand() * (maxP - minP);
      const price = Math.round(rawPrice / 10000) * 10000;
      const hasDiscount = rand() < 0.24;
      const oldPrice = hasDiscount ? Math.round((price * (1.15 + rand() * 0.15)) / 10000) * 10000 : null;

      let sizes;
      if (sub.cat === "footwear") {
        const allShoe = ["39", "40", "41", "42", "43", "44", "45"];
        const start = Math.floor(rand() * 2);
        sizes = allShoe.slice(start, 7 - Math.floor(rand() * 2));
      } else if (sub.cat === "accessories") {
        sizes = sub.key === "kamarlar" ? ["M (95cm)", "L (105cm)", "XL (115cm)"] : ["One Size"];
      } else {
        const allCloth = ["S", "M", "L", "XL", "XXL"];
        sizes = rand() < 0.18 ? allCloth.slice(0, 4) : allCloth;
      }

      const material = sub.materials[Math.floor(rand() * sub.materials.length)];
      const rating = Number((4.5 + rand() * 0.5).toFixed(1));
      const reviewsCount = Math.floor(14 + rand() * 190);
      const popularity = Math.floor(rand() * 1000) + (hasDiscount ? 150 : 0);
      const isNew = rand() < 0.22;
      let badge = null;
      if (hasDiscount) {
        const pct = Math.round(((oldPrice - price) / oldPrice) * 100);
        badge = `-${pct}%`;
      } else if (isNew) {
        badge = "New";
      } else if (popularity > 860) {
        badge = "Bestseller";
      }

      const title = `${brand.split(" ")[0]} ${baseModel} ${edition} #${String(modelNum).padStart(2, "0")}`;

      products.push({
        id: `AURA-${1001 + i}`,
        index: i,
        name: title,
        brand,
        category: sub.cat,
        subcategory: sub.key,
        subcategoryLabels: { uz: sub.uz, ru: sub.ru, en: sub.en },
        price,
        oldPrice,
        color: color.key,
        colorHex: color.hex,
        colorLabels: { uz: color.uz, ru: color.ru, en: color.en },
        sizes,
        material,
        weather: sub.weather,
        occasion: sub.occasion,
        style: sub.style,
        image: primaryImg,
        hoverImage: secondaryImg,
        rating,
        reviewsCount,
        popularity,
        isNew,
        badge,
        description: `${brand} ustaxonasida ${material.toLowerCase()}dan tayyorlangan ${sub.uz.toLowerCase()} kolleksiyasining ${color.uz.toLowerCase()} rangli premium modeli. ${sub.occasion.includes("wedding") ? "To'y, tantana va rasmiy uchrashuvlar uchun ideal." : "Kundalik va zamonaviy shahar uslubi uchun benuqson tanlov."}`
      });
    }
    return products;
  }

  const CATALOG = generateCatalog(1050);
  const CATALOG_MAP = new Map(CATALOG.map(p => [p.id, p]));

  /* ------------------------------------------------------------------------
     4. STATE & LOCALSTORAGE PERSISTENCE
     ------------------------------------------------------------------------ */
  const STORAGE_KEYS = {
    CART: "aura_luxe_cart_v1",
    WISHLIST: "aura_luxe_wishlist_v1",
    ORDERS: "aura_luxe_orders_v1",
    PROMO: "aura_luxe_promo_v1",
    THEME: "aura_luxe_theme_v1",
    LANG: "aura_luxe_lang_v1",
    AI_HISTORY: "aura_luxe_ai_history_v1",
    AI_MEMORY: "aura_luxe_ai_memory_v1",
    OUTFIT: "aura_luxe_outfit_v1"
  };

  const PROMO_CODES = {
    AURA20: 0.20,
    WELCOME15: 0.15,
    LUXE10: 0.10
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      console.warn("localStorage error:", e);
    }
  }

  const state = {
    lang: localStorage.getItem(STORAGE_KEYS.LANG) || "uz",
    theme: localStorage.getItem(STORAGE_KEYS.THEME) || "light",
    view: "home",
    cart: loadJSON(STORAGE_KEYS.CART, []),
    wishlist: loadJSON(STORAGE_KEYS.WISHLIST, []),
    orders: loadJSON(STORAGE_KEYS.ORDERS, []),
    promo: localStorage.getItem(STORAGE_KEYS.PROMO) || "",
    outfit: loadJSON(STORAGE_KEYS.OUTFIT, null),
    filters: {
      search: "",
      category: "all",
      subcategory: "all",
      maxPrice: 5000000,
      size: "all",
      color: "all",
      sort: "popular",
      page: 1,
      perPage: 24
    },
    ai: {
      isOpen: false,
      ttsEnabled: true,
      listening: false,
      history: loadJSON(STORAGE_KEYS.AI_HISTORY, []),
      memory: loadJSON(STORAGE_KEYS.AI_MEMORY, {
        name: null,
        size: null,
        shoeSize: null,
        preferredColor: null,
        budget: null,
        occasion: null,
        weather: null,
        lastCategory: null,
        lastSubs: [],
        shownIds: []
      })
    }
  };

  /* ------------------------------------------------------------------------
     5. UTILITY HELPERS
     ------------------------------------------------------------------------ */
  function formatPrice(amount) {
    const unit = I18N[state.lang].currency;
    return `${Number(amount).toLocaleString("en-US")} ${unit}`;
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(message) {
    const container = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<span class="toast-dot"></span><span>${escapeHTML(message)}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(10px)";
      el.style.transition = "all 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 2700);
  }

  /* ------------------------------------------------------------------------
     6. THEME & LANGUAGE MANAGEMENT
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }

  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem(STORAGE_KEYS.LANG, lang);
    document.documentElement.lang = lang;

    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        if (dict[key].includes("<strong>")) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    // Update placeholders cleanly
    const searchInput = document.getElementById("catalogSearchInput");
    if (searchInput) {
      searchInput.placeholder = lang === "ru"
        ? "Поиск по названию, бренду или ткани (например: Пальто, Кроссовки, Кашемир)..."
        : lang === "en"
          ? "Search by title, brand, fabric, or style (e.g. Coat, Sneakers, Cashmere)..."
          : "Nom, brend, mato yoki uslub bo'yicha qidiring (masalan: Palto, Krossovka, Kashmer)...";
    }
    const aiInput = document.getElementById("aiTextInput");
    if (aiInput) {
      aiInput.placeholder = lang === "ru"
        ? "Напишите вопрос или нажмите на микрофон..."
        : lang === "en"
          ? "Type your style question or tap the mic..."
          : "Savolingizni yozing yoki mikrofonga gapiring...";
    }

    renderSubcategoryPills();
    renderColorSwatches();
    renderHomeFeatured();
    renderCatalog();
    renderOutfitBuilder();
    renderWishlist();
    renderOrders();
    renderCart();
    renderAiMemoryBar();
  }

  /* ------------------------------------------------------------------------
     7. SPA NAVIGATION
     ------------------------------------------------------------------------ */
  function switchView(viewName) {
    state.view = viewName;
    document.querySelectorAll(".spa-view").forEach(v => {
      v.classList.toggle("active", v.id === `view-${viewName}`);
    });
    document.querySelectorAll(".nav-link, .mobile-nav-link").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.nav === viewName);
    });

    if (viewName === "catalog") renderCatalog();
    if (viewName === "outfit") renderOutfitBuilder();
    if (viewName === "wishlist") renderWishlist();
    if (viewName === "orders") renderOrders();

    window.scrollTo({ top: 0, behavior: "smooth" });
    closeMobileMenu();
  }

  function jumpToCategory(category, subcategory = "all") {
    state.filters.category = category;
    state.filters.subcategory = subcategory;
    state.filters.page = 1;
    document.querySelectorAll(".cat-tab").forEach(t => {
      t.classList.toggle("active", t.dataset.cat === category);
    });
    renderSubcategoryPills();
    switchView("catalog");
  }

  /* ------------------------------------------------------------------------
     8. PRODUCT CARD RENDERER (WITH HOVER ZOOM + IMAGE SWAP + FALLBACK)
     ------------------------------------------------------------------------ */
  function createProductCardHTML(p) {
    const isWished = state.wishlist.includes(p.id);
    const dict = I18N[state.lang];
    const colorName = p.colorLabels[state.lang] || p.colorLabels.uz;
    const subName = p.subcategoryLabels[state.lang] || p.subcategoryLabels.uz;

    return `
      <article class="product-card" data-id="${p.id}">
        <div class="product-media" data-action="quick-view" data-id="${p.id}">
          <img class="product-img-primary" src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy"
            onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
          <img class="product-img-secondary" src="${p.hoverImage}" alt="${escapeHTML(p.name)}" loading="lazy"
            onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
          <div class="product-badges">
            ${p.badge ? `<span class="badge-pill ${p.badge.startsWith('-') ? 'accent' : ''}">${escapeHTML(p.badge)}</span>` : ""}
          </div>
          <button type="button" class="wishlist-btn ${isWished ? "active" : ""}" data-action="wishlist" data-id="${p.id}" aria-label="Wishlist">
            ${isWished ? "♥" : "♡"}
          </button>
          <div class="product-quick-actions">
            <button type="button" class="qa-btn" data-action="quick-view" data-id="${p.id}">${dict.quickView}</button>
            <button type="button" class="qa-btn primary" data-action="add-cart" data-id="${p.id}">${dict.addToCart}</button>
          </div>
        </div>
        <div class="product-info">
          <div class="product-meta-top">
            <span class="product-brand">${escapeHTML(p.brand)}</span>
            <span class="product-rating">★ ${p.rating}</span>
          </div>
          <h3 class="product-title" data-action="quick-view" data-id="${p.id}">${escapeHTML(p.name)}</h3>
          <div class="product-sub-meta">
            <span class="color-dot" style="background:${p.colorHex}"></span>
            <span>${escapeHTML(subName)} • ${escapeHTML(colorName)}</span>
          </div>
          <div class="product-price-row">
            <span class="price-current">${formatPrice(p.price)}</span>
            ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ""}
          </div>
        </div>
      </article>
    `;
  }

  function renderHomeFeatured() {
    const grid = document.getElementById("homeFeaturedGrid");
    if (!grid) return;
    // Pick 8 diverse items across categories
    const picks = [
      CATALOG.find(p => p.subcategory === "paltolar"),
      CATALOG.find(p => p.subcategory === "kostyumlar"),
      CATALOG.find(p => p.subcategory === "kurtkalar"),
      CATALOG.find(p => p.subcategory === "klassik_shim"),
      CATALOG.find(p => p.subcategory === "krossovkalar"),
      CATALOG.find(p => p.subcategory === "botinkalar"),
      CATALOG.find(p => p.subcategory === "soatlar"),
      CATALOG.find(p => p.subcategory === "sumkalar")
    ].filter(Boolean);
    grid.innerHTML = picks.map(createProductCardHTML).join("");
  }

  /* ------------------------------------------------------------------------
     9. CATALOG FILTERING, SORTING & PAGINATION
     ------------------------------------------------------------------------ */
  function renderSubcategoryPills() {
    const container = document.getElementById("subcategoryPills");
    if (!container) return;
    const cat = state.filters.category;
    const subs = cat === "all" ? SUBCATEGORIES : SUBCATEGORIES.filter(s => s.cat === cat);
    const allLabel = I18N[state.lang].allShort;

    container.innerHTML = `
      <button type="button" class="mini-pill ${state.filters.subcategory === "all" ? "active" : ""}" data-sub="all">${allLabel}</button>
      ${subs.map(s => `
        <button type="button" class="mini-pill ${state.filters.subcategory === s.key ? "active" : ""}" data-sub="${s.key}">
          ${escapeHTML(s[state.lang] || s.uz)}
        </button>
      `).join("")}
    `;
  }

  function renderColorSwatches() {
    const container = document.getElementById("colorFilterSwatches");
    if (!container) return;
    const allLabel = I18N[state.lang].allShort;
    container.innerHTML = `
      <button type="button" class="color-swatch-btn all-colors ${state.filters.color === "all" ? "active" : ""}" data-color="all">${allLabel}</button>
      ${COLORS.map(c => `
        <button type="button" class="color-swatch-btn ${state.filters.color === c.key ? "active" : ""}"
          data-color="${c.key}" style="background:${c.hex}" title="${escapeHTML(c[state.lang] || c.uz)}"></button>
      `).join("")}
    `;
  }

  function getFilteredCatalog() {
    const f = state.filters;
    const q = f.search.trim().toLowerCase();

    let list = CATALOG.filter(p => {
      if (f.category !== "all" && p.category !== f.category) return false;
      if (f.subcategory !== "all" && p.subcategory !== f.subcategory) return false;
      if (p.price > f.maxPrice) return false;
      if (f.color !== "all" && p.color !== f.color) return false;
      if (f.size !== "all" && !p.sizes.includes(f.size)) return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.material} ${p.subcategoryLabels.uz} ${p.subcategoryLabels.ru} ${p.subcategoryLabels.en} ${p.colorLabels.uz} ${p.occasion.join(" ")} ${p.weather.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (f.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (f.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (f.sort === "newest") list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || b.index - a.index);
    else if (f.sort === "rating") list.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
    else list.sort((a, b) => b.popularity - a.popularity);

    return list;
  }

  function renderCatalog() {
    const grid = document.getElementById("catalogGrid");
    const empty = document.getElementById("catalogEmptyState");
    const info = document.getElementById("catalogResultsInfo");
    const pagEl = document.getElementById("catalogPagination");
    if (!grid) return;

    const filtered = getFilteredCatalog();
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / state.filters.perPage));
    if (state.filters.page > totalPages) state.filters.page = totalPages;

    const start = (state.filters.page - 1) * state.filters.perPage;
    const pageItems = filtered.slice(start, start + state.filters.perPage);

    if (info) {
      info.textContent = state.lang === "ru"
        ? `Найдено: ${total} из ${CATALOG.length}`
        : state.lang === "en"
          ? `Showing ${total} of ${CATALOG.length} pieces`
          : `${CATALOG.length} tadan ${total} ta mahsulot`;
    }

    if (total === 0) {
      grid.innerHTML = "";
      empty.hidden = false;
      pagEl.innerHTML = "";
      return;
    }

    empty.hidden = true;
    grid.innerHTML = pageItems.map(createProductCardHTML).join("");
    renderPagination(totalPages);
  }

  function renderPagination(totalPages) {
    const pagEl = document.getElementById("catalogPagination");
    if (!pagEl) return;
    if (totalPages <= 1) {
      pagEl.innerHTML = "";
      return;
    }

    const cur = state.filters.page;
    const pages = [];
    pages.push(1);
    if (cur > 3) pages.push("...");
    for (let p = Math.max(2, cur - 1); p <= Math.min(totalPages - 1, cur + 1); p++) {
      pages.push(p);
    }
    if (cur < totalPages - 2) pages.push("...");
    if (totalPages > 1) pages.push(totalPages);

    pagEl.innerHTML = `
      <button type="button" class="page-btn" data-page="${cur - 1}" ${cur === 1 ? "disabled" : ""}>←</button>
      ${pages.map(p => p === "..."
        ? `<span class="page-ellipsis">…</span>`
        : `<button type="button" class="page-btn ${p === cur ? "active" : ""}" data-page="${p}">${p}</button>`
      ).join("")}
      <button type="button" class="page-btn" data-page="${cur + 1}" ${cur === totalPages ? "disabled" : ""}>→</button>
    `;
  }

  function resetCatalogFilters() {
    state.filters = {
      search: "",
      category: "all",
      subcategory: "all",
      maxPrice: 5000000,
      size: "all",
      color: "all",
      sort: "popular",
      page: 1,
      perPage: 24
    };
    document.getElementById("catalogSearchInput").value = "";
    document.getElementById("clearSearchBtn").hidden = true;
    document.getElementById("priceMaxRange").value = 5000000;
    document.getElementById("priceMaxDisplay").textContent = formatPrice(5000000);
    document.getElementById("catalogSortSelect").value = "popular";
    document.querySelectorAll(".cat-tab").forEach(b => b.classList.toggle("active", b.dataset.cat === "all"));
    document.querySelectorAll("#sizeFilterPills .mini-pill").forEach(b => b.classList.toggle("active", b.dataset.size === "all"));
    renderSubcategoryPills();
    renderColorSwatches();
    renderCatalog();
  }

  /* ------------------------------------------------------------------------
     10. QUICK VIEW MODAL (WITH SIMILAR ITEMS RECOMMENDATIONS)
     ------------------------------------------------------------------------ */
  function openQuickView(productId) {
    const p = CATALOG_MAP.get(productId);
    if (!p) return;

    const modal = document.getElementById("quickViewModal");
    const content = document.getElementById("quickViewContent");
    const dict = I18N[state.lang];
    const isWished = state.wishlist.includes(p.id);

    // Find 4 similar items (same subcategory or complementary style)
    const similar = CATALOG
      .filter(item => item.id !== p.id && (item.subcategory === p.subcategory || item.style === p.style))
      .slice(0, 4);

    content.innerHTML = `
      <div class="qv-grid">
        <div>
          <div class="qv-gallery-main">
            <img id="qvMainImg" src="${p.image}" alt="${escapeHTML(p.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
          </div>
          <div class="qv-thumbs">
            <button type="button" class="qv-thumb active" data-img="${p.image}">
              <img src="${p.image}" alt="View 1" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
            </button>
            <button type="button" class="qv-thumb" data-img="${p.hoverImage}">
              <img src="${p.hoverImage}" alt="View 2" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
            </button>
          </div>
        </div>
        <div class="qv-details">
          <span class="section-kicker">${escapeHTML(p.brand)} • ${escapeHTML(p.id)}</span>
          <h2>${escapeHTML(p.name)}</h2>
          <div class="product-rating">★ ${p.rating} (${p.reviewsCount} ta baho)</div>
          <div class="qv-price-wrap">
            <span class="qv-price">${formatPrice(p.price)}</span>
            ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ""}
          </div>
          <p>${escapeHTML(p.description)}</p>
          <div class="qv-specs">
            <div><strong>Mato / Tarkibi:</strong> ${escapeHTML(p.material)}</div>
            <div><strong>Rang:</strong> <span class="color-dot" style="background:${p.colorHex}"></span> ${escapeHTML(p.colorLabels[state.lang] || p.colorLabels.uz)}</div>
            <div><strong>Uslub:</strong> ${escapeHTML(p.style)} • <strong>Mavsum:</strong> ${escapeHTML(p.weather.join(", "))}</div>
          </div>
          <div>
            <strong>${dict.filterSize}</strong>
            <div class="qv-sizes" id="qvSizeGroup">
              ${p.sizes.map((s, idx) => `<button type="button" class="qv-size-btn ${idx === 0 ? "active" : ""}" data-size="${escapeHTML(s)}">${escapeHTML(s)}</button>`).join("")}
            </div>
          </div>
          <div class="qv-actions">
            <button type="button" class="btn btn-primary" id="qvAddToCartBtn" data-id="${p.id}">${dict.addToCart}</button>
            <button type="button" class="btn btn-outline" id="qvWishlistBtn" data-id="${p.id}">
              ${isWished ? "♥ Sevimlilarda" : "♡ Sevimlilarga"}
            </button>
          </div>
        </div>
      </div>
      <div class="qv-similar">
        <h3>O'xshash va mos keluvchi modellar</h3>
        <div class="qv-similar-grid">
          ${similar.map(sim => `
            <div class="qv-sim-card" data-sim-id="${sim.id}">
              <img src="${sim.image}" alt="${escapeHTML(sim.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
              <div>
                <strong>${escapeHTML(sim.name)}</strong>
                <div>${formatPrice(sim.price)}</div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    // Bind Quick View internal events
    content.querySelectorAll(".qv-thumb").forEach(btn => {
      btn.addEventListener("click", () => {
        content.querySelectorAll(".qv-thumb").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("qvMainImg").src = btn.dataset.img;
      });
    });

    content.querySelectorAll(".qv-size-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        content.querySelectorAll(".qv-size-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    document.getElementById("qvAddToCartBtn").addEventListener("click", () => {
      const selectedSize = content.querySelector(".qv-size-btn.active")?.dataset.size || p.sizes[0];
      addToCart(p.id, selectedSize);
    });

    document.getElementById("qvWishlistBtn").addEventListener("click", () => {
      toggleWishlist(p.id);
      const nowWished = state.wishlist.includes(p.id);
      document.getElementById("qvWishlistBtn").textContent = nowWished ? "♥ Sevimlilarda" : "♡ Sevimlilarga";
    });

    content.querySelectorAll(".qv-sim-card").forEach(card => {
      card.addEventListener("click", () => openQuickView(card.dataset.simId));
    });

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeQuickView() {
    const modal = document.getElementById("quickViewModal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  /* ------------------------------------------------------------------------
     11. CART, PROMO CODES, CHECKOUT & ORDERS HISTORY
     ------------------------------------------------------------------------ */
  function addToCart(productId, size = null, quiet = false) {
    const p = CATALOG_MAP.get(productId);
    if (!p) return;
    const chosenSize = size || p.sizes[Math.min(1, p.sizes.length - 1)] || p.sizes[0];

    const existing = state.cart.find(item => item.productId === productId && item.size === chosenSize);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ productId, size: chosenSize, qty: 1 });
    }
    saveJSON(STORAGE_KEYS.CART, state.cart);
    renderCart();
    if (!quiet) showToast(`${p.name} — ${I18N[state.lang].toastAddedCart}`);
  }

  function updateCartQty(index, delta) {
    const item = state.cart[index];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart.splice(index, 1);
      showToast(I18N[state.lang].toastRemovedCart);
    }
    saveJSON(STORAGE_KEYS.CART, state.cart);
    renderCart();
  }

  function getCartMetrics() {
    let subtotal = 0;
    let totalCount = 0;
    state.cart.forEach(item => {
      const p = CATALOG_MAP.get(item.productId);
      if (p) {
        subtotal += p.price * item.qty;
        totalCount += item.qty;
      }
    });
    const discountRate = PROMO_CODES[state.promo] || 0;
    const discount = Math.round(subtotal * discountRate);
    const total = Math.max(0, subtotal - discount);
    return { subtotal, discountRate, discount, total, totalCount };
  }

  function renderCart() {
    const list = document.getElementById("cartItemsList");
    const empty = document.getElementById("cartEmptyState");
    const footer = document.getElementById("cartFooter");
    const badge = document.getElementById("cartCountBadge");
    const summary = document.getElementById("cartItemsSummary");

    const metrics = getCartMetrics();
    badge.textContent = metrics.totalCount;
    if (summary) summary.textContent = `${metrics.totalCount} ta mahsulot`;

    if (state.cart.length === 0) {
      list.innerHTML = "";
      empty.hidden = false;
      footer.hidden = true;
      return;
    }

    empty.hidden = true;
    footer.hidden = false;

    list.innerHTML = state.cart.map((item, idx) => {
      const p = CATALOG_MAP.get(item.productId);
      if (!p) return "";
      return `
        <div class="cart-item">
          <img src="${p.image}" alt="${escapeHTML(p.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
          <div class="cart-item-info">
            <h4>${escapeHTML(p.name)}</h4>
            <div class="cart-item-meta">${escapeHTML(p.brand)} • ${escapeHTML(item.size)}</div>
            <div class="cart-item-controls">
              <div class="qty-box">
                <button type="button" data-cart-dec="${idx}">−</button>
                <span>${item.qty}</span>
                <button type="button" data-cart-inc="${idx}">+</button>
              </div>
              <strong>${formatPrice(p.price * item.qty)}</strong>
              <button type="button" class="remove-cart-btn" data-cart-del="${idx}">✕</button>
            </div>
          </div>
        </div>
      `;
    }).join("");

    document.getElementById("cartSubtotal").textContent = formatPrice(metrics.subtotal);
    const discLine = document.getElementById("cartDiscountLine");
    if (metrics.discount > 0) {
      discLine.hidden = false;
      document.getElementById("cartDiscountVal").textContent = `-${formatPrice(metrics.discount)} (${state.promo})`;
    } else {
      discLine.hidden = true;
    }
    document.getElementById("cartTotal").textContent = formatPrice(metrics.total);

    const promoInput = document.getElementById("promoCodeInput");
    if (promoInput && state.promo && !promoInput.value) {
      promoInput.value = state.promo;
    }
  }

  function applyPromoCode(rawCode) {
    const code = (rawCode || "").trim().toUpperCase();
    const statusEl = document.getElementById("promoStatusMsg");
    if (!code) {
      state.promo = "";
      localStorage.removeItem(STORAGE_KEYS.PROMO);
      statusEl.textContent = "";
      renderCart();
      return;
    }

    if (PROMO_CODES[code]) {
      state.promo = code;
      localStorage.setItem(STORAGE_KEYS.PROMO, code);
      statusEl.className = "promo-status ok";
      statusEl.textContent = `✓ ${code} qo'llandi (${Math.round(PROMO_CODES[code] * 100)}% chegirma)!`;
      renderCart();
      showToast(`${code} promo-kodi faollashtirildi!`);
    } else {
      statusEl.className = "promo-status err";
      statusEl.textContent = "Noto'g'ri kod. Sinab ko'ring: AURA20, WELCOME15, LUXE10";
    }
  }

  function openCartDrawer() {
    document.getElementById("cartDrawer").classList.add("open");
    document.getElementById("cartBackdrop").classList.add("open");
  }

  function closeCartDrawer() {
    document.getElementById("cartDrawer").classList.remove("open");
    document.getElementById("cartBackdrop").classList.remove("open");
  }

  function openCheckoutModal() {
    if (state.cart.length === 0) return;
    const metrics = getCartMetrics();
    document.getElementById("coItemsCount").textContent = `${metrics.totalCount} ta`;
    document.getElementById("coTotalAmount").textContent = formatPrice(metrics.total);
    closeCartDrawer();
    document.getElementById("checkoutModal").classList.add("open");
  }

  function closeCheckoutModal() {
    document.getElementById("checkoutModal").classList.remove("open");
  }

  function submitOrder(e) {
    e.preventDefault();
    const metrics = getCartMetrics();
    if (metrics.totalCount === 0) return;

    const order = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleString("uz-UZ"),
      customer: {
        name: document.getElementById("coName").value.trim(),
        phone: document.getElementById("coPhone").value.trim(),
        city: document.getElementById("coCity").value.trim()
      },
      delivery: document.getElementById("coDelivery").value,
      payment: document.getElementById("coPayment").value,
      promo: state.promo || null,
      subtotal: metrics.subtotal,
      discount: metrics.discount,
      total: metrics.total,
      items: state.cart.map(c => {
        const p = CATALOG_MAP.get(c.productId);
        return {
          id: c.productId,
          name: p ? p.name : c.productId,
          image: p ? p.image : FALLBACK_IMAGE,
          price: p ? p.price : 0,
          size: c.size,
          qty: c.qty
        };
      })
    };

    state.orders.unshift(order);
    saveJSON(STORAGE_KEYS.ORDERS, state.orders);

    state.cart = [];
    saveJSON(STORAGE_KEYS.CART, state.cart);
    renderCart();
    updateNavBadges();
    closeCheckoutModal();
    document.getElementById("checkoutForm").reset();
    showToast(`${I18N[state.lang].toastOrderSuccess} (${order.id})`);
    switchView("orders");
  }

  function renderOrders() {
    const list = document.getElementById("ordersList");
    const empty = document.getElementById("ordersEmptyState");
    updateNavBadges();
    if (!list) return;

    if (state.orders.length === 0) {
      list.innerHTML = "";
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    list.innerHTML = state.orders.map(ord => `
      <article class="order-card glass-panel">
        <div class="order-top">
          <div>
            <strong>${escapeHTML(ord.id)}</strong>
            <div style="font-size:0.8rem;color:var(--text-muted)">${escapeHTML(ord.date)} • ${escapeHTML(ord.customer.city)}</div>
          </div>
          <span class="order-status-pill">✓ Tasdiqlangan</span>
          <strong>${formatPrice(ord.total)}</strong>
        </div>
        <div class="order-items-strip">
          ${ord.items.map(it => `
            <div class="order-mini-item">
              <img src="${it.image}" alt="${escapeHTML(it.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
              <div>
                <div><strong>${escapeHTML(it.name)}</strong></div>
                <div style="color:var(--text-muted)">${escapeHTML(it.size)} × ${it.qty}</div>
              </div>
            </div>
          `).join("")}
        </div>
      </article>
    `).join("");
  }

  /* ------------------------------------------------------------------------
     12. WISHLIST MANAGEMENT
     ------------------------------------------------------------------------ */
  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    if (idx >= 0) {
      state.wishlist.splice(idx, 1);
      showToast(I18N[state.lang].toastWishlistRem);
    } else {
      state.wishlist.push(productId);
      showToast(I18N[state.lang].toastWishlistAdd);
    }
    saveJSON(STORAGE_KEYS.WISHLIST, state.wishlist);
    updateNavBadges();
    document.querySelectorAll(`.wishlist-btn[data-id="${productId}"]`).forEach(btn => {
      const active = state.wishlist.includes(productId);
      btn.classList.toggle("active", active);
      btn.textContent = active ? "♥" : "♡";
    });
    if (state.view === "wishlist") renderWishlist();
  }

  function renderWishlist() {
    const grid = document.getElementById("wishlistGrid");
    const empty = document.getElementById("wishlistEmptyState");
    updateNavBadges();
    if (!grid) return;

    const items = state.wishlist.map(id => CATALOG_MAP.get(id)).filter(Boolean);
    if (items.length === 0) {
      grid.innerHTML = "";
      empty.hidden = false;
      return;
    }
    empty.hidden = true;
    grid.innerHTML = items.map(createProductCardHTML).join("");
  }

  function updateNavBadges() {
    const wBadge = document.getElementById("navWishlistCount");
    const oBadge = document.getElementById("navOrdersCount");
    if (wBadge) wBadge.textContent = state.wishlist.length;
    if (oBadge) oBadge.textContent = state.orders.length;
  }

  /* ------------------------------------------------------------------------
     13. OUTFIT BUILDER ("O'Z OBRAZINGNI YIG'")
     ------------------------------------------------------------------------ */
  function ensureDefaultOutfit() {
    if (state.outfit && state.outfit.outerwear && state.outfit.pants && state.outfit.footwear) return;
    const top = CATALOG.find(p => p.subcategory === "paltolar" && p.color === "beige") || CATALOG.find(p => p.category === "outerwear");
    const pants = CATALOG.find(p => p.subcategory === "klassik_shim" && p.color === "black") || CATALOG.find(p => p.category === "pants");
    const shoes = CATALOG.find(p => p.subcategory === "loferlar" && p.color === "brown") || CATALOG.find(p => p.category === "footwear");
    const acc = CATALOG.find(p => p.subcategory === "soatlar") || CATALOG.find(p => p.category === "accessories");
    state.outfit = {
      outerwear: top.id,
      pants: pants.id,
      footwear: shoes.id,
      accessories: acc.id
    };
    saveJSON(STORAGE_KEYS.OUTFIT, state.outfit);
  }

  function computeOutfitCompatibility(items) {
    const valid = items.filter(Boolean);
    if (valid.length < 2) return { overall: 75, color: 75, style: 75, season: 75, verdict: "Tanlovni davom ettiring", desc: "Kamida 3 ta qismni tanlang." };

    const neutrals = new Set(["black", "ivory", "navy", "beige", "brown", "gray"]);
    const nonNeutrals = valid.filter(p => !neutrals.has(p.color));
    let colorScore = 96;
    if (nonNeutrals.length >= 2) {
      const uniqueAccents = new Set(nonNeutrals.map(p => p.color));
      colorScore = uniqueAccents.size === 1 ? 92 : 76;
    }

    const styles = new Set(valid.map(p => p.style));
    let styleScore = 95;
    if (styles.has("classic") && styles.has("sport")) styleScore = 68;
    else if (styles.size === 1) styleScore = 98;
    else if (styles.size === 2) styleScore = 91;
    else styleScore = 82;

    const hasHot = valid.some(p => p.weather.includes("hot") && !p.weather.includes("all"));
    const hasCold = valid.some(p => p.weather.includes("cold") && !p.weather.includes("all"));
    let seasonScore = 94;
    if (hasHot && hasCold) seasonScore = 64;

    const overall = Math.round((colorScore + styleScore + seasonScore) / 3);
    let verdict = "Mukammal Quiet Luxury uyg'unligi";
    let desc = "Ranglar, mato va uslub bir-birini professional darajada to'ldirmoqda.";
    if (overall < 78) {
      verdict = "Dadil eklektik uyg'unlik";
      desc = "Klassik va sport elementlar aralashgan — bir xil uslubdagi poyabzal yoki shim yanada yaxshi mos tushadi.";
    } else if (overall < 90) {
      verdict = "Zamonaviy Smart-Casual balans";
      desc = "Kundalik uchrashuv va shahar sayri uchun juda qulay va zamonaviy kombinatsiya.";
    }

    return { overall, color: colorScore, style: styleScore, season: seasonScore, verdict, desc };
  }

  function renderOutfitBuilder() {
    ensureDefaultOutfit();
    const slots = ["outerwear", "pants", "footwear", "accessories"];
    const selectedItems = [];

    slots.forEach(slot => {
      const container = document.getElementById(`outfitSlot-${slot}`);
      if (!container) return;
      const p = CATALOG_MAP.get(state.outfit[slot]);
      if (!p) {
        container.innerHTML = `<p style="color:var(--text-muted);font-size:0.85rem;">Tanlanmagan</p>`;
        return;
      }
      selectedItems.push(p);
      container.innerHTML = `
        <div class="slot-item-card">
          <img src="${p.image}" alt="${escapeHTML(p.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
          <div class="slot-item-meta">
            <h4>${escapeHTML(p.name)}</h4>
            <p>${escapeHTML(p.brand)} • ${escapeHTML(p.colorLabels[state.lang] || p.colorLabels.uz)}</p>
            <div class="slot-item-price">${formatPrice(p.price)}</div>
          </div>
        </div>
      `;
    });

    const harmony = computeOutfitCompatibility(selectedItems);
    document.getElementById("outfitScoreValue").textContent = `${harmony.overall}%`;
    document.getElementById("outfitVerdictTitle").textContent = harmony.verdict;
    document.getElementById("outfitVerdictDesc").textContent = harmony.desc;
    document.getElementById("hbColorVal").textContent = `${harmony.color}%`;
    document.getElementById("hbColorFill").style.width = `${harmony.color}%`;
    document.getElementById("hbStyleVal").textContent = `${harmony.style}%`;
    document.getElementById("hbStyleFill").style.width = `${harmony.style}%`;
    document.getElementById("hbSeasonVal").textContent = `${harmony.season}%`;
    document.getElementById("hbSeasonFill").style.width = `${harmony.season}%`;

    const baseSum = selectedItems.reduce((acc, p) => acc + p.price, 0);
    const discount = Math.round(baseSum * 0.10);
    const finalSum = baseSum - discount;
    document.getElementById("outfitOriginalPrice").textContent = formatPrice(baseSum);
    document.getElementById("outfitDiscountAmount").textContent = `-${formatPrice(discount)}`;
    document.getElementById("outfitFinalPrice").textContent = formatPrice(finalSum);
  }

  function randomizeSmartOutfit() {
    const styles = ["classic", "quiet-luxury", "smart-casual", "street"];
    const chosenStyle = styles[Math.floor(Math.random() * styles.length)];
    const pick = (cat) => {
      const pool = CATALOG.filter(p => p.category === cat && (p.style === chosenStyle || p.style === "quiet-luxury"));
      const src = pool.length ? pool : CATALOG.filter(p => p.category === cat);
      return src[Math.floor(Math.random() * src.length)].id;
    };
    state.outfit = {
      outerwear: pick("outerwear"),
      pants: pick("pants"),
      footwear: pick("footwear"),
      accessories: pick("accessories")
    };
    saveJSON(STORAGE_KEYS.OUTFIT, state.outfit);
    renderOutfitBuilder();
    showToast("Yangi uyg'un obraz yaratildi!");
  }

  let activePickerSlot = "outerwear";
  function openSlotPicker(slot) {
    activePickerSlot = slot;
    const modal = document.getElementById("slotPickerModal");
    const title = document.getElementById("slotPickerTitle");
    const search = document.getElementById("slotPickerSearch");
    search.value = "";
    const labels = {
      outerwear: I18N[state.lang].catOuterwear,
      pants: I18N[state.lang].catPants,
      footwear: I18N[state.lang].catFootwear,
      accessories: I18N[state.lang].catAccessories
    };
    title.textContent = `${labels[slot]} — ${I18N[state.lang].chooseItem}`;
    renderSlotPickerGrid("");
    modal.classList.add("open");
  }

  function renderSlotPickerGrid(query) {
    const grid = document.getElementById("slotPickerGrid");
    const q = query.trim().toLowerCase();
    const items = CATALOG.filter(p =>
      p.category === activePickerSlot &&
      (!q || `${p.name} ${p.brand} ${p.colorLabels.uz}`.toLowerCase().includes(q))
    ).slice(0, 32);

    grid.innerHTML = items.map(p => `
      <button type="button" class="picker-item" data-pick-id="${p.id}">
        <img src="${p.image}" alt="${escapeHTML(p.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
        <div class="picker-item-body">
          <h4>${escapeHTML(p.name)}</h4>
          <span>${formatPrice(p.price)}</span>
        </div>
      </button>
    `).join("");

    grid.querySelectorAll(".picker-item").forEach(btn => {
      btn.addEventListener("click", () => {
        state.outfit[activePickerSlot] = btn.dataset.pickId;
        saveJSON(STORAGE_KEYS.OUTFIT, state.outfit);
        renderOutfitBuilder();
        document.getElementById("slotPickerModal").classList.remove("open");
      });
    });
  }

  function addOutfitBundleToCart() {
    ensureDefaultOutfit();
    const ids = [state.outfit.outerwear, state.outfit.pants, state.outfit.footwear, state.outfit.accessories].filter(Boolean);
    ids.forEach(id => addToCart(id, null, true));
    if (!state.promo) {
      state.promo = "LUXE10";
      localStorage.setItem(STORAGE_KEYS.PROMO, "LUXE10");
    }
    renderCart();
    openCartDrawer();
    showToast("To'liq obraz 10% komplekt chegirmasi bilan savatchaga qo'shildi!");
  }

  /* ------------------------------------------------------------------------
     14. AURA AI — INDEPENDENT CONVERSATIONAL & VOICE STYLIST ENGINE
     ------------------------------------------------------------------------ */
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;

  function initAiStylist() {
    if (state.ai.history.length === 0) {
      state.ai.history.push({
        role: "bot",
        text: "Assalomu alaykum! Men AURA AI — sizning shaxsiy stilist va xarid yordamchingizman. ✦\n\nMenga tadbir (to'y, ofis, sayr), ob-havo (yomg'irli, sovuq, issiq), byudjet va o'lchamingizni yozing yoki mikrofonga bosib ovoz bilan ayting — men 1050+ mahsulot ichidan eng mos obrazlarni topib beraman!",
        productIds: [],
        bundleIds: []
      });
      saveJSON(STORAGE_KEYS.AI_HISTORY, state.ai.history);
    }
    renderAiMemoryBar();
    renderAiMessages();
  }

  function renderAiMemoryBar() {
    const bar = document.getElementById("aiMemoryBar");
    if (!bar) return;
    const m = state.ai.memory;
    const chips = [];
    if (m.name) chips.push(`👤 ${m.name}`);
    if (m.size) chips.push(`👕 O'lcham: ${m.size}`);
    if (m.shoeSize) chips.push(`👞 Poyabzal: ${m.shoeSize}`);
    if (m.preferredColor) {
      const cObj = COLORS.find(c => c.key === m.preferredColor);
      chips.push(`🎨 ${cObj ? cObj[state.lang] : m.preferredColor}`);
    }
    if (m.budget) chips.push(`💳 ≤ ${formatPrice(m.budget)}`);

    bar.innerHTML = chips.length
      ? `<span>Xotira:</span> ${chips.map(c => `<span class="memory-chip">${escapeHTML(c)}</span>`).join("")}`
      : `<span>✦ Kontekst xotirasi faol — o'lcham, rang va byudjetingizni aytsangiz eslab qolaman.</span>`;
  }

  function speakText(text) {
    if (!state.ai.ttsEnabled || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const clean = text.replace(/[✦✓♥♡•*#📦🛍️]/g, "").replace(/\s+/g, " ").trim();
      const utter = new SpeechSynthesisUtterance(clean);
      const voices = window.speechSynthesis.getVoices();
      const targetPrefix = state.lang === "ru" ? "ru" : state.lang === "en" ? "en" : "uz";
      const matched = voices.find(v => v.lang.toLowerCase().startsWith(targetPrefix))
        || voices.find(v => v.lang.toLowerCase().startsWith("tr"))
        || voices[0];
      if (matched) utter.voice = matched;
      utter.lang = state.lang === "ru" ? "ru-RU" : state.lang === "en" ? "en-US" : "uz-UZ";
      utter.rate = 1.02;
      utter.pitch = 1.0;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      console.warn("TTS unavailable:", e);
    }
  }

  function toggleVoiceRecognition() {
    const micBtn = document.getElementById("aiMicBtn");
    const statusText = document.getElementById("aiStatusText");

    if (!SpeechRec) {
      showToast("Brauzeringiz Web Speech API ovozli kiritishni qo'llab-quvvatlamaydi (Chrome/Edge tavsiya etiladi).");
      return;
    }

    if (state.ai.listening && recognition) {
      recognition.stop();
      return;
    }

    recognition = new SpeechRec();
    recognition.lang = state.lang === "ru" ? "ru-RU" : state.lang === "en" ? "en-US" : "uz-UZ";
    recognition.interimResults = true;
    recognition.continuous = false;

    recognition.onstart = () => {
      state.ai.listening = true;
      micBtn.classList.add("listening");
      statusText.innerHTML = `<span class="online-dot" style="background:var(--danger)"></span> Tinglayapman... gapiring`;
    };

    recognition.onresult = (event) => {
      let transcript = "";
      let isFinal = false;
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
        if (event.results[i].isFinal) isFinal = true;
      }
      const input = document.getElementById("aiTextInput");
      input.value = transcript;
      if (isFinal && transcript.trim()) {
        handleAiUserMessage(transcript.trim());
        input.value = "";
      }
    };

    recognition.onerror = () => {
      state.ai.listening = false;
      micBtn.classList.remove("listening");
      statusText.innerHTML = `<span class="online-dot"></span> ${I18N[state.lang].aiOnline}`;
      showToast("Ovozni aniqlab bo'lmadi, qaytadan urinib ko'ring.");
    };

    recognition.onend = () => {
      state.ai.listening = false;
      micBtn.classList.remove("listening");
      statusText.innerHTML = `<span class="online-dot"></span> ${I18N[state.lang].aiOnline}`;
    };

    recognition.start();
  }

  /* Parse Budget in Uzbek / Russian / English (e.g. "1 million", "500 ming", "1.5 mln", "800k", "1 200 000") */
  function parseBudget(text) {
    const t = text.toLowerCase().replace(/,/g, ".");
    const mlnMatch = t.match(/(\d+(?:\.\d+)?)\s*(mln|million|миллион|млн|m\b)/i);
    if (mlnMatch) return Math.round(parseFloat(mlnMatch[1]) * 1000000);

    const mingMatch = t.match(/(\d+(?:\.\d+)?)\s*(ming|тысяч|тыс|k\b)/i);
    if (mingMatch) return Math.round(parseFloat(mingMatch[1]) * 1000);

    const rawNum = t.match(/\b(\d{3}[\s.]?\d{3}(?:[\s.]?\d{3})?)\b/);
    if (rawNum) return parseInt(rawNum[1].replace(/[\s.]/g, ""), 10);
    return null;
  }

  /* Extract conversational entities from natural language */
  function analyzeUserQuery(rawText) {
    const t = rawText.toLowerCase();
    const mem = state.ai.memory;

    // 1. Name extraction
    const nameMatch = rawText.match(/(?:ismim|mening ismim|меня зовут|my name is)\s+([A-Za-zА-Яа-яЎўҚқҒғҲҳ']+)/i);
    if (nameMatch) mem.name = nameMatch[1];

    // 2. Clothing Size extraction (S, M, L, XL, XXL)
    const clothSizeMatch = t.match(/(?:o'lcham(?:im)?|razmer(?:im)?|size|размер)\s*(?:im)?\s*[:=]?\s*\b(xxl|xl|s|m|l)\b/i)
      || t.match(/\b(xxl|xl)\b/i);
    if (clothSizeMatch) mem.size = clothSizeMatch[1].toUpperCase();

    // 3. Shoe Size extraction (39..45)
    const shoeMatch = t.match(/\b(39|40|41|42|43|44|45)\b/);
    if (shoeMatch) mem.shoeSize = shoeMatch[1];

    // 4. Budget extraction
    let budget = parseBudget(t);
    const isCheaper = /(arzonroq|arzon|boshqa arzon|дешевле|недорог|cheaper|budget)/i.test(t);
    const isMoreExpensive = /(qimmatroq|premiumroq|hashamatli|дороже|luxury)/i.test(t);
    if (budget) {
      mem.budget = budget;
    } else if (isCheaper) {
      mem.budget = mem.budget ? Math.max(300000, Math.round(mem.budget * 0.7)) : 700000;
      budget = mem.budget;
    } else if (isMoreExpensive && mem.budget) {
      mem.budget = Math.round(mem.budget * 1.6);
      budget = mem.budget;
    }

    // 5. Color detection (word boundaries so "oyoq" doesn't match "oq")
    const colorMap = [
      { key: "black", re: /(\bqora\b|chorn|чёрн|черн|\bblack\b)/i },
      { key: "ivory", re: /(\boq\b|fil suyagi|бел|молоч|\bwhite\b|\bivory\b)/i },
      { key: "navy", re: /(to'q ko'k|\bko'k\b|синий|\bnavy\b|\bblue\b)/i },
      { key: "beige", re: /(\bbej\b|\bqum\b|qaymoq|бежев|\bbeige\b|\bsand\b)/i },
      { key: "brown", re: /(jigarrang|jigar|коричнев|\bbrown\b|espresso)/i },
      { key: "gray", re: /(kulrang|серый|\bgray\b|\bgrey\b)/i },
      { key: "olive", re: /(yashil|zaytun|зелен|оливк|\bolive\b|\bgreen\b)/i },
      { key: "burgundy", re: /(bordo|qizil|бордов|красн|\bburgundy\b|\bred\b)/i }
    ];
    let color = null;
    for (const c of colorMap) {
      if (c.re.test(t)) { color = c.key; mem.preferredColor = c.key; break; }
    }

    // 6. Weather detection
    let weather = null;
    if (/(yomg'ir|yomgir|дожд|rain|nam|ho'l)/i.test(t)) weather = "rainy";
    else if (/(sovuq|qish|muz|холод|зим|cold|winter|qor)/i.test(t)) weather = "cold";
    else if (/(issiq|yoz|жар|лет|hot|summer|quyosh)/i.test(t)) weather = "hot";
    else if (/(salqin|kuz|bahor|прохлад|осен|весн|cool|spring|autumn)/i.test(t)) weather = "cool";
    if (weather) mem.weather = weather;

    // 7. Occasion detection
    let occasion = null;
    if (/(to'y|toy|bazm|tantana|свадьб|торжеств|wedding|party|banquet)/i.test(t)) occasion = "wedding";
    else if (/(ofis|ish|biznes|uchrashuv|офис|работ|делов|office|business|formal)/i.test(t)) occasion = "office";
    else if (/(sport|yugur|zal|трениров|спорт|gym|run)/i.test(t)) occasion = "sport";
    else if (/(sayr|kundalik|ko'cha|прогулк|повседнев|casual|street)/i.test(t)) occasion = "casual";
    else if (/(svidani|romantik|date|kechki)/i.test(t)) occasion = "date";
    if (occasion) mem.occasion = occasion;

    // 8. Subcategory / Product types requested (can be multiple, e.g. jacket + sneakers!)
    const subMatchers = [
      { key: "kurtkalar", re: /(kurtka|куртк|jacket|bomber|parka)/i },
      { key: "paltolar", re: /(palto|пальт|coat|overcoat|trench)/i },
      { key: "kostyumlar", re: /(kostyum|pidjak|blazer|костюм|пиджак|suit|tuxedo)/i },
      { key: "sviterlar", re: /(sviter|kardigan|jampir|свитер|sweater|knit)/i },
      { key: "xudilar", re: /(xudi|hudi|tolstovka|худи|hoodie)/i },
      { key: "koylaklar", re: /(ko'ylak|koylak|rubashka|рубашк|shirt)/i },
      { key: "futbolkalar", re: /(futbolka|polo|футболк|t-shirt|tee)/i },
      { key: "jinsi", re: /(jinsi|джинс|jeans|denim)/i },
      { key: "klassik_shim", re: /(klassik shim|chino|брюк|trousers)/i },
      { key: "kargo", re: /(kargo|карго|cargo)/i },
      { key: "sport_shim", re: /(sport shim|jogger|спортивн.*брюк|sweatpants)/i },
      { key: "shortilar", re: /(shorti|шорт|shorts)/i },
      { key: "krossovkalar", re: /(krossovka|кроссовк|sneaker)/i },
      { key: "klassik_tufli", re: /(tufli|oxfords|derbi|туфл|dress shoe)/i },
      { key: "botinkalar", re: /(botinka|etik|ботинк|boot|chelsea)/i },
      { key: "loferlar", re: /(lofer|лофер|loafer)/i },
      { key: "kedalar", re: /(keda|кед)/i },
      { key: "sumkalar", re: /(sumka|portfel|сумк|bag|tote)/i },
      { key: "kamarlar", re: /(kamar|remen|ремен|belt)/i },
      { key: "soatlar", re: /(soat|часы|watch)/i },
      { key: "kozoynaklar", re: /(ko'zoynak|kozoynak|очки|sunglass)/i },
      { key: "bosh_kiyimlar", re: /(kepka|shlyapa|shapka|шапк|кепк|hat|cap|beanie)/i }
    ];

    const requestedSubs = subMatchers.filter(m => m.re.test(t)).map(m => m.key);
    const wantsShoes = /(oyoq kiyim|poyabzal|обув|shoes|footwear)/i.test(t);
    const wantsTop = /(ustki kiyim|klassik kiyim|kiyim\b|одежд|\btop\b|clothes)/i.test(t);
    const wantsPants = /(shim\b|штаны|pants)/i.test(t);
    const wantsFullOutfit = /(obraz|komplekt|look|nabor|набор|образ|outfit)/i.test(t);
    const wantsMore = /(yana|boshqa|ko'proq|ещё|другие|more|another)/i.test(t);
    const isFollowUpRefine = isCheaper || isMoreExpensive || wantsMore;
    const isUnderwearQuery = /(ichki kiyim|trusik|mayka|byustgalter|lingerie|underwear|нижнее бельё)/i.test(t);

    // Augment requestedSubs with classic top if user asked for "klassik kiyim va tufli"
    if (wantsTop && requestedSubs.length > 0 && !requestedSubs.some(s => ["kurtkalar","paltolar","kostyumlar","sviterlar","xudilar","koylaklar","futbolkalar"].includes(s))) {
      requestedSubs.unshift(occasion === "wedding" || occasion === "office" || /klassik/i.test(t) ? "kostyumlar" : "kurtkalar");
    }

    // Remember or reuse lastSubs on follow-up refinements ("arzonroq", "yana")
    let effectiveSubs = requestedSubs;
    if (effectiveSubs.length > 0) {
      mem.lastSubs = effectiveSubs;
    } else if (isFollowUpRefine && Array.isArray(mem.lastSubs) && mem.lastSubs.length > 0) {
      effectiveSubs = mem.lastSubs;
    }

    saveJSON(STORAGE_KEYS.AI_MEMORY, mem);

    return {
      rawText,
      t,
      budget,
      isCheaper,
      isMoreExpensive,
      color,
      weather,
      occasion,
      requestedSubs: effectiveSubs,
      wantsShoes,
      wantsTop,
      wantsPants,
      wantsFullOutfit,
      wantsMore,
      isFollowUpRefine,
      isUnderwearQuery
    };
  }

  function scoreProductForAi(p, ctx, excludeIds) {
    if (excludeIds.has(p.id)) return -999;
    let score = p.popularity * 0.05 + p.rating * 4;
    const mem = state.ai.memory;

    if (ctx.color && p.color === ctx.color) score += 45;
    else if (!ctx.color && mem.preferredColor && p.color === mem.preferredColor) score += 18;

    if (ctx.weather && p.weather.includes(ctx.weather)) score += 42;
    else if (!ctx.weather && mem.weather && p.weather.includes(mem.weather)) score += 14;

    if (ctx.occasion && p.occasion.includes(ctx.occasion)) score += 48;
    else if (!ctx.occasion && mem.occasion && p.occasion.includes(mem.occasion)) score += 14;

    if (p.category === "footwear" && mem.shoeSize && p.sizes.includes(mem.shoeSize)) score += 25;
    if ((p.category === "outerwear" || p.category === "pants") && mem.size && p.sizes.includes(mem.size)) score += 25;

    if (ctx.isCheaper) score += (5000000 - p.price) / 50000;
    if (ctx.isMoreExpensive) score += p.price / 80000;

    return score;
  }

  function generateAiResponse(rawText) {
    const ctx = analyzeUserQuery(rawText);
    const mem = state.ai.memory;
    const t = ctx.t;
    const excludeIds = new Set(ctx.wantsMore ? mem.shownIds : []);

    // Strict restriction: no underwear
    if (ctx.isUnderwearQuery) {
      return {
        text: "AURA LUXE katalogi qat'iy ravishda faqat ustki kiyimlar, shimlar, poyabzallar va aksessuarlarga ixtisoslashgan — bizda ichki kiyimlar mavjud emas. Lekin men sizga premium ko'ylaklar, futbolkalar, klassik shimlar yoki kostyumlarni tavsiya qila olaman!",
        products: [],
        bundle: []
      };
    }

    // Conversational: greeting / identity / capabilities / promo / cart check / advice
    const isGreeting = /^(salom|assalom|hello|hi|hey|привет|здравствуй)/i.test(t.trim()) && t.split(/\s+/).length <= 4;
    const isThanks = /(rahmat|tashakkur|spasibo|thank|zo'r|ajoyib|barakalla)/i.test(t) && ctx.requestedSubs.length === 0 && !ctx.wantsFullOutfit;
    const isIdentity = /(kimsan|nima qila olasan|yordam|who are you|what can you|кто ты|что умеешь)/i.test(t);
    const isPromoAsk = /(promo|chegirma|skidka|discount|kod)/i.test(t) && ctx.requestedSubs.length === 0;
    const isCareAdvice = /(yuvish|parvarish|qanday saqlash|dazmol|care|wash|чист|уход)/i.test(t);
    const isColorAdvice = /(qanday rang|nima bilan yarashadi|mos keladi|rang mosligi|combine|match)/i.test(t) && ctx.requestedSubs.length === 0;

    if (isGreeting) {
      const namePart = mem.name ? `, ${mem.name}` : "";
      const sizePart = mem.size ? ` Sizning ${mem.size} o'lchamingizni eslab turibman.` : "";
      return {
        text: `Assalomu alaykum${namePart}! Xush kelibsiz! Men AURA AI stilistiman.${sizePart} Bugun qaysi tadbir yoki ob-havo uchun kiyim va poyabzal tanlaymiz? Masalan: "To'yga 1 milliongacha klassik kiyim va tufli" yoki "Yomg'irli kunga kurtka" deb so'rashingiz mumkin.`,
        products: [],
        bundle: []
      };
    }

    if (isThanks) {
      return {
        text: `Arzimaydi${mem.name ? ", " + mem.name : ""}! Didli ko'rinish har doim o'ziga ishonch bag'ishlaydi. Yana boshqa rang, byudjet yoki tadbir uchun variantlar kerak bo'lsa, bemalol ayting!`,
        products: [],
        bundle: []
      };
    }

    if (isIdentity) {
      return {
        text: "Men AURA AI — ovozli va matnli aqlli stilistman. Men sizning:\n1) O'lchamingiz, rang didingiz va byudjetingizni eslab qolaman;\n2) Ob-havo va tadbirga qarab 1050+ mahsulot ichidan real variantlarni topaman;\n3) To'liq obraz (ustki kiyim + shim + poyabzal) yig'ib, bir tugmada savatchaga qo'shishda yordam beraman!",
        products: [],
        bundle: []
      };
    }

    if (isPromoAsk) {
      return {
        text: "AURA LUXE'da hozirda 3 ta faol promo-kod ishlamoqda:\n• AURA20 — 20% chegirma (eng katta chegirma!)\n• WELCOME15 — 15% chegirma\n• LUXE10 — 10% chegirma\nSavatcha bo'limiga o'tib kodni kiritsangiz, summa avtomatik qayta hisoblanadi.",
        products: [],
        bundle: []
      };
    }

    if (isCareAdvice) {
      return {
        text: "Premium matolar parvarishi bo'yicha maslahat:\n• Kashmer va Merino jun: 30°C dan past haroratda qo'lda yuving, siqmang va tekis yuzada quriting.\n• Tabiiy teri tufli va botinkalar: namlikdan himoyalovchi sprey seping va yog'och qolip (shoe tree) ishlating.\n• Kostyumlar: faqat bug'li dazmol va kimyoviy tozalash tavsiya etiladi.",
        products: [],
        bundle: []
      };
    }

    // Determine what categories/subcategories to recommend
    const hasFilterIntent = ctx.requestedSubs.length > 0 || ctx.wantsShoes || ctx.wantsTop || ctx.wantsPants ||
      ctx.wantsFullOutfit || ctx.occasion || ctx.weather || ctx.color || ctx.budget || ctx.wantsMore || isColorAdvice;

    // If user only stated their size (e.g. "Mening o'lchamim XL")
    if (!hasFilterIntent && (mem.size || mem.shoeSize || mem.name)) {
      const savedParts = [];
      if (mem.name) savedParts.push(`ismingiz: ${mem.name}`);
      if (mem.size) savedParts.push(`kiyim o'lchamingiz: ${mem.size}`);
      if (mem.shoeSize) savedParts.push(`oyoq razmeringiz: ${mem.shoeSize}`);
      return {
        text: `Tushunarli! Xotiramga saqlab qo'ydim (${savedParts.join(", ")}). Endi keyingi barcha tavsiyalarda aynan shu o'lchamlarni hisobga olaman. Qanday uslub yoki tadbirga kiyim izlayapsiz?`,
        products: [],
        bundle: []
      };
    }

    if (!hasFilterIntent) {
      return {
        text: `Savolingizni biroz aniqroq aytib bera olasizmi? Masalan, qaysi kiyim turi (kurtka, palto, kostyum, shim, krossovka, tufli), byudjet yoki ob-havo uchun izlayapsiz? Men 1050+ modeldan eng yaxshilarini darhol saralab beraman!`,
        products: [],
        bundle: []
      };
    }

    const activeBudget = ctx.budget || mem.budget;
    let recommendations = [];
    let bundleIds = [];

    // Case A: Full Outfit OR Multi-item request (e.g. "klassik kiyim va tufli 1 milliongacha" or "kurtka va krossovka")
    const wantsMultipleSlots = ctx.wantsFullOutfit ||
      (ctx.requestedSubs.length >= 2) ||
      (ctx.wantsTop && ctx.wantsShoes) ||
      (ctx.occasion && !ctx.requestedSubs.length && !ctx.wantsShoes && !ctx.wantsPants);

    if (wantsMultipleSlots) {
      // Build slots
      let slotsToPick = [];
      if (ctx.requestedSubs.length >= 2) {
        slotsToPick = ctx.requestedSubs.slice(0, 3);
      } else if (ctx.wantsTop && ctx.wantsShoes) {
        slotsToPick = ctx.occasion === "wedding" || ctx.occasion === "office"
          ? ["kostyumlar", "klassik_tufli"]
          : ["kurtkalar", "krossovkalar"];
      } else {
        // Complete 3-piece outfit based on occasion/weather
        if (ctx.occasion === "wedding" || ctx.occasion === "office") {
          slotsToPick = ["kostyumlar", "klassik_shim", "klassik_tufli"];
        } else if (ctx.weather === "rainy") {
          slotsToPick = ["kurtkalar", "kargo", "botinkalar"];
        } else if (ctx.weather === "cold") {
          slotsToPick = ["paltolar", "jinsi", "botinkalar"];
        } else if (ctx.occasion === "sport") {
          slotsToPick = ["xudilar", "sport_shim", "krossovkalar"];
        } else if (ctx.weather === "hot") {
          slotsToPick = ["koylaklar", "shortilar", "loferlar"];
        } else {
          slotsToPick = ["kurtkalar", "klassik_shim", "krossovkalar"];
        }
      }

      // Smart budget allocation across slots so combined total fits within activeBudget!
      const perSlotCap = activeBudget ? Math.max(250000, Math.floor(activeBudget / slotsToPick.length) * 1.15) : Infinity;

      for (const subKey of slotsToPick) {
        let pool = CATALOG.filter(p => p.subcategory === subKey && p.price <= perSlotCap);
        if (pool.length === 0) pool = CATALOG.filter(p => p.subcategory === subKey);
        pool.sort((a, b) => scoreProductForAi(b, ctx, excludeIds) - scoreProductForAi(a, ctx, excludeIds));
        if (pool[0]) {
          recommendations.push(pool[0]);
          excludeIds.add(pool[0].id);
        }
      }

      // If total exceeds activeBudget, swap with cheapest items in same subcategories (or classic shirt if suit exceeds budget)
      if (activeBudget) {
        let sum = recommendations.reduce((s, p) => s + p.price, 0);
        if (sum > activeBudget) {
          const adjustedSlots = slotsToPick.map(s => (s === "kostyumlar" && activeBudget <= 1250000 ? "koylaklar" : s));
          const cheaperRecs = adjustedSlots.map(subKey => {
            const pList = CATALOG.filter(p => p.subcategory === subKey && !excludeIds.has(p.id)).sort((a, b) => a.price - b.price);
            const fallbackList = pList.length ? pList : CATALOG.filter(p => p.subcategory === subKey).sort((a, b) => a.price - b.price);
            return fallbackList[0];
          }).filter(Boolean);
          const cheaperSum = cheaperRecs.reduce((s, p) => s + p.price, 0);
          if (cheaperSum <= sum) recommendations = cheaperRecs;
        }
      }

      bundleIds = recommendations.map(p => p.id);
    } else {
      // Case B: Single category / subcategory / weather / color / price search
      let pool = CATALOG.filter(p => {
        if (ctx.requestedSubs.length === 1 && p.subcategory !== ctx.requestedSubs[0]) return false;
        if (ctx.requestedSubs.length === 0) {
          if (ctx.wantsShoes && p.category !== "footwear") return false;
          if (ctx.wantsTop && p.category !== "outerwear") return false;
          if (ctx.wantsPants && p.category !== "pants") return false;
        }
        if (activeBudget && p.price > activeBudget) return false;
        return true;
      });

      if (pool.length === 0 && activeBudget) {
        // Fallback to closest priced items in that category
        pool = CATALOG.filter(p => {
          if (ctx.requestedSubs.length === 1 && p.subcategory !== ctx.requestedSubs[0]) return false;
          if (ctx.wantsShoes && p.category !== "footwear") return false;
          if (ctx.wantsTop && p.category !== "outerwear") return false;
          if (ctx.wantsPants && p.category !== "pants") return false;
          return true;
        }).sort((a, b) => a.price - b.price);
      } else {
        pool.sort((a, b) => scoreProductForAi(b, ctx, excludeIds) - scoreProductForAi(a, ctx, excludeIds));
      }

      recommendations = pool.slice(0, 3);
    }

    // Track shown IDs for "boshqa variant" follow-ups
    recommendations.forEach(p => {
      if (!mem.shownIds.includes(p.id)) mem.shownIds.push(p.id);
    });
    if (mem.shownIds.length > 60) mem.shownIds = mem.shownIds.slice(-40);
    saveJSON(STORAGE_KEYS.AI_MEMORY, mem);
    renderAiMemoryBar();

    // Craft natural, persuasive stylist commentary
    const totalSum = recommendations.reduce((s, p) => s + p.price, 0);
    const introParts = [];
    if (mem.name) introParts.push(`${mem.name}, siz uchun`);
    else introParts.push("Sizning so'rovingiz asosida");

    if (ctx.occasion === "wedding") introParts.push("to'y va tantanaga munosib hashamatli");
    else if (ctx.occasion === "office") introParts.push("ofis va ish uchrashuvlariga mos nufuzli");
    else if (ctx.occasion === "sport") introParts.push("faol harakat va sport uchun qulay");
    else if (ctx.weather === "rainy") introParts.push("yomg'irli kunda himoya qiluvchi amaliy");
    else if (ctx.weather === "cold") introParts.push("sovuq ob-havoda issiq saqlovchi");
    else if (ctx.weather === "hot") introParts.push("issiq kunlar uchun yengil va nafas oluvchi");

    if (ctx.color) {
      const cLabel = COLORS.find(c => c.key === ctx.color)?.uz.toLowerCase() || "";
      introParts.push(`${cLabel} rangli`);
    }

    let sizeNote = "";
    if (mem.size || mem.shoeSize) {
      sizeNote = ` (${[mem.size ? `kiyim: ${mem.size}` : "", mem.shoeSize ? `poyabzal: ${mem.shoeSize}` : ""].filter(Boolean).join(", ")} o'lchamlaringiz hisobga olindi)`;
    }

    let budgetNote = "";
    if (activeBudget && bundleIds.length > 1) {
      budgetNote = totalSum <= activeBudget
        ? `\nKomplekt umumiy narxi: ${formatPrice(totalSum)} — belgilangan ${formatPrice(activeBudget)} byudjetga to'liq mos!`
        : `\nKomplekt umumiy narxi: ${formatPrice(totalSum)} (AURA20 kodi bilan ${formatPrice(Math.round(totalSum * 0.8))} bo'ladi!).`;
    } else if (activeBudget) {
      budgetNote = ` Byudjet: ${formatPrice(activeBudget)} gacha.`;
    }

    const adviceTip = isColorAdvice
      ? "\nStilist maslahati: Qora, bej va to'q ko'k ranglar Quiet Luxury asosidir — ularni oq yoki jigarrang aksentlar bilan uyg'unlashtirish eng nafis natija beradi."
      : "";

    const replyText = `${introParts.join(" ")} eng sara ${recommendations.length} ta variantni tanladim${sizeNote}.${budgetNote}${adviceTip}\n\nQuyidagi kartochkalardan to'g'ridan-to'g'ri savatchaga qo'shishingiz yoki batafsil ko'rishingiz mumkin:`;

    return {
      text: replyText,
      products: recommendations,
      bundle: bundleIds
    };
  }

  function handleAiUserMessage(text) {
    const clean = text.trim();
    if (!clean) return;

    state.ai.history.push({ role: "user", text: clean, productIds: [], bundleIds: [] });
    const reply = generateAiResponse(clean);
    state.ai.history.push({
      role: "bot",
      text: reply.text,
      productIds: reply.products.map(p => p.id),
      bundleIds: reply.bundle || []
    });

    // Keep last 40 messages in localStorage
    if (state.ai.history.length > 40) state.ai.history = state.ai.history.slice(-40);
    saveJSON(STORAGE_KEYS.AI_HISTORY, state.ai.history);
    renderAiMessages();
    speakText(reply.text);
  }

  function renderAiMessages() {
    const container = document.getElementById("aiMessages");
    if (!container) return;

    container.innerHTML = state.ai.history.map((msg, idx) => {
      const recProducts = (msg.productIds || []).map(id => CATALOG_MAP.get(id)).filter(Boolean);
      const memSize = state.ai.memory.size;
      const memShoe = state.ai.memory.shoeSize;

      return `
        <div class="ai-msg ${msg.role}">
          <div class="ai-bubble">${escapeHTML(msg.text)}</div>
          ${recProducts.length > 0 ? `
            <div class="ai-rec-list">
              ${recProducts.map(p => {
                const chosenSize = p.category === "footwear"
                  ? (memShoe && p.sizes.includes(memShoe) ? memShoe : p.sizes[0])
                  : (memSize && p.sizes.includes(memSize) ? memSize : p.sizes[0]);
                return `
                  <div class="ai-rec-card">
                    <img src="${p.image}" alt="${escapeHTML(p.name)}" data-ai-qv="${p.id}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
                    <div class="ai-rec-info">
                      <h5 data-ai-qv="${p.id}">${escapeHTML(p.name)}</h5>
                      <span>${escapeHTML(p.brand)} • ${escapeHTML(chosenSize)}</span>
                      <strong>${formatPrice(p.price)}</strong>
                    </div>
                    <button type="button" class="ai-add-btn" data-ai-add="${p.id}" data-ai-size="${escapeHTML(chosenSize)}">+ Savatcha</button>
                  </div>
                `;
              }).join("")}
              ${(msg.bundleIds && msg.bundleIds.length > 1) ? `
                <button type="button" class="ai-bundle-btn" data-ai-bundle="${msg.bundleIds.join(",")}">
                  ✦ Butun obrazni savatchaga qo'shish (${msg.bundleIds.length} ta)
                </button>
              ` : ""}
            </div>
          ` : ""}
          ${msg.role === "bot" ? `
            <div class="ai-bubble-actions">
              <button type="button" class="ai-speak-btn" data-speak-idx="${idx}">🔊 Ovozda eshitish</button>
            </div>
          ` : ""}
        </div>
      `;
    }).join("");

    container.scrollTop = container.scrollHeight;
  }

  function openAiWidget() {
    state.ai.isOpen = true;
    document.getElementById("aiWidget").classList.add("open");
    document.getElementById("aiWidget").setAttribute("aria-hidden", "false");
    setTimeout(() => document.getElementById("aiTextInput").focus(), 200);
  }

  function closeAiWidget() {
    state.ai.isOpen = false;
    document.getElementById("aiWidget").classList.remove("open");
    document.getElementById("aiWidget").setAttribute("aria-hidden", "true");
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }

  function clearAiChat() {
    state.ai.history = [];
    state.ai.memory = {
      name: null, size: null, shoeSize: null, preferredColor: null,
      budget: null, occasion: null, weather: null, lastCategory: null, lastSubs: [], shownIds: []
    };
    saveJSON(STORAGE_KEYS.AI_HISTORY, []);
    saveJSON(STORAGE_KEYS.AI_MEMORY, state.ai.memory);
    initAiStylist();
    showToast("Suhbat va kontekst xotirasi tozalandi");
  }

  /* ------------------------------------------------------------------------
     15. MOBILE MENU & GLOBAL EVENT DELEGATION
     ------------------------------------------------------------------------ */
  function openMobileMenu() {
    document.getElementById("mobileDrawer").classList.add("open");
    document.getElementById("mobileDrawerBackdrop").classList.add("open");
  }

  function closeMobileMenu() {
    document.getElementById("mobileDrawer").classList.remove("open");
    document.getElementById("mobileDrawerBackdrop").classList.remove("open");
  }

  function bindEvents() {
    // Navigation buttons
    document.addEventListener("click", (e) => {
      const navBtn = e.target.closest("[data-nav]");
      if (navBtn) {
        e.preventDefault();
        switchView(navBtn.dataset.nav);
        return;
      }

      const jumpBtn = e.target.closest("[data-jump-category]");
      if (jumpBtn) {
        jumpToCategory(jumpBtn.dataset.jumpCategory);
        return;
      }

      // Product Card Actions
      const actionBtn = e.target.closest("[data-action]");
      if (actionBtn) {
        const action = actionBtn.dataset.action;
        const id = actionBtn.dataset.id;
        if (action === "quick-view") openQuickView(id);
        else if (action === "add-cart") addToCart(id);
        else if (action === "wishlist") toggleWishlist(id);
        return;
      }

      // Language Switcher
      const langBtn = e.target.closest(".lang-btn");
      if (langBtn) {
        applyLanguage(langBtn.dataset.lang);
        return;
      }

      // Category tabs
      const catTab = e.target.closest(".cat-tab");
      if (catTab) {
        state.filters.category = catTab.dataset.cat;
        state.filters.subcategory = "all";
        state.filters.page = 1;
        document.querySelectorAll(".cat-tab").forEach(b => b.classList.toggle("active", b === catTab));
        renderSubcategoryPills();
        renderCatalog();
        return;
      }

      // Subcategory pills
      const subPill = e.target.closest("[data-sub]");
      if (subPill) {
        state.filters.subcategory = subPill.dataset.sub;
        state.filters.page = 1;
        renderSubcategoryPills();
        renderCatalog();
        return;
      }

      // Size filter pills
      const sizePill = e.target.closest("#sizeFilterPills .mini-pill");
      if (sizePill) {
        state.filters.size = sizePill.dataset.size;
        state.filters.page = 1;
        document.querySelectorAll("#sizeFilterPills .mini-pill").forEach(b => b.classList.toggle("active", b === sizePill));
        renderCatalog();
        return;
      }

      // Color filter swatches
      const colorBtn = e.target.closest(".color-swatch-btn");
      if (colorBtn) {
        state.filters.color = colorBtn.dataset.color;
        state.filters.page = 1;
        renderColorSwatches();
        renderCatalog();
        return;
      }

      // Pagination buttons
      const pageBtn = e.target.closest(".page-btn");
      if (pageBtn && !pageBtn.disabled) {
        state.filters.page = parseInt(pageBtn.dataset.page, 10);
        renderCatalog();
        window.scrollTo({ top: 140, behavior: "smooth" });
        return;
      }

      // Outfit slot picker trigger
      const pickerBtn = e.target.closest(".open-slot-picker");
      if (pickerBtn) {
        openSlotPicker(pickerBtn.dataset.slot);
        return;
      }

      // Cart item controls
      const decBtn = e.target.closest("[data-cart-dec]");
      if (decBtn) { updateCartQty(parseInt(decBtn.dataset.cartDec, 10), -1); return; }
      const incBtn = e.target.closest("[data-cart-inc]");
      if (incBtn) { updateCartQty(parseInt(incBtn.dataset.cartInc, 10), 1); return; }
      const delBtn = e.target.closest("[data-cart-del]");
      if (delBtn) { updateCartQty(parseInt(delBtn.dataset.cartDel, 10), -999); return; }

      // AI Chat Embedded Controls
      const aiAdd = e.target.closest("[data-ai-add]");
      if (aiAdd) {
        addToCart(aiAdd.dataset.aiAdd, aiAdd.dataset.aiSize);
        return;
      }
      const aiQv = e.target.closest("[data-ai-qv]");
      if (aiQv) {
        openQuickView(aiQv.dataset.aiQv);
        return;
      }
      const aiBundle = e.target.closest("[data-ai-bundle]");
      if (aiBundle) {
        aiBundle.dataset.aiBundle.split(",").forEach(id => addToCart(id, null, true));
        openCartDrawer();
        showToast("Tavsiya etilgan obraz savatchaga qo'shildi!");
        return;
      }
      const aiSpeak = e.target.closest("[data-speak-idx]");
      if (aiSpeak) {
        const msg = state.ai.history[parseInt(aiSpeak.dataset.speakIdx, 10)];
        if (msg) {
          const prev = state.ai.ttsEnabled;
          state.ai.ttsEnabled = true;
          speakText(msg.text);
          state.ai.ttsEnabled = prev;
        }
        return;
      }
      const aiChip = e.target.closest(".ai-chip");
      if (aiChip) {
        handleAiUserMessage(aiChip.dataset.prompt);
      }
    });

    // Theme Toggle
    document.getElementById("themeToggle").addEventListener("click", () => {
      applyTheme(state.theme === "light" ? "dark" : "light");
    });

    // Mobile Menu
    document.getElementById("mobileMenuBtn").addEventListener("click", openMobileMenu);
    document.getElementById("closeMobileMenu").addEventListener("click", closeMobileMenu);
    document.getElementById("mobileDrawerBackdrop").addEventListener("click", closeMobileMenu);

    // Quick Search Trigger
    document.getElementById("quickSearchTrigger").addEventListener("click", () => {
      switchView("catalog");
      setTimeout(() => document.getElementById("catalogSearchInput").focus(), 200);
    });

    // Promo Copy Buttons
    const copyPromo = () => {
      navigator.clipboard?.writeText("AURA20").catch(() => {});
      applyPromoCode("AURA20");
      showToast(I18N[state.lang].toastCopied);
    };
    document.getElementById("copyPromoTop").addEventListener("click", copyPromo);
    document.getElementById("copyPromoBanner").addEventListener("click", copyPromo);

    // Catalog Search & Range & Sort
    const searchInput = document.getElementById("catalogSearchInput");
    const clearSearchBtn = document.getElementById("clearSearchBtn");
    searchInput.addEventListener("input", () => {
      state.filters.search = searchInput.value;
      state.filters.page = 1;
      clearSearchBtn.hidden = !searchInput.value;
      renderCatalog();
    });
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      state.filters.search = "";
      state.filters.page = 1;
      clearSearchBtn.hidden = true;
      renderCatalog();
    });

    const priceRange = document.getElementById("priceMaxRange");
    priceRange.addEventListener("input", () => {
      state.filters.maxPrice = parseInt(priceRange.value, 10);
      state.filters.page = 1;
      document.getElementById("priceMaxDisplay").textContent = formatPrice(state.filters.maxPrice);
      renderCatalog();
    });

    document.getElementById("catalogSortSelect").addEventListener("change", (e) => {
      state.filters.sort = e.target.value;
      state.filters.page = 1;
      renderCatalog();
    });

    document.getElementById("resetFiltersBtn").addEventListener("click", resetCatalogFilters);
    document.getElementById("emptyResetBtn").addEventListener("click", resetCatalogFilters);

    // Cart Drawer & Promo & Checkout
    document.getElementById("cartTrigger").addEventListener("click", openCartDrawer);
    document.getElementById("closeCartBtn").addEventListener("click", closeCartDrawer);
    document.getElementById("cartBackdrop").addEventListener("click", closeCartDrawer);
    document.getElementById("applyPromoBtn").addEventListener("click", () => {
      applyPromoCode(document.getElementById("promoCodeInput").value);
    });
    document.getElementById("openCheckoutBtn").addEventListener("click", openCheckoutModal);
    document.getElementById("closeCheckoutBtn").addEventListener("click", closeCheckoutModal);
    document.getElementById("checkoutForm").addEventListener("submit", submitOrder);

    // Quick View & Slot Picker Close
    document.getElementById("closeQuickViewBtn").addEventListener("click", closeQuickView);
    document.getElementById("quickViewModal").addEventListener("click", (e) => {
      if (e.target.id === "quickViewModal") closeQuickView();
    });
    document.getElementById("closeSlotPickerBtn").addEventListener("click", () => {
      document.getElementById("slotPickerModal").classList.remove("open");
    });
    document.getElementById("slotPickerSearch").addEventListener("input", (e) => {
      renderSlotPickerGrid(e.target.value);
    });

    // Outfit Builder Buttons
    document.getElementById("randomizeOutfitBtn").addEventListener("click", randomizeSmartOutfit);
    document.getElementById("addOutfitToCartBtn").addEventListener("click", addOutfitBundleToCart);

    // Wishlist Clear
    document.getElementById("clearWishlistBtn").addEventListener("click", () => {
      state.wishlist = [];
      saveJSON(STORAGE_KEYS.WISHLIST, []);
      renderWishlist();
      showToast("Sevimlilar ro'yxati tozalandi");
    });

    // AURA AI Widget Controls
    document.getElementById("aiFabBtn").addEventListener("click", openAiWidget);
    document.getElementById("heroOpenAiBtn").addEventListener("click", openAiWidget);
    document.getElementById("bannerAiTrigger").addEventListener("click", openAiWidget);
    document.getElementById("footerOpenAi").addEventListener("click", openAiWidget);
    document.getElementById("aiCloseBtn").addEventListener("click", closeAiWidget);
    document.getElementById("aiClearBtn").addEventListener("click", clearAiChat);
    document.getElementById("aiTtsToggle").addEventListener("click", (e) => {
      state.ai.ttsEnabled = !state.ai.ttsEnabled;
      e.currentTarget.classList.toggle("active", state.ai.ttsEnabled);
      if (!state.ai.ttsEnabled && "speechSynthesis" in window) window.speechSynthesis.cancel();
      showToast(state.ai.ttsEnabled ? "Ovozli javob yoqildi" : "Ovozli javob o'chirildi");
    });
    document.getElementById("aiMicBtn").addEventListener("click", toggleVoiceRecognition);
    document.getElementById("aiComposer").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("aiTextInput");
      if (input.value.trim()) {
        handleAiUserMessage(input.value);
        input.value = "";
      }
    });
  }

  /* ------------------------------------------------------------------------
     16. INITIALIZATION
     ------------------------------------------------------------------------ */
  function init() {
    applyTheme(state.theme);
    bindEvents();
    applyLanguage(state.lang);
    initAiStylist();
    updateNavBadges();
    console.info(`AURA LUXE initialized: ${CATALOG.length} unique products loaded.`);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
