document.documentElement.classList.add("js");

// --- Mock agents with detailed info ---

const AGENTS = [
  {
    id: "a001",
    name: "Marketing Copilot",
    short: "AI-помощник для маркетинга: объявления, идеи, конкуренты.",
    fullDescription: "Многофункциональный помощник для маркетологов. Генерирует объявления, анализирует конкурентов, предлагает идеи и помогает собирать контент‑планы под разные площадки.",
    category: "Marketing",
    tags: ["Ads", "SEO", "Copywriting"],
    featured: true,
    useCase: "Создание и тестирование маркетинговых сообщений, рекламных кампаний и контент‑планов.",
    examplePrompt: "Сгенерируй 5 вариантов рекламного текста для Instagram в стиле Nike.",
    integrations: ["Meta Ads", "Google Ads"],
    pricingNote: "Freemium, далее — подписка от $39/мес.",
    format: "chat",
    complexity: "basic",
    rating: 4.7,
    launches: 5400,
    isNew: false,
    useCases: [
      "Создание рекламных объявлений под разные площадки.",
      "SEO‑анализ конкурентов и поиск точек роста.",
      "Контент‑план на неделю или месяц.",
      "Генерация текстов для лендингов."
    ],
    examples: [
      "Сделай 10 текстов для баннеров под акцию −20%.",
      "Проанализируй лендинг конкурента и предложи 5 улучшений."
    ]
  },
  {
    id: "a002",
    name: "Data Analyst AI",
    short: "Аналитика данных и отчёты без кода.",
    fullDescription: "Агент для анализа данных: строит отчёты, визуализации, находит аномалии и формирует прогнозы. Подходит для финансов, маркетинга и операционных данных.",
    category: "Analytics",
    tags: ["Excel", "Finance", "Reports"],
    featured: true,
    useCase: "Анализ выгрузок из CRM и биллинга, поиск аномалий и подготовка понятных отчётов.",
    examplePrompt: "Проанализируй CSV с продажами и найди аномалии за последний квартал.",
    integrations: ["Google Sheets"],
    pricingNote: "Подписка от $49/мес., есть триал.",
    format: "pipeline",
    complexity: "expert",
    rating: 4.9,
    launches: 7200,
    isNew: true,
    useCases: [
      "Создание финансовых отчётов по выгрузкам.",
      "Поиск аномалий и выбросов в данных.",
      "Построение графиков и сводных таблиц.",
      "Прогнозирование ключевых метрик."
    ],
    examples: [
      "Сделай отчёт по выручке и марже по месяцам.",
      "Построй прогноз доходов на 3 месяца."
    ]
  },
  {
    id: "a003",
    name: "Support Chat AI",
    short: "AI‑поддержка: ответы, классификация и заявки в CRM.",
    fullDescription: "Интеллектуальный ассистент для службы поддержки. Отвечает на типовые вопросы, классифицирует обращения, формирует структурированные заявки для CRM.",
    category: "Support",
    tags: ["Helpdesk", "FAQ", "CRM"],
    featured: true,
    useCase: "Автоматизация первой линии поддержки и подготовка черновиков ответов операторам.",
    examplePrompt: "Преврати этот поток сообщений клиентов в структурированные тикеты.",
    integrations: ["Zendesk", "Intercom"],
    pricingNote: "Freemium до 1000 обращений, далее — тариф от $59/мес.",
    format: "chat",
    complexity: "pro",
    rating: 4.6,
    launches: 3100,
    isNew: false,
    useCases: [
      "Ответы на типовые вопросы по продукту.",
      "Классификация обращений по темам и приоритету.",
      "Формирование карточек запросов в CRM.",
      "Сбор частых вопросов для базы знаний."
    ],
    examples: [
      "Собери FAQ из этих 50 обращений.",
      "Сформируй тикеты для CRM на основе этого списка писем."
    ]
  },
  {
    id: "a004",
    name: "Code Assistant Pro",
    short: "AI‑помощник для разработчиков: код, ошибки, рефакторинг.",
    fullDescription: "Агент для разработчиков: помогает писать код, объясняет ошибки, предлагает варианты оптимизации и паттерны архитектуры.",
    category: "DevTools",
    tags: ["Python", "JavaScript", "Debug"],
    featured: false,
    useCase: "Быстрый разбор ошибок, помощь с рефакторингом и генерацией шаблонного кода.",
    examplePrompt: "Разбери этот стек‑трейс и объясни, в чём проблема.",
    integrations: ["GitHub"],
    pricingNote: "Оплата по подписке, есть бесплатный план для пет‑проектов.",
    format: "chat",
    complexity: "expert",
    rating: 4.8,
    launches: 8900,
    isNew: true,
    useCases: [
      "Объяснение ошибок и предупреждений.",
      "Рефакторинг сложных функций.",
      "Генерация модулей и шаблонов.",
      "Подсказки по архитектуре проекта."
    ],
    examples: [
      "Оптимизируй этот модуль на Python.",
      "Сгенерируй компонент для формы авторизации на React."
    ]
  },
  {
    id: "a005",
    name: "Content Generator",
    short: "Генератор контента: посты, статьи, описания.",
    fullDescription: "Генератор текстов для соцсетей, лендингов, рассылок и блогов. Помогает быстро собирать черновики и дорабатывать существующие тексты.",
    category: "Marketing",
    tags: ["Content", "Text", "Ideas"],
    featured: false,
    useCase: "Быстрая генерация контента под разные форматы и площадки.",
    examplePrompt: "Сделай 10 идей для Reels для магазина одежды.",
    integrations: ["Notion"],
    pricingNote: "Freemium + платные пакеты генераций.",
    format: "generator",
    complexity: "basic",
    rating: 4.5,
    launches: 2800,
    isNew: false,
    useCases: [
      "Посты в соцсетях под голос бренда.",
      "Идеи контента под кампании.",
      "Расширение и улучшение черновиков.",
      "Создание длинных статей и гайдов."
    ],
    examples: [
      "Напиши серию постов для запуска продукта.",
      "Расширь этот черновик в полноценную статью."
    ]
  },
  {
    id: "a006",
    name: "Business Strategy AI",
    short: "Стратегический AI‑консультант для бизнеса.",
    fullDescription: "Стратегический ассистент: помогает разбирать текущую ситуацию, делает SWOT‑анализ, предлагает планы действий и оценивает риски.",
    category: "Ops",
    tags: ["Strategy", "Management", "Planning"],
    featured: false,
    useCase: "Подготовка стратегических сессий и структурирование идей по развитию бизнеса.",
    examplePrompt: "Сделай SWOT‑анализ для стартапа в сфере онлайн‑образования.",
    integrations: [],
    pricingNote: "Консалтинг‑like модель: оплата по времени использования.",
    format: "chat",
    complexity: "pro",
    rating: 4.7,
    launches: 4100,
    isNew: false,
    useCases: [
      "Разбор проблем в текущей бизнес‑модели.",
      "SWOT‑анализ команды или продукта.",
      "Подготовка плана действий на квартал.",
      "Оценка рисков при запуске нового направления."
    ],
    examples: [
      "Предложи план выхода на новый сегмент рынка.",
      "Сделай SWOT‑анализ нашей текущей стратегии."
    ]
  }
];


// --- Favorites helpers ---
const FAVORITES_STORAGE_KEY = "aiagenthub_favorites";
let FAVORITE_AGENT_IDS = [];

function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
  } catch {
    return [];
  }
}

function saveFavorites(ids) {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
  } catch {}
}

function isFavorite(id) {
  return FAVORITE_AGENT_IDS.includes(id);
}

function toggleFavorite(id) {
  if (!id) return;
  if (isFavorite(id)) {
    FAVORITE_AGENT_IDS = FAVORITE_AGENT_IDS.filter((item) => item !== id);
  } else {
    FAVORITE_AGENT_IDS = [...FAVORITE_AGENT_IDS, id];
  }
  saveFavorites(FAVORITE_AGENT_IDS);
}

function updateFavoriteState(id) {
  const card = document.querySelector(`.agent-card[data-agent-id="${id}"]`);
  if (!card) return;
  const favorite = isFavorite(id);
  card.classList.toggle("agent-card--favorite", favorite);
  const btn = card.querySelector(".agent-fav-btn");
  if (btn) {
    btn.setAttribute("aria-pressed", favorite ? "true" : "false");
    const icon = btn.querySelector(".agent-fav-icon");
    if (icon) icon.textContent = favorite ? "★" : "☆";
  }
}

FAVORITE_AGENT_IDS = loadFavorites();

// --- i18n dictionary (ключевые тексты) ---
const I18N = {
  ru: {
    about_capability_1_text: "Берут на себя повторяющиеся задачи: ответы, подбор данных, черновики писем и отчётов.",
    about_capability_1_title: "Автоматизируют рутину",
    about_capability_2_text: "Читают документы, извлекают ключевое, сравнивают варианты и формируют выводы.",
    about_capability_2_title: "Анализируют данные",
    about_capability_3_text: "Формируют презентации, резюме, сводки по звонкам и текстовые отчёты под формат.",
    about_capability_3_title: "Готовят отчёты",
    about_capability_4_text: "Создают тексты, идеи кампаний, описания продуктов и сценарии авторассылок.",
    about_capability_4_title: "Помогают в маркетинге",
    about_capability_5_text: "Редактируют, переводят, упрощают сложные тексты и адаптируют их под формат.",
    about_capability_5_title: "Работают с текстами",
    about_capability_6_text: "Выполняют многошаговые сценарии: поиск, анализ, подготовка итогового результата.",
    about_capability_6_title: "Исполняют инструкции",
    about_for_whom_1: "Бизнес и стартапы — быстрый тест AI-решений под реальные метрики.",
    about_for_whom_2: "Разработчики и студии — витрина агентов и канал платящих лидов.",
    about_for_whom_3: "Создатели контента и эксперты — упаковка экспертизы в AI-ассистента.",
    about_for_whom_title: "Для кого",
    about_hero_summary_1: "Единый каталог агентов с понятными сценариями применения.",
    about_hero_summary_2: "Фокус на качестве: модерация, прозрачные описания и дорожная карта развития.",
    about_hero_summary_3: "Путь от теста до внедрения без сложных интеграций и долгого онбординга.",
    about_hero_summary_text: "Платформа, которая соединяет бизнес, студии и создателей с готовыми AI-агентами под конкретные задачи.",
    about_hero_summary_title: "Что даёт AI Agent Hub",
    about_how_it_works_subtitle: "От идеи до работающего AI-агента — без долгой интеграции и сложных настроек.",
    about_how_it_works_title: "Как работает AI Agent Hub",
    about_how_step_1_text: "Найдите подходящего по задаче, нише или готовому сценарию из каталога.",
    about_how_step_1_title: "Выберите агента",
    about_how_step_2_text: "Запускайте агента сразу или легко адаптируйте под свой кейс и данные.",
    about_how_step_2_title: "Запустите или настроите",
    about_how_step_3_text: "Агент сам выполняет задачи и возвращает результат в удобном виде.",
    about_how_step_3_title: "Получайте результат",
    about_mission_text: "Упростить путь от идеи до рабочей AI-автоматизации. Один хаб вместо десятков разрозненных ботов и хаотичных интеграций.",
    about_mission_title: "Миссия",
    about_next_1: "Единый формат подключения и оплаты.",
    about_next_2: "Смартадаптация агентов под кейс и данные клиента.",
    about_next_3: "Инструменты аналитики эффективности агентов.",
    about_next_title: "Куда идём дальше",
    about_quality_1: "Базовая модерация карточек агентов и сценариев.",
    about_quality_2: "Планы: рейтинги, верификация, публичные ревью, песочницы для теста.",
    about_quality_3: "Прозрачные описания: стек, ограничения, стоимость, интеграции.",
    about_quality_title: "Качество и развитие",
    about_subtitle: "Мы строим каталог проверенных AI-агентов, который связывает бизнес, студии и создателей с готовыми решениями — прозрачно, быстро и без лишнего шума.",
    about_title: "О платформе AIAGENTHUB",
    about_what_agents_can_do_subtitle: "Готовые интеллектуальные помощники для бизнеса, автоматизации, аналитики и творчества.",
    about_what_agents_can_do_title: "Что умеют агенты AI Agent Hub",
    admin_actions_title: "Действия модератора",
    admin_metrics_title: "Сводка за сегодня",
    admin_subtitle: "Прототип интерфейса модерации агентов.",
    admin_table_title: "Агенты (демо-таблица)",
    admin_title: "Админ-панель (демо)",
    auth_demo: "Демо-доступ",
    auth_name_label: "Имя / команда",
    auth_notice: "В продакшене здесь будет безопасная регистрация через backend / OAuth. Сейчас — прототип.",
    auth_password_label: "Пароль",
    auth_skip: "Продолжить как гость",
    auth_submit: "Продолжить (демо)",
    auth_subtitle: "Зарегистрируйтесь, чтобы подключать агентов. Можно продолжить как гость.",
    auth_tab_login: "Вход",
    auth_tab_register: "Регистрация",
    auth_title: "Вход / регистрация",
    catalog_search_placeholder: "Поиск по названию, нише или стеку...",
     catalog_filter_favorites: "Избранные",
    catalog_subtitle: "Исследуй готовых ассистентов для поддержки клиентов, продаж, маркетинга, разработки и внутренних операций.",
    catalog_title: "Каталог AI-агентов",
    filter_all: "Все категории",
    footer_about: "О платформе",
    footer_catalog: "Каталог агентов",
    footer_company: "Компания",
    footer_contact: "Запросы и партнёрство",
    footer_copy: "© AIAGENTHUB, 2025. Все права защищены.",
    footer_faq: "FAQ",
    footer_how_it_works: "Как это работает",
    footer_legal_title: "Право",
    footer_privacy: "Конфиденциальность",
    footer_product: "Продукт",
    footer_support: "Поддержка",
    footer_support_center: "Центр помощи",
    footer_tagline: "Каталог умных AI-агентов для бизнеса и создателей.",
    footer_terms: "Условия",
    header_tagline: "Маркетплейс умных AI-агентов",
    hero_cta_primary: "Смотреть каталог",
    hero_cta_secondary: "Добавить своего агента",
    hero_kicker: "Маркетплейс готовых AI-агентов",
    hero_panel_badge: "curated / verified*",
    hero_panel_note: "*Верификация и рейтинги — ключевой фокус развития платформы.",
    hero_panel_stats: "40+ демо-агентов • категории: Support, Sales, Marketing, DevTools",
    hero_panel_title: "Live-панель агентов",
    hero_subtitle: "AIAGENTHUB помогает бизнесу, студиям и создателям быстро тестировать и внедрять готовых AI-ассистентов без боли с инфраструктурой.",
    hero_title: "Находи и подключай <span>умных AI-агентов</span> за минуты",
    lang_label: "RU",
    nav_about: "О нас",
    nav_admin: "Админ",
    nav_catalog: "Каталог",
    nav_home: "Главная",
    nav_requests: "Запросы",
    nav_settings: "Настройки",
    nav_support: "Поддержка",
    requests_agent_title: "Предложить нового агента",
    requests_partner_title: "Партнёрство и улучшения платформы",
    requests_subtitle: "Идеи по платформе, заявки на партнёрство и предложения новых агентов.",
    requests_title: "Запросы, пожелания и партнёрства",
    run_agent_agent_desc: "Краткое описание возможностей агента и основных сценариев применения.",
    run_agent_agent_name: "Название агента",
    run_agent_chat_note: "В следующей версии здесь будет живой чат с агентом: сообщения, история и ответы модели.",
    run_agent_chat_title: "Интерфейс диалога",
    run_agent_message_agent: "Агент",
    run_agent_message_example_agent: "Здесь будет пример ответа агента на ваш запрос. В прототипе это статичный текст.",
    run_agent_message_example_user: "\\\"Помоги написать краткий summary для этой задачи.\\\"",
    run_agent_message_user: "Вы",
    run_agent_send_btn: "Отправить",
    run_agent_subtitle: "Здесь появится полноценный интерфейс общения с агентом. Сейчас — прототип для навигации и теста UX.",
    run_agent_title: "Запуск агента",
    run_agent_usecase_1: "Пример: \\\"Собери краткий отчёт по этому тексту\\\".",
    run_agent_usecase_2: "Пример: \\\"Подготовь план писем для e-mail рассылки\\\".",
    section_popular_subtitle: "Подборка агентов, которые чаще всего тестируют SaaS-проекты, агентства и продакты.",
    section_popular_title: "Популярные направления",
    settings_currency_title: "Валюта",
    settings_hint: "Все переключатели сейчас работают как прототип.",
    settings_integrations_title: "Интеграции & уведомления",
    settings_language_title: "Язык интерфейса",
    settings_name_label: "Имя / команда",
    settings_profile_title: "Профиль",
    settings_reset: "Сбросить по умолчанию",
    settings_save: "Сохранить (демо)",
    settings_subtitle: "Здесь настраиваются базовые параметры профиля, тема интерфейса и предпочтения.",
    settings_title: "Настройки аккаунта (демо)",
    support_faq_title: "Частые вопросы (тех)",
    support_form_title: "Форма техподдержки",
    support_message_label: "Описание",
    support_name_label: "Имя / команда",
    support_submit: "Отправить в поддержку (демо)",
    support_subtitle: "Только технические вопросы: баги, доступ, работа агентов.",
    support_title: "Техническая поддержка",
    support_topic_label: "Тип проблемы",
    favorite_label: "Избранное",
  },
  en: {
    about_capability_1_text: "Take over repetitive tasks: replies, data lookup, drafts of emails and reports.",
    about_capability_1_title: "Automate routine",
    about_capability_2_text: "Read documents, extract key points, compare options and summarise findings.",
    about_capability_2_title: "Analyze data",
    about_capability_3_text: "Generate presentations, summaries, call notes and formatted reports.",
    about_capability_3_title: "Prepare reports",
    about_capability_4_text: "Create copy, campaign ideas, product descriptions and email flows.",
    about_capability_4_title: "Help with marketing",
    about_capability_5_text: "Edit, translate, simplify and adapt content to the right format.",
    about_capability_5_title: "Work with text",
    about_capability_6_text: "Run multi-step scenarios: search, analysis and final deliverables.",
    about_capability_6_title: "Execute instructions",
    about_for_whom_1: "Businesses and startups — quickly test AI solutions on real metrics.",
    about_for_whom_2: "Developers and studios — a storefront for agents and a channel of paying leads.",
    about_for_whom_3: "Creators and experts — turn expertise into an AI assistant.",
    about_for_whom_title: "Who it's for",
    about_hero_summary_1: "A single catalog of agents with clear use-case descriptions.",
    about_hero_summary_2: "Quality first: curation, transparent descriptions and a visible roadmap.",
    about_hero_summary_3: "A path from testing to rollout without heavy integrations and long onboarding.",
    about_hero_summary_text: "A platform that connects businesses, studios and creators with ready-to-use AI agents for concrete tasks.",
    about_hero_summary_title: "What AI Agent Hub gives you",
    about_how_it_works_subtitle: "From idea to a working AI agent without heavy integrations or complex setup.",
    about_how_it_works_title: "How AI Agent Hub works",
    about_how_step_1_text: "Find one by task, niche or ready-made scenario in the catalog.",
    about_how_step_1_title: "Pick an agent",
    about_how_step_2_text: "Start using immediately or quickly adapt it to your data and workflows.",
    about_how_step_2_title: "Run or configure",
    about_how_step_3_text: "The agent executes the workflow and returns results in a convenient format.",
    about_how_step_3_title: "Get results",
    about_mission_text: "Make AI automation adoption fast and practical.",
    about_mission_title: "Mission",
    about_next_1: "Unified format for connection and billing.",
    about_next_2: "Smart adaptation of agents to client cases and data.",
    about_next_3: "Analytics tools for agent performance.",
    about_next_title: "What's next",
    about_quality_1: "Baseline moderation of agent cards and scenarios.",
    about_quality_2: "Roadmap: ratings, verification, public reviews and testing sandboxes.",
    about_quality_3: "Transparent descriptions: stack, limits, pricing and integrations.",
    about_quality_title: "Quality & roadmap",
    about_subtitle: "We are building a curated AI agents hub that connects teams and creators with real solutions.",
    about_title: "About AIAGENTHUB",
    about_what_agents_can_do_subtitle: "Ready-to-use intelligent assistants for business, automation, analytics and creativity.",
    about_what_agents_can_do_title: "What AI Agent Hub agents can do",
    admin_actions_title: "Moderator actions",
    admin_metrics_title: "Today overview",
    admin_subtitle: "Moderation dashboard prototype.",
    admin_table_title: "Agents table (demo)",
    admin_title: "Admin panel (demo)",
    auth_demo: "Demo access",
    auth_name_label: "Name / team",
    auth_notice: "Production version will use secure backend / OAuth. This is a prototype.",
    auth_password_label: "Password",
    auth_skip: "Continue as guest",
    auth_submit: "Continue (demo)",
    auth_subtitle: "Register to connect agents. Guest mode available.",
    auth_tab_login: "Sign in",
    auth_tab_register: "Sign up",
    auth_title: "Sign in / Sign up",
    catalog_search_placeholder: "Search by name, niche or stack...",
    catalog_filter_favorites: "Favorites",
    catalog_subtitle: "Explore assistants for support, sales, marketing, engineering and ops.",
    catalog_title: "AI Agents Catalog",
    filter_all: "All categories",
    footer_about: "About",
    footer_catalog: "Agents catalog",
    footer_company: "Company",
    footer_contact: "Requests & partnership",
    footer_copy: "© AIAGENTHUB, 2025. All rights reserved.",
    footer_faq: "FAQ",
    footer_how_it_works: "How it works",
    footer_legal_title: "Legal",
    footer_privacy: "Privacy",
    footer_product: "Product",
    footer_support: "Support",
    footer_support_center: "Help center",
    footer_tagline: "A curated directory of AI agents for teams and creators.",
    footer_terms: "Terms",
    header_tagline: "Marketplace of smart AI agents",
    hero_cta_primary: "Explore catalog",
    hero_cta_secondary: "List your agent",
    hero_kicker: "Marketplace of AI agents",
    hero_panel_badge: "curated / verified*",
    hero_panel_note: "*Verification & ratings are our core product focus.",
    hero_panel_stats: "40+ demo agents • Support, Sales, Marketing, DevTools",
    hero_panel_title: "Live agents panel",
    hero_subtitle: "AIAGENTHUB helps teams and creators test and ship AI assistants without wrestling with infrastructure.",
    hero_title: "Discover and deploy <span>smart AI agents</span> in minutes",
    lang_label: "EN",
    nav_about: "About",
    nav_admin: "Admin",
    nav_catalog: "Catalog",
    nav_home: "Home",
    nav_requests: "Requests",
    nav_settings: "Settings",
    nav_support: "Support",
    requests_agent_title: "Suggest a new agent",
    requests_partner_title: "Partnership & platform feedback",
    requests_subtitle: "Ideas, partnerships and new agents proposals.",
    requests_title: "Requests, ideas & partnerships",
    run_agent_agent_desc: "Short description of what the agent can do and where to use it.",
    run_agent_agent_name: "Agent name",
    run_agent_chat_note: "In the next version this will be a live chat: messages, history and model responses.",
    run_agent_chat_title: "Dialogue interface",
    run_agent_message_agent: "Agent",
    run_agent_message_example_agent: "Here you will see an example of the agent response. In the prototype this is static text.",
    run_agent_message_example_user: "Help me write a short summary for this task.",
    run_agent_message_user: "You",
    run_agent_send_btn: "Send",
    run_agent_subtitle: "Prototype page for testing the agent chat UX.",
    run_agent_title: "Run agent",
    run_agent_usecase_1: "Example: \\\\\\\"Create a short report for this text.\\\\\\\"",
    run_agent_usecase_2: "Example: \\\\\\\"Prepare an email sequence outline.\\\\\\\"",
    section_popular_subtitle: "A curated set of agents most tested by SaaS, agencies and product teams.",
    section_popular_title: "Popular tracks",
    settings_currency_title: "Currency",
    settings_hint: "All controls are demo-only.",
    settings_integrations_title: "Integrations & notifications",
    settings_language_title: "Interface language",
    settings_name_label: "Name / team",
    settings_profile_title: "Profile",
    settings_reset: "Reset to default",
    settings_save: "Save (demo)",
    settings_subtitle: "Configure profile, theme & preferences.",
    settings_title: "Settings (demo)",
    support_faq_title: "Technical FAQ",
    support_form_title: "Support form",
    support_message_label: "Description",
    support_name_label: "Name / team",
    support_submit: "Send to support (demo)",
    support_subtitle: "Report bugs, access issues or agent problems.",
    support_title: "Technical support",
    support_topic_label: "Issue type",
     favorite_label: "Favorite",
  }
};// --- Lang helpers ---
function getCurrentLang() {
  try {
    return localStorage.getItem("aiagenthub_lang") || "ru";
  } catch {
    return "ru";
  }
}

function setCurrentLang(lang) {
  try {
    localStorage.setItem("aiagenthub_lang", lang);
  } catch {}
}

function applyTranslations() {
  const lang = getCurrentLang();
  const dict = I18N[lang] || I18N.ru;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!key || !dict[key]) return;
    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
      el.placeholder = dict[key];
    } else {
      el.innerHTML = dict[key];
    }
  });
  const langBtnSpan = document.querySelector("#langBtn span");
  if (langBtnSpan && dict.lang_label) {
    langBtnSpan.textContent = dict.lang_label;
  }
  const languageSelect = document.getElementById("languageSelect");
  if (languageSelect) {
    languageSelect.value = lang;
  }
}

// --- Theme helpers ---
function getCurrentTheme() {
  try {
    return localStorage.getItem("aiagenthub_theme") || "original";
  } catch {
    return "original";
  }
}


function setCurrentTheme(theme) {
  const root = document.documentElement;
  if (!root) return;
  const allowed = ["original", "navy", "light"];
  if (!allowed.includes(theme)) theme = "original";
  const attr = theme === "light" ? "light" : theme === "navy" ? "navy" : "original";
  root.setAttribute("data-theme", attr);
  try {
    localStorage.setItem("aiagenthub_theme", theme);
  } catch {}
}



 // --- Currency helpers (demo only) ---
function getCurrentCurrency() {
  try {
    return localStorage.getItem("aiagenthub_currency") || "usd";
  } catch {
    return "usd";
  }
}

function setCurrentCurrency(code) {
  try {
    localStorage.setItem("aiagenthub_currency", code);
  } catch {}
}

// --- Auth state (demo only) ---
function getDemoUser() {
  try {
    const raw = localStorage.getItem("aiagenthub_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setDemoUser(user) {
  try {
    localStorage.setItem("aiagenthub_user", JSON.stringify(user));
    localStorage.removeItem("aiagenthub_guest");
  } catch {}
}

function setGuest() {
  try {
    localStorage.setItem("aiagenthub_guest", "1");
    localStorage.removeItem("aiagenthub_user");
  } catch {}
}

function isGuest() {
  try {
    return localStorage.getItem("aiagenthub_guest") === "1";
  } catch {
    return false;
  }
}

function isAuthedOrGuest() {
  return !!getDemoUser() || isGuest();
}

// --- Modal controls ---
function openAuthModal() {
  const modal = document.getElementById("authModal");
  if (modal) modal.style.display = "flex";
}

function closeAuthModal() {
  const modal = document.getElementById("authModal");
  if (modal) modal.style.display = "none";
}

// --- Agent card template ---
function agentCardHTML(a) {
   const favorite = isFavorite(a.id);
  return `
    <article class="agent-card ${favorite ? "agent-card--favorite" : ""}" data-agent-id="${a.id}">
      <div class="agent-card-header">
        <div>
          <div class="agent-name">${a.name}</div>
          <div class="agent-desc">${a.short}</div>
        </div>
        <div class="agent-header-actions">
          <div class="agent-category">${a.category}</div>
          <button class="agent-fav-btn" type="button" aria-pressed="${favorite ? "true" : "false"}">
            <span class="agent-fav-icon">${favorite ? "★" : "☆"}</span>
            <span class="visually-hidden" data-i18n="favorite_label">Favorite</span>
          </button>
        </div>
      </div>
      <div class="agent-tags">
        ${a.tags.map((t) => `<span class="agent-tag">${t}</span>`).join("")}
      </div>
      <div class="agent-actions">
        <button class="primary connect-btn" type="button">
          <span>Подключить</span>
        </button>
        <button class="more-btn" type="button">
          <span>Подробнее</span>
        </button>
      </div>
      <div class="agent-more">
        <div><strong>Use case:</strong> ${a.useCase}</div>
        <div><strong>Пример запроса:</strong> ${a.examplePrompt}</div>
        <div><strong>Интеграции:</strong> ${a.integrations.join(", ")}</div>
        <div><strong>Условия:</strong> ${a.pricingNote}</div>
      </div>
    </article>
  `;
}

// --- DOM Ready ---
document.addEventListener("DOMContentLoaded", () => {
  // Apply stored theme as early as possible
  setCurrentTheme(getCurrentTheme());

  // Burger / mobile nav
  const burger = document.getElementById("burger");
  const mobileNav = document.getElementById("mobileNav");
  if (burger && mobileNav) {
    burger.addEventListener("click", () => {
      const visible = mobileNav.style.display === "flex";
      mobileNav.style.display = visible ? "none" : "flex";
    });
  }


// Language toggle
const langBtn = document.getElementById("langBtn");
if (langBtn) {
  langBtn.addEventListener("click", () => {
    const next = getCurrentLang() === "ru" ? "en" : "ru";
    setCurrentLang(next);
    applyTranslations();
  });
}

// Language select (Settings)
const languageSelect = document.getElementById("languageSelect");
if (languageSelect) {
  languageSelect.addEventListener("change", () => {
    const next = languageSelect.value === "en" ? "en" : "ru";
    setCurrentLang(next);
    applyTranslations();
  });
}

// Theme & currency selects (Settings)
const themeSelect = document.getElementById("themeSelect");
const currencySelect = document.getElementById("currencySelect");
const resetSettingsBtn = document.getElementById("settingsResetBtn");

if (themeSelect || currencySelect || resetSettingsBtn) {
  // Страница с UI настроек
  if (themeSelect) {
    themeSelect.value = getCurrentTheme();
    themeSelect.addEventListener("change", () => {
      setCurrentTheme(themeSelect.value);
    });
  }

  if (currencySelect) {
    currencySelect.value = getCurrentCurrency();
    currencySelect.addEventListener("change", () => {
      setCurrentCurrency(currencySelect.value);
    });
  }

  if (resetSettingsBtn) {
    resetSettingsBtn.addEventListener("click", () => {
      // Значения по умолчанию: RU, original, USD
      try {
        localStorage.removeItem("aiagenthub_lang");
        localStorage.removeItem("aiagenthub_theme");
        localStorage.removeItem("aiagenthub_currency");
      } catch {}

      setCurrentLang("ru");
      setCurrentTheme("original");
      setCurrentCurrency("usd");

      if (languageSelect) languageSelect.value = "ru";
      if (themeSelect) themeSelect.value = "original";
      if (currencySelect) currencySelect.value = "usd";

      applyTranslations();
      alert("Настройки сброшены к значениям по умолчанию (демо).");
    });
  }
} else {
  // Страница без настроек: просто применяем тему
  setCurrentTheme(getCurrentTheme());
}
  // Header auth button
  const openAuthFromHeader = document.getElementById("openAuthFromHeader");
  if (openAuthFromHeader) {
    openAuthFromHeader.addEventListener("click", () => openAuthModal());
  }

  // Auth modal elements
  const authModal = document.getElementById("authModal");
  const authClose = document.getElementById("authClose");
  const tabRegister = document.getElementById("tabRegister");
  const tabLogin = document.getElementById("tabLogin");
  const authSubmit = document.getElementById("authSubmit");
  const authSkip = document.getElementById("authSkip");
  const authName = document.getElementById("authName");
  const authEmail = document.getElementById("authEmail");
  const authPassword = document.getElementById("authPassword");

  let authMode = "register";

  if (authClose && authModal) {
    authClose.addEventListener("click", () => closeAuthModal());
    authModal.addEventListener("click", (e) => {
      if (e.target === authModal) closeAuthModal();
    });
  }

  if (tabRegister && tabLogin) {
    tabRegister.addEventListener("click", () => {
      authMode = "register";
      tabRegister.classList.add("active");
      tabLogin.classList.remove("active");
    });
    tabLogin.addEventListener("click", () => {
      authMode = "login";
      tabLogin.classList.add("active");
      tabRegister.classList.remove("active");
    });
  }

  if (authSubmit) {
    authSubmit.addEventListener("click", () => {
      if (!authEmail || !authPassword) return;
      const email = authEmail.value.trim();
      const pass = authPassword.value.trim();
      const name = authName ? authName.value.trim() : "";
      if (!email || !pass) {
        alert("Заполните email и пароль (демо).");
        return;
      }
      const user = { email, name: name || "Demo User" };
      setDemoUser(user);
      alert(authMode === "register"
        ? "Регистрация выполнена (демо). В реале здесь будет backend."
        : "Вход выполнен (демо).");
      closeAuthModal();
    });
  }

  if (authSkip) {
    authSkip.addEventListener("click", () => {
      setGuest();
      alert("Вы продолжаете как гость. Некоторые функции могут быть ограничены.");
      closeAuthModal();
    });
  }

  // Support & Requests forms (demo)
  const supportForm = document.getElementById("supportForm");
  if (supportForm) {
    supportForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Заявка в техподдержку отправлена (демо).");
      supportForm.reset();
    });
  }

  const requestAgentForm = document.getElementById("requestAgentForm");
  if (requestAgentForm) {
    requestAgentForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Идея агента отправлена (демо).");
      requestAgentForm.reset();
    });
  }

  const requestPartnerForm = document.getElementById("requestPartnerForm");
  if (requestPartnerForm) {
    requestPartnerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Партнёрский запрос / пожелание отправлено (демо).");
      requestPartnerForm.reset();
    });
  }

  // Settings demo save
  const settingsBtn = document.getElementById("settingsSaveBtn");
  if (settingsBtn) {
    settingsBtn.addEventListener("click", () => {
      alert("Настройки сохранены (демо). В продакшене данные уйдут в backend.");
    });
  }

  // Render hero agents
  const heroAgentsContainer = document.getElementById("heroAgents");
  if (heroAgentsContainer) {
    const featured = AGENTS.filter((a) => a.featured).slice(0, 4);
    heroAgentsContainer.innerHTML = featured.map((a) => `
      <div class="hero-agent-card">
        <strong>${a.name}</strong>
        <div class="agent-desc">${a.short}</div>
        <div class="hero-agent-meta">
          <span>${a.category}</span>
          <div style="font-size:8px;color:#22c55e;">↑ live</div>
        </div>
      </div>
    `).join("");
  }

  // Render featured agents on index
  const featuredGrid = document.getElementById("featuredAgents");
  if (featuredGrid) {
    const featured = AGENTS.filter((a) => a.featured);
    featuredGrid.innerHTML = featured.map(agentCardHTML).join("");
  }

  // Catalog page logic
  const catalogGrid = document.getElementById("catalogAgents");
  const searchInput = document.getElementById("searchInput");
  const filterChips = document.querySelectorAll("#filterChips .filter-chip");

  function renderCatalog() {
    if (!catalogGrid) return;
    const query = (searchInput?.value || "").toLowerCase();
    const activeChip = document.querySelector("#filterChips .filter-chip.active");
     const category = activeChip?.getAttribute("data-category") || "all";
    const favoritesOnly = activeChip?.getAttribute("data-filter") === "favorites";

    const filtered = AGENTS.filter((a) => {
      const matchesCategory = category === "all" || a.category === category;
      const inFavorites = !favoritesOnly || isFavorite(a.id);
      const text = (a.name + " " + a.short + " " + a.tags.join(" ")).toLowerCase();
      const matchesQuery = !query || text.includes(query);
      
      return matchesCategory && inFavorites && matchesQuery;
    });

    catalogGrid.innerHTML = filtered.length
      ? filtered.map(agentCardHTML).join("")
      : '<div style="font-size:11px;color:#6b7280;">Ничего не найдено под ваш запрос. Попробуйте изменить фильтры.</div>';
  }

  if (filterChips.length && catalogGrid) {
    filterChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        filterChips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        renderCatalog();
      });
    });
  }

  if (searchInput && catalogGrid) {
    searchInput.addEventListener("input", renderCatalog);
  }

  if (catalogGrid) {
    renderCatalog();
  }

  // Admin table
  const adminTableBody = document.querySelector("#adminAgentsTable tbody");
  if (adminTableBody) {
    adminTableBody.innerHTML = AGENTS.map((a, index) => {
      const status =
        index % 3 === 0
          ? '<span class="status-pill status-live"><span class="dot"></span>live</span>'
          : index % 3 === 1
          ? '<span class="status-pill status-review"><span class="dot"></span>review</span>'
          : '<span class="status-pill status-draft"><span class="dot"></span>draft</span>';
      return `
        <tr>
          <td>${a.name}</td>
          <td>${a.category}</td>
          <td>${status}</td>
          <td>
            <button style="padding:2px 6px;font-size:8px;border-radius:8px;border:1px solid rgba(75,85,99,0.9);background:var(--bg-main);color:var(--text-soft);cursor:pointer;">
              open
            </button>
          </td>
        </tr>
      `;
    }).join("");
  }

  
// Agent actions: connect + more (delegated)
document.addEventListener("click", (e) => {
  const favoriteBtn = e.target.closest(".agent-fav-btn");
  if (favoriteBtn) {
    e.stopPropagation();
    const card = favoriteBtn.closest(".agent-card");
    const id = card?.getAttribute("data-agent-id");
    if (id) {
      toggleFavorite(id);
      updateFavoriteState(id);
      renderCatalog();
    }
    return;
  }

  const moreBtn = e.target.closest(".more-btn");
  if (moreBtn) {
    const card = moreBtn.closest(".agent-card");
    if (!card) return;

    const isOpen = card.classList.contains("expanded");

    // Сворачиваем все карточки
    document.querySelectorAll(".agent-card.expanded").forEach((c) => {
      c.classList.remove("expanded");
      const span = c.querySelector(".more-btn span");
      if (span) span.textContent = "Подробнее";
    });

    // Открываем только текущую, если она была закрыта
    if (!isOpen) {
      card.classList.add("expanded");
      const span = moreBtn.querySelector("span");
      if (span) span.textContent = "Свернуть";
    }

    return;
  }

  const connectBtn = e.target.closest(".connect-btn");
   if (connectBtn) {
    if (!isAuthedOrGuest()) {
      openAuthModal();
    } else {
      alert("Подключение агента (демо). В реальном запуске здесь логика интеграции.");
    }
   }
});

  
// Auto-open auth modal on first visit to main page
const path = (window.location && window.location.pathname) || "";
const isMain =
  path.endsWith("/") ||
  path.endsWith("index.html") ||
  path === "" ||
  !path.includes(".html");

if (!isAuthedOrGuest() && isMain && typeof openAuthModal === "function") {
  setTimeout(() => {
    openAuthModal();
  }, 400);
}

// Scroll fade-in
  const fadeEls = document.querySelectorAll(".fade-in");
  if (fadeEls.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    fadeEls.forEach((el) => obs.observe(el));
  }

  // Apply translations last
  applyTranslations();
  document.documentElement.style.visibility = "";
});
