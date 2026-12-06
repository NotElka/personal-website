/**
 * Internationalization (i18n) Dictionary & Controller
 * Supports English (en), Russian (ru), and Kazakh (kk).
 * Persists selected language in localStorage under "preferred_lang".
 */
(function (global) {
  "use strict";

  const STORAGE_KEY = "preferred_lang";
  const SUPPORTED_LANGS = ["en", "ru", "kk"];
  const DEFAULT_LANG = "en";
  let announceRafId = null;

  const TRANSLATIONS = {
    en: {
      meta: {
        title: "Elmurad Abdrakhmanov — Software Engineering Student",
        description:
          "Personal portfolio of Elmurad Abdrakhmanov, a 3rd-year Computer Systems and Software student at KBTU interested in software engineering, backend systems, and full-stack development.",
      },
      a11y: {
        skipToContent: "Skip to main content",
        primaryNav: "Primary navigation",
        mobileNav: "Mobile navigation",
        langSwitcher: "Select display language",
        openMenu: "Open navigation menu",
        closeMenu: "Close navigation menu",
        homeLink: "Elmurad Abdrakhmanov — back to top",
        langEn: "Switch language to English",
        langRu: "Switch language to Russian",
        langKk: "Switch language to Kazakh",
        githubProfile: "Visit Elmurad Abdrakhmanov on GitHub (opens in a new tab)",
        abaiReviewRepo: "View abai_review repository on GitHub (opens in a new tab)",
        emailLink: "Send email to e_abdrakhmanov@kbtu.kz",
        backToTop: "Back to top",
        langAnnounced: "Language switched to English",
      },
      nav: {
        home: "Home",
        education: "Education",
        projects: "Projects",
        achievements: "Achievements",
        plans: "Plans",
        contact: "Contact",
        menuTitle: "Navigation",
      },
      hero: {
        eyebrow: "KBTU · Computer Systems & Software · Year 3",
        name: "Elmurad Abdrakhmanov",
        tagline:
          "3rd-year Computer Systems and Software student at Kazakh-British Technical University (KBTU).",
        bio: "Focused on software engineering, backend systems, and full-stack development — designing reliable services, clean architectures, and practical web applications.",
        ctaProjects: "View Projects",
        ctaContact: "Get in Touch",
        ctaGithub: "GitHub",
      },
      education: {
        sectionLabel: "01 / Academic Background",
        heading: "Education",
        institutionsHeading: "Institutions",
        kbtuName: "Kazakh-British Technical University (KBTU)",
        kbtuDegree: "BSc in Computer Systems and Software · Year 3",
        kbtuPeriod: "2024–Present",
        kbtuLocation: "Almaty, Kazakhstan",
        darynName: "KGU \"Daryn\" Specialized School",
        darynDegree: "Secondary Education",
        darynPeriod: "2013–2024",
        darynLocation: "Kentau, Turkestan Region",
        coursesHeading: "Completed Coursework",
        coursesNote: "Core computer science and software engineering subjects completed at KBTU.",
        courses: {
          csci2105Title: "Algorithms and Data Structures",
          csci2105Desc:
            "Design and asymptotic analysis of core data structures, graph algorithms, dynamic programming, and greedy strategies.",
          csci2106Title: "Object-Oriented Programming and Design",
          csci2106Desc:
            "Modular software construction using encapsulation, inheritance, polymorphism, SOLID principles, and foundational design patterns.",
          csci3114Title: "Operating Systems and System Programming",
          csci3114Desc:
            "Processes, threads, CPU scheduling, synchronization, virtual memory, file systems, and low-level POSIX system calls.",
          csci2104Title: "Databases",
          csci2104Desc:
            "Relational data modeling, normalization, SQL query design, indexing, transactions, and concurrency control fundamentals.",
          inft2205Title: "Web Development",
          inft2205Desc:
            "Full-stack web application fundamentals covering semantic HTML, responsive CSS, client-side JavaScript, and backend HTTP services.",
          csci1102Title: "Discrete Structures",
          csci1102Desc:
            "Mathematical foundations of computing including propositional logic, proof techniques, set theory, combinatorics, and graph theory.",
          cse1361Title: "ICPC Programming Contest 1 & 2",
          cse1361Desc:
            "Competitive algorithmic problem solving under time constraints, emphasizing fast implementation, edge-case rigor, and team debugging.",
        },
      },
      projects: {
        sectionLabel: "02 / Selected Work",
        heading: "Projects",
        publicBadge: "Public repository",
        privateBadge: "Private repository",
        viewGithub: "View on GitHub",
        stackLabel: "Tech Stack",
        architectureLabel: "5-Layer System Architecture",
        abaiTitle: "abai_review",
        abaiDesc:
          "Web platform for rating and reviewing professors at Abai University, enabling students to browse feedback and share course experiences.",
        auCopyTitle: "AU Copy",
        auCopyDesc:
          "Self-service print kiosk ecosystem with automated document conversion, integrated cashless payments, and centralized cloud administration.",
        auCopyPrivateNote: "Source code is hosted in a private repository.",
        auLayers: {
          frontendTitle: "Kiosk Frontend",
          frontendStack: "React, Vite, Tailwind CSS, PDF.js (Chrome/Edge --kiosk mode)",
          localBackendTitle: "Local Kiosk Backend (Windows)",
          localBackendStack:
            "Python 3, FastAPI, Uvicorn, Pydantic, pypdf, Pillow, Ghostscript, Kaspi Smart POS API v2 (QR & card payments)",
          cloudHubTitle: "Cloud Hub & Web Admin (Linux VPS)",
          cloudHubStack:
            "Python 3.12, FastAPI, SQLite (WAL), Vanilla HTML/CSS/JS, RBAC auth (PBKDF2-HMAC-SHA256), Telegram Bot API notifications",
          conversionTitle: "Document Conversion & Bots",
          conversionStack: "Gotenberg 8 (Word to PDF), Telegram bot (aiogram 3, aiohttp)",
          infraTitle: "Infrastructure",
          infraStack:
            "Docker, Docker Compose, Caddy 2 (auto-HTTPS), Ubuntu Linux VPS (Oracle Cloud)",
        },
      },
      achievements: {
        sectionLabel: "03 / Recognition & Interests",
        heading: "Achievements & Hobbies",
        awardsHeading: "Competitive Programming",
        olympiadTitle: "3× 1st Place — Regional Programming Olympiad",
        olympiadPeriod: "9th, 10th, and 11th grades",
        olympiadDesc:
          "Awarded first place three consecutive years at the regional algorithmic programming olympiad during high school.",
        hobbiesHeading: "Hobbies & Interests",
        hobbiesIntro: "Outside of software engineering and university coursework, I enjoy:",
        hobbyBasketball: "Basketball",
        hobbyFootball: "Football",
        hobbyGames: "Video Games",
        hobbySeries: "TV Series",
      },
      plans: {
        sectionLabel: "04 / Looking Ahead",
        heading: "Future Plans",
        statement:
          "Complete my BSc at KBTU, strengthen my Software Engineering skills, and pursue a Master's degree or join a major technology company.",
        step1Title: "Complete BSc at KBTU",
        step1Desc:
          "Graduate in Computer Systems and Software with strong foundations in systems, databases, and software architecture.",
        step2Title: "Deepen Software Engineering Craft",
        step2Desc:
          "Build production-grade backend and full-stack systems with emphasis on reliability, clean design, and maintainability.",
        step3Title: "Master's Degree or Big Tech",
        step3Desc:
          "Continue academic growth through a graduate program or contribute to large-scale engineering teams at a major technology company.",
      },
      contact: {
        sectionLabel: "05 / Reach Out",
        heading: "Contact & Privacy",
        intro:
          "Feel free to reach out via university email or explore my public work on GitHub.",
        emailLabel: "University Email",
        githubLabel: "GitHub Profile",
        privacyHeading: "Privacy Statement",
        privacyText:
          "This static website does not collect personal data, does not use tracking cookies or analytics, and stores only the selected display language locally in localStorage.",
      },
      footer: {
        copyright: "© 2026 Elmurad Abdrakhmanov",
        note: "Static HTML, Tailwind CSS & Vanilla JS",
        top: "Top",
      },
    },

    ru: {
      meta: {
        title: "Элмурад Абдрахманов — Студент программной инженерии",
        description:
          "Личный сайт-портфолио Элмурада Абдрахманова, студента 3-го курса КБТУ по специальности «Вычислительная техника и программное обеспечение».",
      },
      a11y: {
        skipToContent: "Перейти к основному содержанию",
        primaryNav: "Основная навигация",
        mobileNav: "Мобильная навигация",
        langSwitcher: "Выбор языка интерфейса",
        openMenu: "Открыть меню навигации",
        closeMenu: "Закрыть меню навигации",
        homeLink: "Элмурад Абдрахманов — наверх",
        langEn: "Переключить язык на английский",
        langRu: "Переключить язык на русский",
        langKk: "Переключить язык на казахский",
        githubProfile: "Открыть профиль Элмурада Абдрахманова на GitHub (в новой вкладке)",
        abaiReviewRepo: "Открыть репозиторий abai_review на GitHub (в новой вкладке)",
        emailLink: "Написать письмо на e_abdrakhmanov@kbtu.kz",
        backToTop: "Наверх",
        langAnnounced: "Язык изменён на русский",
      },
      nav: {
        home: "Главная",
        education: "Образование",
        projects: "Проекты",
        achievements: "Достижения",
        plans: "Планы",
        contact: "Контакты",
        menuTitle: "Навигация",
      },
      hero: {
        eyebrow: "КБТУ · Вычислительная техника и ПО · 3 курс",
        name: "Элмурад Абдрахманов",
        tagline:
          "Студент 3-го курса специальности «Вычислительная техника и программное обеспечение» в Казахстанско-Британском техническом университете (КБТУ).",
        bio: "Интересуюсь программной инженерией, бэкенд-системами и full-stack разработкой — проектирую надёжные сервисы, чистую архитектуру и практичные веб-приложения.",
        ctaProjects: "Смотреть проекты",
        ctaContact: "Связаться",
        ctaGithub: "GitHub",
      },
      education: {
        sectionLabel: "01 / Академический путь",
        heading: "Образование",
        institutionsHeading: "Учебные заведения",
        kbtuName: "Казахстанско-Британский технический университет (КБТУ)",
        kbtuDegree: "Бакалавриат, «Вычислительная техника и программное обеспечение» · 3 курс",
        kbtuPeriod: "2024–наст. время",
        kbtuLocation: "Алматы, Казахстан",
        darynName: "Специализированная школа КГУ «Дарын»",
        darynDegree: "Среднее образование",
        darynPeriod: "2013–2024",
        darynLocation: "Кентау, Туркестанская область",
        coursesHeading: "Пройденные дисциплины",
        coursesNote: "Ключевые курсы по информатике и программной инженерии, пройденные в КБТУ.",
        courses: {
          csci2105Title: "Алгоритмы и структуры данных",
          csci2105Desc:
            "Проектирование и асимптотический анализ базовых структур данных, алгоритмов на графах, динамического программирования и жадных стратегий.",
          csci2106Title: "Объектно-ориентированное программирование и проектирование",
          csci2106Desc:
            "Модульная разработка ПО с применением инкапсуляции, наследования, полиморфизма, принципов SOLID и базовых паттернов проектирования.",
          csci3114Title: "Операционные системы и системное программирование",
          csci3114Desc:
            "Процессы, потоки, планирование ЦП, синхронизация, виртуальная память, файловые системы и низкоуровневые системные вызовы POSIX.",
          csci2104Title: "Базы данных",
          csci2104Desc:
            "Реляционное моделирование данных, нормализация, составление SQL-запросов, индексирование, транзакции и основы управления параллелизмом.",
          inft2205Title: "Веб-разработка",
          inft2205Desc:
            "Основы full-stack веб-приложений: семантический HTML, адаптивный CSS, клиентский JavaScript и серверные HTTP-сервисы.",
          csci1102Title: "Дискретные структуры",
          csci1102Desc:
            "Математические основы вычислений: логика высказываний, методы доказательств, теория множеств, комбинаторика и теория графов.",
          cse1361Title: "Олимпиадное программирование ICPC 1 и 2",
          cse1361Desc:
            "Решение алгоритмических задач в условиях ограниченного времени с упором на скорость реализации, проверку граничных случаев и командную отладку.",
        },
      },
      projects: {
        sectionLabel: "02 / Избранные работы",
        heading: "Проекты",
        publicBadge: "Публичный репозиторий",
        privateBadge: "Приватный репозиторий",
        viewGithub: "Открыть на GitHub",
        stackLabel: "Стек технологий",
        architectureLabel: "5-уровневая архитектура системы",
        abaiTitle: "abai_review",
        abaiDesc:
          "Веб-платформа для оценки и отзывов о преподавателях Университета Абая, позволяющая студентам просматривать отзывы и делиться опытом обучения.",
        auCopyTitle: "AU Copy",
        auCopyDesc:
          "Экосистема киосков самообслуживания для печати с автоматической конвертацией документов, интеграцией безналичной оплаты и облачным администрированием.",
        auCopyPrivateNote: "Исходный код хранится в приватном репозитории.",
        auLayers: {
          frontendTitle: "Фронтенд киоска",
          frontendStack: "React, Vite, Tailwind CSS, PDF.js (режим Chrome/Edge --kiosk)",
          localBackendTitle: "Локальный бэкенд киоска (Windows)",
          localBackendStack:
            "Python 3, FastAPI, Uvicorn, Pydantic, pypdf, Pillow, Ghostscript, Kaspi Smart POS API v2 (оплата QR и картой)",
          cloudHubTitle: "Облачный хаб и веб-админка (Linux VPS)",
          cloudHubStack:
            "Python 3.12, FastAPI, SQLite (WAL), Vanilla HTML/CSS/JS, RBAC-авторизация (PBKDF2-HMAC-SHA256), уведомления через Telegram Bot API",
          conversionTitle: "Конвертация документов и боты",
          conversionStack: "Gotenberg 8 (Word в PDF), Telegram-бот (aiogram 3, aiohttp)",
          infraTitle: "Инфраструктура",
          infraStack:
            "Docker, Docker Compose, Caddy 2 (авто-HTTPS), Ubuntu Linux VPS (Oracle Cloud)",
        },
      },
      achievements: {
        sectionLabel: "03 / Достижения и интересы",
        heading: "Достижения и хобби",
        awardsHeading: "Олимпиадное программирование",
        olympiadTitle: "3× 1-е место — Областная олимпиада по программированию",
        olympiadPeriod: "9, 10 и 11 классы",
        olympiadDesc:
          "Три года подряд занимал первое место на областной олимпиаде по алгоритмическому программированию в старших классах.",
        hobbiesHeading: "Хобби и интересы",
        hobbiesIntro: "В свободное от учёбы и разработки время я увлекаюсь:",
        hobbyBasketball: "Баскетбол",
        hobbyFootball: "Футбол",
        hobbyGames: "Видеоигры",
        hobbySeries: "Сериалы",
      },
      plans: {
        sectionLabel: "04 / Взгляд в будущее",
        heading: "Планы на будущее",
        statement:
          "Окончить бакалавриат в КБТУ, укрепить навыки в программной инженерии и поступить в магистратуру или присоединиться к крупной технологической компании.",
        step1Title: "Окончить бакалавриат в КБТУ",
        step1Desc:
          "Завершить обучение по специальности «Вычислительная техника и ПО» с прочной базой в системном программировании, базах данных и архитектуре.",
        step2Title: "Углубить инженерные навыки",
        step2Desc:
          "Создавать промышленные бэкенд- и full-stack-системы с акцентом на надёжность, чистое проектирование и поддерживаемость кода.",
        step3Title: "Магистратура или крупная тех-компания",
        step3Desc:
          "Продолжить академическое развитие в магистратуре или работать в сильной инженерной команде крупной технологической компании.",
      },
      contact: {
        sectionLabel: "05 / Связь",
        heading: "Контакты и конфиденциальность",
        intro:
          "Свяжитесь со мной по университетской почте или ознакомьтесь с публичными проектами на GitHub.",
        emailLabel: "Университетская почта",
        githubLabel: "Профиль GitHub",
        privacyHeading: "Заявление о конфиденциальности",
        privacyText:
          "Этот статический сайт не собирает персональные данные, не использует отслеживающие cookie или аналитику и сохраняет локально в localStorage только выбранный язык интерфейса.",
      },
      footer: {
        copyright: "© 2026 Элмурад Абдрахманов",
        note: "Статический HTML, Tailwind CSS и Vanilla JS",
        top: "Наверх",
      },
    },

    kk: {
      meta: {
        title: "Элмурад Абдрахманов — Бағдарламалық инженерия студенті",
        description:
          "ҚБТУ «Есептеу техникасы және бағдарламалық қамтамасыз ету» мамандығының 3-курс студенті Элмурад Абдрахмановтың жеке портфолио сайты.",
      },
      a11y: {
        skipToContent: "Негізгі мазмұнға өту",
        primaryNav: "Негізгі навигация",
        mobileNav: "Мобильді навигация",
        langSwitcher: "Интерфейс тілін таңдау",
        openMenu: "Навигация мәзірін ашу",
        closeMenu: "Навигация мәзірін жабу",
        homeLink: "Элмурад Абдрахманов — жоғарыға",
        langEn: "Тілді ағылшыншаға ауыстыру",
        langRu: "Тілді орысшаға ауыстыру",
        langKk: "Тілді қазақшаға ауыстыру",
        githubProfile: "Элмурад Абдрахмановтың GitHub профилін ашу (жаңа қойындыда)",
        abaiReviewRepo: "GitHub-тағы abai_review репозиторийін ашу (жаңа қойындыда)",
        emailLink: "e_abdrakhmanov@kbtu.kz поштасына хат жазу",
        backToTop: "Жоғарыға",
        langAnnounced: "Тіл қазақшаға ауыстырылды",
      },
      nav: {
        home: "Басты бет",
        education: "Білім",
        projects: "Жобалар",
        achievements: "Жетістіктер",
        plans: "Жоспарлар",
        contact: "Байланыс",
        menuTitle: "Навигация",
      },
      hero: {
        eyebrow: "ҚБТУ · Есептеу техникасы және БҚ · 3-курс",
        name: "Элмурад Абдрахманов",
        tagline:
          "Қазақстан-Британ техникалық университетінің (ҚБТУ) «Есептеу техникасы және бағдарламалық қамтамасыз ету» мамандығының 3-курс студенті.",
        bio: "Бағдарламалық инженерия, бэкенд жүйелері және full-stack бағдарламалау бағыттарына қызығамын — сенімді сервистер, таза архитектура және пайдалы веб-қосымшалар құрастырамын.",
        ctaProjects: "Жобаларды көру",
        ctaContact: "Байланысу",
        ctaGithub: "GitHub",
      },
      education: {
        sectionLabel: "01 / Академиялық білім",
        heading: "Білім",
        institutionsHeading: "Оқу орындары",
        kbtuName: "Қазақстан-Британ техникалық университеті (ҚБТУ)",
        kbtuDegree: "Бакалавриат, «Есептеу техникасы және бағдарламалық қамтамасыз ету» · 3-курс",
        kbtuPeriod: "2024–қазір",
        kbtuLocation: "Алматы, Қазақстан",
        darynName: "«Дарын» мамандандырылған мектебі (КММ)",
        darynDegree: "Орта білім",
        darynPeriod: "2013–2024",
        darynLocation: "Кентау, Түркістан облысы",
        coursesHeading: "Өтілген пәндер",
        coursesNote: "ҚБТУ-да оқылған информатика және бағдарламалық инженерия бойынша негізгі пәндер.",
        courses: {
          csci2105Title: "Алгоритмдер және деректер құрылымдары",
          csci2105Desc:
            "Негізгі деректер құрылымдарын, граф алгоритмдерін, динамикалық бағдарламалауды және ашкөз стратегияларды жобалау мен асимптотикалық талдау.",
          csci2106Title: "Объектіге бағытталған бағдарламалау және жобалау",
          csci2106Desc:
            "Инкапсуляция, мұрагерлік, полиморфизм, SOLID қағидалары және негізгі жобалау үлгілері арқылы модульдік БҚ құру.",
          csci3114Title: "Операциялық жүйелер және жүйелік бағдарламалау",
          csci3114Desc:
            "Үдерістер, ағындар, процессорды жоспарлау, синхрондау, виртуалды жад, файлдық жүйелер және төмен деңгейлі POSIX жүйелік шақырулары.",
          csci2104Title: "Деректер қоры",
          csci2104Desc:
            "Реляциялық деректерді модельдеу, нормалау, SQL сұраныстарын жазу, индекстеу, транзакциялар және параллельдікті басқару негіздері.",
          inft2205Title: "Веб-бағдарламалау",
          inft2205Desc:
            "Семантикалық HTML, бейімделгіш CSS, клиенттік JavaScript және серверлік HTTP сервистерін қамтитын full-stack веб-қосымшалар негіздері.",
          csci1102Title: "Дискретті құрылымдар",
          csci1102Desc:
            "Есептеудің математикалық негіздері: пікірлер логикасы, дәлелдеу әдістері, жиындар теориясы, комбинаторика және графтар теориясы.",
          cse1361Title: "ICPC бағдарламалау олимпиадасы 1 және 2",
          cse1361Desc:
            "Шектеулі уақыт ішінде алгоритмдік есептерді шешу, жылдам іске асыру, шекті жағдайларды тексеру және командалық жөндеу дағдылары.",
        },
      },
      projects: {
        sectionLabel: "02 / Таңдаулы жобалар",
        heading: "Жобалар",
        publicBadge: "Ашық репозиторий",
        privateBadge: "Жабық репозиторий",
        viewGithub: "GitHub-та көру",
        stackLabel: "Технологиялар стегі",
        architectureLabel: "5 деңгейлі жүйе архитектурасы",
        abaiTitle: "abai_review",
        abaiDesc:
          "Абай университетінің оқытушыларын бағалау және пікір қалдыруға арналған веб-платформа, студенттерге пікірлерді қарауға және оқу тәжірибесімен бөлісуге мүмкіндік береді.",
        auCopyTitle: "AU Copy",
        auCopyDesc:
          "Құжаттарды автоматты түрлендіру, қолма-қолсыз төлем интеграциясы және бұлттық әкімшілендіруі бар өзіне-өзі қызмет көрсететін басып шығару киоскісі экожүйесі.",
        auCopyPrivateNote: "Бастапқы код жабық репозиторийде орналасқан.",
        auLayers: {
          frontendTitle: "Киоск фронтенді",
          frontendStack: "React, Vite, Tailwind CSS, PDF.js (Chrome/Edge --kiosk режимі)",
          localBackendTitle: "Жергілікті киоск бэкенді (Windows)",
          localBackendStack:
            "Python 3, FastAPI, Uvicorn, Pydantic, pypdf, Pillow, Ghostscript, Kaspi Smart POS API v2 (QR және карта төлемдері)",
          cloudHubTitle: "Бұлтты хаб және веб-әкімшілендіру (Linux VPS)",
          cloudHubStack:
            "Python 3.12, FastAPI, SQLite (WAL), Vanilla HTML/CSS/JS, RBAC авторизациясы (PBKDF2-HMAC-SHA256), Telegram Bot API хабарламалары",
          conversionTitle: "Құжаттарды түрлендіру және боттар",
          conversionStack: "Gotenberg 8 (Word-тан PDF-ке), Telegram боты (aiogram 3, aiohttp)",
          infraTitle: "Инфрақұрылым",
          infraStack:
            "Docker, Docker Compose, Caddy 2 (авто-HTTPS), Ubuntu Linux VPS (Oracle Cloud)",
        },
      },
      achievements: {
        sectionLabel: "03 / Жетістіктер және қызығушылықтар",
        heading: "Жетістіктер және хобби",
        awardsHeading: "Олимпиадалық бағдарламалау",
        olympiadTitle: "3× 1-орын — Облыстық бағдарламалау олимпиадасы",
        olympiadPeriod: "9, 10 және 11-сыныптар",
        olympiadDesc:
          "Жоғары сыныптарда үш жыл қатарынан облыстық алгоритмдік бағдарламалау олимпиадасында бірінші орын алдым.",
        hobbiesHeading: "Хобби және қызығушылықтар",
        hobbiesIntro: "Оқу мен бағдарламалаудан бос уақытымда ұнататындарым:",
        hobbyBasketball: "Баскетбол",
        hobbyFootball: "Футбол",
        hobbyGames: "Видеоойындар",
        hobbySeries: "Сериалдар",
      },
      plans: {
        sectionLabel: "04 / Болашаққа көзқарас",
        heading: "Болашақ жоспарлар",
        statement:
          "ҚБТУ-да бакалавриатты аяқтап, бағдарламалық инженерия дағдыларымды нығайту және магистратураға түсу немесе ірі технологиялық компанияға қосылу.",
        step1Title: "ҚБТУ-да бакалавриатты аяқтау",
        step1Desc:
          "Жүйелер, деректер қоры және бағдарламалық архитектура бойынша мықты негізбен «Есептеу техникасы және БҚ» бағытын тәмамдау.",
        step2Title: "Инженерлік шеберлікті тереңдету",
        step2Desc:
          "Сенімділікке, таза жобалауға және қолдауға ыңғайлылыққа басымдық бере отырып, өндірістік деңгейдегі бэкенд және full-stack жүйелерін құру.",
        step3Title: "Магистратура немесе ірі тех-компания",
        step3Desc:
          "Магистратурада академиялық дамуды жалғастыру немесе ірі технологиялық компанияның инженерлік командасында еңбек ету.",
      },
      contact: {
        sectionLabel: "05 / Байланыс",
        heading: "Байланыс және құпиялылық",
        intro:
          "Университеттік электрондық пошта арқылы байланысыңыз немесе GitHub-тағы ашық жобаларымды қараңыз.",
        emailLabel: "Университеттік пошта",
        githubLabel: "GitHub профилі",
        privacyHeading: "Құпиялылық туралы мәлімдеме",
        privacyText:
          "Бұл статикалық веб-сайт жеке деректерді жинамайды, бақылау cookie файлдарын немесе аналитиканы қолданбайды және тек таңдалған тілді localStorage ішінде жергілікті сақтайды.",
      },
      footer: {
        copyright: "© 2026 Элмурад Абдрахманов",
        note: "Статикалық HTML, Tailwind CSS және Vanilla JS",
        top: "Жоғарыға",
      },
    },
  };

  /**
   * Resolve a dot-separated key (e.g. "education.courses.csci2105Title")
   * from a language dictionary object.
   */
  function getTranslation(langCode, key) {
    const dict = TRANSLATIONS[langCode] || TRANSLATIONS[DEFAULT_LANG];
    return key.split(".").reduce(function (acc, part) {
      if (acc && Object.prototype.hasOwnProperty.call(acc, part)) {
        return acc[part];
      }
      return undefined;
    }, dict);
  }

  /**
   * Validate and normalize a language code.
   */
  function normalizeLang(langCode) {
    if (typeof langCode === "string") {
      const normalized = langCode.trim().toLowerCase();
      if (SUPPORTED_LANGS.indexOf(normalized) !== -1) {
        return normalized;
      }
    }
    return DEFAULT_LANG;
  }

  /**
   * Retrieve the user's saved language from localStorage (defaults to "en").
   */
  function getInitialLanguage() {
    try {
      const saved = global.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return normalizeLang(saved);
      }
    } catch (_err) {
      // localStorage may be unavailable in restricted contexts; fall back cleanly.
    }
    return DEFAULT_LANG;
  }

  /**
   * Switch the page display language in place without reload or scroll jump.
   * Persists the choice in localStorage under "preferred_lang".
   * Pass { announce: false } on initial page load to avoid an unprompted live-region announcement.
   */
  function setLanguage(langCode, options) {
    const lang = normalizeLang(langCode);
    const shouldAnnounce = !options || options.announce !== false;

    try {
      global.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_err) {
      // Ignore storage write errors in private/restricted modes.
    }

    document.documentElement.lang = lang;

    const title = getTranslation(lang, "meta.title");
    if (typeof title === "string") {
      document.title = title;
    }

    const description = getTranslation(lang, "meta.description");
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && typeof description === "string") {
      metaDesc.setAttribute("content", description);
    }

    const textNodes = document.querySelectorAll("[data-i18n]");
    textNodes.forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const value = getTranslation(lang, key);
      if (typeof value === "string") {
        el.textContent = value;
      }
    });

    const ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    ariaNodes.forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      const value = getTranslation(lang, key);
      if (typeof value === "string") {
        el.setAttribute("aria-label", value);
      }
    });

    const langButtons = document.querySelectorAll("[data-lang]");
    langButtons.forEach(function (btn) {
      const isActive = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
      btn.classList.toggle("is-active", isActive);
    });

    if (shouldAnnounce) {
      const liveRegion = document.getElementById("lang-status");
      const announcement = getTranslation(lang, "a11y.langAnnounced");
      if (liveRegion && typeof announcement === "string") {
        if (
          announceRafId !== null &&
          typeof global.cancelAnimationFrame === "function"
        ) {
          global.cancelAnimationFrame(announceRafId);
          announceRafId = null;
        }
        liveRegion.textContent = "";
        if (typeof global.requestAnimationFrame === "function") {
          announceRafId = global.requestAnimationFrame(function () {
            liveRegion.textContent = announcement;
            announceRafId = null;
          });
        } else {
          liveRegion.textContent = announcement;
        }
      }
    }

    return lang;
  }

  global.setLanguage = setLanguage;
  global.I18N = {
    STORAGE_KEY: STORAGE_KEY,
    SUPPORTED_LANGS: SUPPORTED_LANGS,
    DEFAULT_LANG: DEFAULT_LANG,
    TRANSLATIONS: TRANSLATIONS,
    getTranslation: getTranslation,
    getInitialLanguage: getInitialLanguage,
    setLanguage: setLanguage,
  };
})(window);
