export type Lang = "cg" | "en" | "ru";

export const translations = {
  nav: {
    services: { cg: "Usluge", en: "Services", ru: "Услуги" },
    pricing: { cg: "Cijene", en: "Pricing", ru: "Цены" },
    process: { cg: "Proces", en: "Process", ru: "Процесс" },
    faq: { cg: "Pitanja", en: "FAQ", ru: "Вопросы" },
    contact: { cg: "Kontakt", en: "Contact", ru: "Контакт" },
  },
  hero: {
    headline: {
      cg: "Vaš restoran zaslužuje AI asistenta",
      en: "Your restaurant deserves an AI assistant",
      ru: "Ваш ресторан заслуживает ИИ-ассистента",
    },
    subheadline: {
      cg: "Automatizujemo komunikaciju, rezervacije i meni za restorane, hotele i kafiće u Crnoj Gori. Vi se fokusirajte na goste — mi brinemo o ostatku.",
      en: "We automate communication, bookings, and menus for restaurants, hotels, and cafés across Montenegro. You focus on your guests — we handle the rest.",
      ru: "Автоматизируем коммуникацию, бронирования и меню для ресторанов, отелей и кафе в Черногории. Вы занимаетесь гостями — мы берём на себя остальное.",
    },
    cta: {
      cg: "Zakažite besplatan poziv",
      en: "Book a free call",
      ru: "Записаться на бесплатный звонок",
    },
    ctaSecondary: {
      cg: "Saznajte više",
      en: "Learn more",
      ru: "Узнать больше",
    },
  },
  trustBar: {
    label: {
      cg: "Vjeruju nam",
      en: "Trusted by",
      ru: "Нам доверяют",
    },
  },
  benefits: {
    headline: {
      cg: "Zašto izabrati Lokali?",
      en: "Why choose Lokali?",
      ru: "Почему выбирают Lokali?",
    },
    items: [
      {
        emoji: "📈",
        title: { cg: "Više rezervacija", en: "More bookings", ru: "Больше бронирований" },
        description: {
          cg: "AI asistent odgovara na upite 24/7 i automatski zaključuje rezervacije. Do 40% više direktnih bookinga bez posrednika.",
          en: "AI assistant responds to inquiries 24/7 and automatically closes bookings. Up to 40% more direct bookings without intermediaries.",
          ru: "ИИ-ассистент отвечает на запросы 24/7 и автоматически закрывает бронирования. До 40% больше прямых бронирований без посредников.",
        },
      },
      {
        emoji: "⚡",
        title: { cg: "Manje ručnog rada", en: "Less manual work", ru: "Меньше ручной работы" },
        description: {
          cg: "Zaboravite na kopiranje poruka i ručno odgovaranje. AI preuzima rutinske zadatke dok vi vodite posao.",
          en: "Forget copying messages and manual replies. AI takes over routine tasks while you run your business.",
          ru: "Забудьте о копировании сообщений и ручных ответах. ИИ берёт рутину на себя, пока вы управляете бизнесом.",
        },
      },
      {
        emoji: "😊",
        title: { cg: "Zadovoljniji gosti", en: "Happier guests", ru: "Довольные гости" },
        description: {
          cg: "Trenutni odgovori na svakom jeziku, personalizovane preporuke i besprijekorno iskustvo od prvog kontakta.",
          en: "Instant replies in every language, personalized recommendations, and a seamless experience from first contact.",
          ru: "Мгновенные ответы на любом языке, персонализированные рекомендации и безупречный опыт с первого контакта.",
        },
      },
    ],
  },
  services: {
    headline: {
      cg: "Naše usluge",
      en: "Our services",
      ru: "Наши услуги",
    },
    subheadline: {
      cg: "Sve što vam treba za digitalnu transformaciju vašeg biznisa.",
      en: "Everything you need to digitally transform your business.",
      ru: "Всё, что нужно для цифровой трансформации вашего бизнеса.",
    },
    items: [
      {
        icon: "💬",
        name: { cg: "AI Chatbot", en: "AI Chatbot", ru: "AI Чатбот" },
        description: {
          cg: "Pametni chatbot koji odgovara gostima na vašem sajtu, WhatsApp-u i Instagram-u. Govori 10+ jezika, prima rezervacije i odgovara na pitanja — non-stop.",
          en: "Smart chatbot that replies to guests on your website, WhatsApp, and Instagram. Speaks 10+ languages, takes bookings, and answers questions — around the clock.",
          ru: "Умный чатбот, который отвечает гостям на вашем сайте, WhatsApp и Instagram. Говорит на 10+ языках, принимает бронирования и отвечает на вопросы — круглосуточно.",
        },
        features: {
          cg: ["Widget za sajt", "WhatsApp & Instagram integracija", "Automatske rezervacije", "10+ jezika"],
          en: ["Website widget", "WhatsApp & Instagram integration", "Automated bookings", "10+ languages"],
          ru: ["Виджет для сайта", "Интеграция с WhatsApp и Instagram", "Автоматические бронирования", "10+ языков"],
        },
      },
      {
        icon: "📱",
        name: { cg: "QR Meni", en: "QR Menu", ru: "QR-Меню" },
        description: {
          cg: "Digitalni meni koji gosti skeniraju za sekundu. Višejezični, sa slikama jela, opisima i informacijom o alergenima. Ažurirajte sami kad god želite.",
          en: "Digital menu guests scan in a second. Multilingual, with food photos, descriptions, and allergen info. Update it yourself whenever you want.",
          ru: "Цифровое меню, которое гости сканируют за секунду. Мультиязычное, с фото блюд, описаниями и аллергенами. Обновляйте сами когда хотите.",
        },
        features: {
          cg: ["QR kod za svaki sto", "Automatski prevod", "Panel za ažuriranje", "Prilagođen dizajn"],
          en: ["QR code for every table", "Auto-translation", "Self-service panel", "Custom design"],
          ru: ["QR-код для каждого стола", "Автоперевод", "Панель обновления", "Индивидуальный дизайн"],
        },
      },
      {
        icon: "📅",
        name: { cg: "Booking Sistem", en: "Booking System", ru: "Система Бронирования" },
        description: {
          cg: "Automatski sistem za rezervacije koji radi 24/7. Gosti biraju termin, dobijaju potvrdu, a vi vidite sve u jednom panelu. Bez telefonskih poziva.",
          en: "Automated booking system that works 24/7. Guests pick a slot, get a confirmation, and you see everything in one dashboard. No phone calls needed.",
          ru: "Автоматическая система бронирования, работающая 24/7. Гости выбирают время, получают подтверждение, а вы видите всё в одной панели. Без звонков.",
        },
        features: {
          cg: ["Online rezervacije", "SMS/email potvrde", "Kalendar sinhronizacija", "Bez duplikata"],
          en: ["Online reservations", "SMS/email confirmations", "Calendar sync", "No duplicates"],
          ru: ["Онлайн бронирования", "SMS/email подтверждения", "Синхронизация календаря", "Без дублирования"],
        },
      },
      {
        icon: "📣",
        name: { cg: "Social Media AI", en: "Social Media AI", ru: "Social Media AI" },
        description: {
          cg: "Automatski odgovori na komentare i poruke na društvenim mrežama. Upravljanje recenzijama na Google, TripAdvisor i Booking. Više pozitivnih ocjena, manje stresa.",
          en: "Automated replies to social media comments and messages. Review management on Google, TripAdvisor, and Booking. More positive ratings, less stress.",
          ru: "Автоматические ответы на комментарии и сообщения в соцсетях. Управление отзывами на Google, TripAdvisor и Booking. Больше положительных оценок, меньше стресса.",
        },
        features: {
          cg: ["Google & TripAdvisor odgovori", "Instagram & Facebook DM", "Mjesečni izvještaji", "Reputacija na autopilotu"],
          en: ["Google & TripAdvisor replies", "Instagram & Facebook DM", "Monthly reports", "Reputation on autopilot"],
          ru: ["Ответы на Google и TripAdvisor", "Instagram и Facebook DM", "Ежемесячные отчёты", "Репутация на автопилоте"],
        },
      },
    ],
  },
  pricing: {
    headline: {
      cg: "Jednostavne cijene, bez skrivenih troškova",
      en: "Simple pricing, no hidden fees",
      ru: "Простые цены, без скрытых платежей",
    },
    subheadline: {
      cg: "Izaberite plan koji odgovara vašem biznisu. Otkazujete kad hoćete.",
      en: "Choose the plan that fits your business. Cancel anytime.",
      ru: "Выберите план, который подходит вашему бизнесу. Отменяйте когда хотите.",
    },
    monthly: { cg: "/mjesečno", en: "/month", ru: "/месяц" },
    plans: [
      {
        name: { cg: "Starter", en: "Starter", ru: "Стартер" },
        price: "149",
        description: {
          cg: "Za male restorane i kafiće koji žele automatski chat i osnovne rezervacije.",
          en: "For small restaurants and cafés wanting automated chat and basic bookings.",
          ru: "Для небольших ресторанов и кафе с автоматическим чатом и базовыми бронированиями.",
        },
        features: {
          cg: ["AI chatbot na sajtu", "Do 500 poruka/mjesečno", "1 jezik", "Email podrška", "Mjesečni izvještaj"],
          en: ["AI chatbot on website", "Up to 500 messages/mo", "1 language", "Email support", "Monthly report"],
          ru: ["AI чатбот на сайте", "До 500 сообщений/мес", "1 язык", "Поддержка по email", "Ежемесячный отчёт"],
        },
        popular: false,
      },
      {
        name: { cg: "Growth", en: "Growth", ru: "Рост" },
        price: "249",
        description: {
          cg: "Za aktivne restorane i hotele kojima treba više kanala i jezika.",
          en: "For active restaurants and hotels needing more channels and languages.",
          ru: "Для активных ресторанов и отелей с несколькими каналами и языками.",
        },
        features: {
          cg: ["Sve iz Starter plana", "WhatsApp & Instagram integracija", "Do 2000 poruka/mjesečno", "5 jezika", "QR Meni uključen", "Prioritetna podrška"],
          en: ["Everything in Starter", "WhatsApp & Instagram integration", "Up to 2000 messages/mo", "5 languages", "QR Menu included", "Priority support"],
          ru: ["Всё из плана Стартер", "Интеграция WhatsApp и Instagram", "До 2000 сообщений/мес", "5 языков", "QR-меню включено", "Приоритетная поддержка"],
        },
        popular: true,
      },
      {
        name: { cg: "Premium", en: "Premium", ru: "Премиум" },
        price: "349",
        description: {
          cg: "Kompletno rješenje za hotele i lance restorana. Sve usluge, bez ograničenja.",
          en: "Complete solution for hotels and restaurant chains. All services, no limits.",
          ru: "Полное решение для отелей и сетей ресторанов. Все услуги, без ограничений.",
        },
        features: {
          cg: ["Sve iz Growth plana", "Neograničene poruke", "10+ jezika", "Booking sistem", "Social Media AI", "Lični account manager", "Prilagođene integracije"],
          en: ["Everything in Growth", "Unlimited messages", "10+ languages", "Booking system", "Social Media AI", "Dedicated account manager", "Custom integrations"],
          ru: ["Всё из плана Рост", "Безлимитные сообщения", "10+ языков", "Система бронирования", "Social Media AI", "Персональный менеджер", "Индивидуальные интеграции"],
        },
        popular: false,
      },
    ],
    cta: {
      cg: "Započnite besplatno",
      en: "Start free",
      ru: "Начать бесплатно",
    },
  },
  process: {
    headline: {
      cg: "Kako početi?",
      en: "How to get started?",
      ru: "Как начать?",
    },
    subheadline: {
      cg: "Četiri jednostavna koraka od poziva do rezultata.",
      en: "Four simple steps from call to results.",
      ru: "Четыре простых шага от звонка до результатов.",
    },
    steps: [
      {
        number: "01",
        title: { cg: "Poziv", en: "Call", ru: "Звонок" },
        description: {
          cg: "Zakažite besplatan poziv od 15 minuta. Ispričajte nam o svom biznisu i izazovima.",
          en: "Book a free 15-minute call. Tell us about your business and challenges.",
          ru: "Запишитесь на бесплатный 15-минутный звонок. Расскажите о бизнесе и задачах.",
        },
      },
      {
        number: "02",
        title: { cg: "Analiza", en: "Analysis", ru: "Анализ" },
        description: {
          cg: "Analiziramo vaš sajt, mreže i komunikaciju. Predlažemo tačno rješenje za vas.",
          en: "We analyze your website, social media, and communication. We propose the exact solution for you.",
          ru: "Анализируем ваш сайт, соцсети и коммуникацию. Предлагаем точное решение для вас.",
        },
      },
      {
        number: "03",
        title: { cg: "Implementacija", en: "Implementation", ru: "Внедрение" },
        description: {
          cg: "Postavljamo sve za 3-5 dana. Konfigurišemo, testiramo i puštamo u rad.",
          en: "We set everything up in 3–5 days. Configure, test, and go live.",
          ru: "Настраиваем всё за 3–5 дней. Конфигурируем, тестируем и запускаем.",
        },
      },
      {
        number: "04",
        title: { cg: "Rezultati", en: "Results", ru: "Результаты" },
        description: {
          cg: "Pratimo performanse i optimizujemo. Vi vidite rezultate — mi brinemo o tehnici.",
          en: "We monitor performance and optimize. You see results — we handle the tech.",
          ru: "Отслеживаем показатели и оптимизируем. Вы видите результаты — мы занимаемся техникой.",
        },
      },
    ],
  },
  testimonials: {
    headline: {
      cg: "Šta kažu naši klijenti",
      en: "What our clients say",
      ru: "Что говорят наши клиенты",
    },
    items: [
      {
        quote: {
          cg: "Od kad koristimo automatske odgovore, broj rezervacija nam je porastao za 35%. Gosti dobiju odgovor odmah — i to na njihovom jeziku.",
          en: "Since we started using automated replies, our bookings went up by 35%. Guests get an answer right away — in their own language.",
          ru: "С тех пор как мы подключили автоматические ответы, количество бронирований выросло на 35%. Гости получают ответ мгновенно — и на своём языке.",
        },
        author: "Marko D.",
        business: { cg: "Hotel & Spa, Budva", en: "Hotel & Spa, Budva", ru: "Hotel & Spa, Будва" },
      },
      {
        quote: {
          cg: "Ranije sam gubio goste jer nisam stizao da odgovorim na sve poruke. Sada se sve rješava automatski, a ja se fokusiram na ono što radim najbolje.",
          en: "I used to lose guests because I couldn't reply to every message. Now everything is handled automatically, and I focus on what I do best.",
          ru: "Раньше я терял гостей, потому что не успевал отвечать на все сообщения. Теперь всё работает автоматически, а я занимаюсь тем, что умею лучше всего.",
        },
        author: "Ana P.",
        business: { cg: "Apartmani, Kotor", en: "Apartments, Kotor", ru: "Апартаменты, Котор" },
      },
      {
        quote: {
          cg: "Postavio sam za 3 dana i odmah vidio razliku. QR meni je fantastičan — gosti vole što mogu vidjeti jela na svom jeziku.",
          en: "Set up in 3 days and saw results immediately. The QR menu is fantastic — guests love seeing dishes in their own language.",
          ru: "Настроили за 3 дня — результат увидел сразу. QR-меню — фантастика, гостям нравится видеть блюда на своём языке.",
        },
        author: "Nikola S.",
        business: { cg: "Restoran, Tivat", en: "Restaurant, Tivat", ru: "Ресторан, Тиват" },
      },
    ],
  },
  faq: {
    headline: { cg: "Česta pitanja", en: "Frequently asked questions", ru: "Часто задаваемые вопросы" },
    items: [
      {
        question: {
          cg: "Da li trebam tehničko znanje da koristim vaše usluge?",
          en: "Do I need technical knowledge to use your services?",
          ru: "Нужны ли мне технические знания для использования ваших услуг?",
        },
        answer: {
          cg: "Ne. Mi postavljamo sve za vas. Vi samo odobrite sadržaj i ton komunikacije — ostatak je na nama.",
          en: "No. We set up everything for you. You just approve the content and communication tone — the rest is on us.",
          ru: "Нет. Мы настраиваем всё за вас. Вы только утверждаете контент и тон общения — остальное на нас.",
        },
      },
      {
        question: {
          cg: "Koliko traje postavljanje?",
          en: "How long does setup take?",
          ru: "Сколько длится настройка?",
        },
        answer: {
          cg: "Obično 3-5 radnih dana. Za složenije projekte može trajati do 7 dana.",
          en: "Usually 3–5 business days. For more complex projects, it can take up to 7 days.",
          ru: "Обычно 3–5 рабочих дней. Для более сложных проектов — до 7 дней.",
        },
      },
      {
        question: {
          cg: "Mogu li otkazati pretplatu?",
          en: "Can I cancel my subscription?",
          ru: "Могу ли я отменить подписку?",
        },
        answer: {
          cg: "Da, možete otkazati bilo kada. Nema ugovora na duži period — plaćate mjesečno.",
          en: "Yes, you can cancel anytime. No long-term contracts — you pay monthly.",
          ru: "Да, можете отменить в любое время. Нет долгосрочных контрактов — платите помесячно.",
        },
      },
      {
        question: {
          cg: "Na kojim jezicima funkcioniše AI asistent?",
          en: "What languages does the AI assistant support?",
          ru: "На каких языках работает AI-ассистент?",
        },
        answer: {
          cg: "Podržava 10+ jezika uključujući crnogorski, engleski, ruski, njemački, italijanski i druge.",
          en: "It supports 10+ languages including Montenegrin, English, Russian, German, Italian, and more.",
          ru: "Поддерживает 10+ языков, включая черногорский, английский, русский, немецкий, итальянский и другие.",
        },
      },
      {
        question: {
          cg: "Da li AI stvarno zvuči prirodno?",
          en: "Does the AI really sound natural?",
          ru: "AI действительно звучит естественно?",
        },
        answer: {
          cg: "Da. Prilagođavamo ton komunikacije vašem brendu. Gosti neće znati da razgovaraju sa automatom.",
          en: "Yes. We customize the tone to match your brand. Guests won't know they're talking to an automated system.",
          ru: "Да. Мы настраиваем тон общения под ваш бренд. Гости не поймут, что разговаривают с автоматом.",
        },
      },
      {
        question: {
          cg: "Šta ako nisam zadovoljan rezultatima?",
          en: "What if I'm not satisfied with the results?",
          ru: "Что если меня не устроят результаты?",
        },
        answer: {
          cg: "Nudimo besplatno podešavanje tokom prvog mjeseca. Ako niste zadovoljni — otkazujete bez ikakvih troškova.",
          en: "We offer free adjustments during the first month. If you're not happy — cancel with no fees whatsoever.",
          ru: "Мы предлагаем бесплатную настройку в течение первого месяца. Если не понравится — отмените без каких-либо затрат.",
        },
      },
    ],
  },
  ctaBanner: {
    headline: {
      cg: "Spremni?",
      en: "Ready?",
      ru: "Готовы?",
    },
    subheadline: {
      cg: "Besplatan poziv od 15 minuta. Bez obaveza. Kažemo vam tačno šta možemo uraditi za vas.",
      en: "Free 15-minute call. No strings attached. We'll tell you exactly what we can do for you.",
      ru: "Бесплатный 15-минутный звонок. Без обязательств. Расскажем, что конкретно можем сделать для вас.",
    },
    cta: {
      cg: "Zakažite poziv",
      en: "Book a call",
      ru: "Записаться на звонок",
    },
  },
  footer: {
    services: { cg: "Usluge", en: "Services", ru: "Услуги" },
    company: { cg: "Kompanija", en: "Company", ru: "Компания" },
    support: { cg: "Podrška", en: "Support", ru: "Поддержка" },
    contact: { cg: "Kontakt", en: "Contact", ru: "Контакт" },
    chatbot: { cg: "AI Chatbot", en: "AI Chatbot", ru: "AI Чатбот" },
    qrMenu: { cg: "QR Meni", en: "QR Menu", ru: "QR-Меню" },
    booking: { cg: "Booking Sistem", en: "Booking System", ru: "Система бронирования" },
    socialAi: { cg: "Social Media AI", en: "Social Media AI", ru: "Social Media AI" },
    about: { cg: "O nama", en: "About us", ru: "О нас" },
    blog: { cg: "Blog", en: "Blog", ru: "Блог" },
    careers: { cg: "Karijere", en: "Careers", ru: "Карьера" },
    helpCenter: { cg: "Pomoć", en: "Help Center", ru: "Центр помощи" },
    docs: { cg: "Dokumentacija", en: "Documentation", ru: "Документация" },
    status: { cg: "Status", en: "Status", ru: "Статус" },
    email: "info@lokali.me",
    phone: "+382 69 123 456",
    location: { cg: "Podgorica, Crna Gora", en: "Podgorica, Montenegro", ru: "Подгорица, Черногория" },
    copy: {
      cg: "© 2025 Lokali. Sva prava zadržana.",
      en: "© 2025 Lokali. All rights reserved.",
      ru: "© 2025 Lokali. Все права защищены.",
    },
  },
} as const;
