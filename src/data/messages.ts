import type { PressLinkId } from './content'

export type Locale = 'ru' | 'en'

export type PressLinkLabels = Record<PressLinkId, string>

export interface SiteMessages {
  metaTitle: string
  metaDescription: string
  navBio: string
  navLeague: string
  navTournament: string
  navPress: string
  navContact: string
  headerName: string
  menuOpen: string
  menuClose: string
  langRu: string
  langEn: string
  footerTagline: string
  footerCreditsPrefix: string
  footerCreditsAria: string
  heroAria: string
  heroBadge: string
  heroFirstName: string
  heroSurname: string
  heroRoles: readonly string[]
  heroLead: string
  heroCtaContact: string
  heroCtaMfl: string
  heroCtaTables: string
  heroPortraitCaption: string
  heroScrollBio: string
  marqueeAria: string
  leagueTicker: readonly string[]
  sectionBio: string
  bioTitle: string
  bioLead: string
  bioFacts: readonly { label: string; value: string }[]
  bioP1: string
  bioP2: string
  bioP3: string
  bioPullQuote: string
  bioPullCite: string
  bioPlayerLink: string
  bioFigureCaption: string
  sectionLeague: string
  mflTitle: string
  mflP1: string
  mflP2: string
  milestones: readonly { year: string; text: string }[]
  mflClubsLabel: string
  clubsChips: readonly string[]
  mflClubsFootnote: string
  sectionTournament: string
  napekeTitle: string
  napekeLead: string
  napekePoints: readonly string[]
  sectionPress: string
  pressIntro: string
  pressHighlight: string
  pressHighlightSource: string
  pressLinkLabels: PressLinkLabels
  sectionContact: string
  contactTitle: string
  contactLead: string
  contactHint: string
  contactMflChip: string
  contactTelegramChip: string
  contactPlayerChip: string
  contactBioChip: string
  contactStudioEyebrow: string
  contactStudioLead: string
  contactStudioCta: string
}

const pressLabelsRu: PressLinkLabels = {
  creator: 'Sports.ru — о медиафутболе и запуске лиги',
  sportStory: 'Sports.ru — о спорте как истории для зрителя',
  referee: 'Sports.ru — о судействе и «НаПике»',
  plans: 'Sports.ru — о планах и форматах',
  rambler: 'Рамблер / спорт',
}

const pressLabelsEn: PressLinkLabels = {
  creator: 'Sports.ru — on media football and launching the league',
  sportStory: 'Sports.ru — sport as a story for the viewer',
  referee: 'Sports.ru — refereeing and NaPike',
  plans: 'Sports.ru — plans and formats',
  rambler: 'Rambler / sport',
}

export const messages: Record<Locale, SiteMessages> = {
  ru: {
    metaTitle: 'Николай Осипов',
    metaDescription:
      'Николай Осипов — руководство Медийной футбольной лигой, проект «НаПике». Контакты и материалы.',
    navBio: 'Биография',
    navLeague: 'Лига',
    navTournament: 'НаПике',
    navPress: 'Пресса',
    navContact: 'Связаться',
    headerName: 'Николай Осипов',
    menuOpen: 'Меню',
    menuClose: 'Закрыть меню',
    langRu: 'RU',
    langEn: 'EN',
    footerTagline: 'Медийная футбольная лига · турнир «НаПике»',
    footerCreditsPrefix: 'Разработка сайта',
    footerCreditsAria: 'Продуктовая IT-студия FL App — открыть сайт',
    heroAria: 'Главный экран',
    heroBadge: 'Медийный футбол · в эфире',
    heroFirstName: 'Николай',
    heroSurname: 'Осипов',
    heroRoles: [
      'Президент Медийной футбольной лиги',
      'Игрок лиги',
      'Инициатор турнира «НаПике»',
    ],
    heroLead:
      'Курирую развитие Медиалиги как регулярного спортивно-медийного продукта: сезон, клубы, эфир и работа с аудиторией. Параллельно участвую в матчах как игрок и вывожу на рынок формат «НаПике» — турнир в логике международных медийных лиг.',
    heroCtaContact: 'Связаться',
    heroCtaMfl: 'Сайт Медиалиги',
    heroCtaTables: 'Турнирные таблицы',
    heroPortraitCaption: 'портрет',
    heroScrollBio: 'Дальше — биография',
    marqueeAria: 'Названия лиг и клубов Медийной футбольной лиги',
    leagueTicker: [
      'Медийная футбольная лига',
      'МФЛ',
      'НаПике',
      'mfl.life',
      'Кубок Селебрити',
      '2DROTS',
      'АМКАЛ',
      'ФК 10',
      'BROKE BOYS',
      'FIGHT NIGHTS',
      'LIT ENERGY',
      'PRIME SQUAD',
      'СИНДЕКАТ',
      'VIBE',
      'НАРОДНАЯ КОМАНДА',
      'Медийный футбол',
    ],
    sectionBio: '01 — Биография',
    bioTitle: 'Биография',
    bioLead:
      'Николай Осипов — один из центральных инициаторов медийного футбола в России: от первых крупных турниров медиакоманд к регулярной лиге с календарём, таблицами и трансляциями. Публичная траектория связана с построением продукта, в котором спорт, медиа и зрительская вовлечённость работают как единая система.',
    bioFacts: [
      { label: 'Основное направление', value: 'Медийный футбол, лига, турнирные форматы' },
      { label: 'Публичная роль', value: 'Президент Медиалиги, игрок лиги, инициатор «НаПике»' },
      { label: 'Ключевые вехи', value: 'Кубок Селебрити (2020), старт Медиалиги (2022), развитие сезонов' },
    ],
    bioP1:
      'В 2020 году был запущен Московский Кубок Селебрити — один из первых заметных форматов противостояния медиакоманд. С весны 2022 года стартовал дебютный сезон Медийной футбольной лиги; лига закрепилась как площадка для клубов блогеров и медиапроектов с полноценным спортивным и трансляционным контуром.',
    bioP2:
      'В интервью неоднократно подчёркивалась роль истории и подачи для удержания зрителя: спорт в эфире конкурирует за внимание не только с другими лигами, но и с любым контентом. Отсюда — требования к организации матчей, судейству, монтажу и нарративу вокруг турнира.',
    bioP3:
      'Сам выходит на поле Медиалиги как нападающий; это сознательная часть управленческой позиции — понимание темпа игры, решений судей и ощущения продукта «изнутри», а не только со стороны кабинета и трансляции.',
    bioPullQuote:
      'Спорт — это история для зрителя. Детали и подача создают ощущение, с которым человек остаётся в эфире.',
    bioPullCite: 'Sports.ru, медиафутбол',
    bioPlayerLink: 'Статистика и карточка игрока',
    bioFigureCaption: 'Медиалига · материалы сезона',
    sectionLeague: '02 — Лига',
    mflTitle: 'Медийная футбольная лига',
    mflP1:
      'Медиалига — регулярный турнир с групповыми этапами, плей-оффом и официальной статистикой. Матчи доступны в цифровом эфире; актуальные таблицы и составы публикуются на сайте лиги.',
    mflP2:
      'Экосистема сезона объединяет десятки клубов и сотни тысяч зрителей онлайн. Ниже — ориентир по командам; полный перечень и медиаматериалы — на mfl.life.',
    milestones: [
      { year: '2020', text: 'Московский Кубок Селебрити — крупный турнир медиакоманд' },
      { year: '2022', text: 'Дебютный сезон Медийной футбольной лиги' },
      { year: 'Сейчас', text: 'Регулярные сезоны, «НаПике», работа с эфиром и продуктом' },
    ],
    mflClubsLabel: 'Клубы сезона',
    clubsChips: [
      '2DROTS',
      'АМКАЛ',
      'ФК 10',
      'BROKE BOYS',
      'FIGHT NIGHTS',
      'LIT ENERGY',
      'PRIME SQUAD',
      'СИНДЕКАТ',
      'VIBE',
      'НАРОДНАЯ КОМАНДА',
    ],
    mflClubsFootnote: 'и другие клубы сезона.',
    sectionTournament: '03 — Турнир',
    napekeTitle: 'Турнир «НаПике»',
    napekeLead:
      '«НаПике» — турнир в формате, сопоставимом с международными медийными лигами: зал, высокий темп, участники из медиаполя. Формат и международный контекст неоднократно обсуждались в интервью; акцент — на зрелищности и вовлечении аудитории.',
    napekePoints: [
      'Игра в зале, формат 6 на 6',
      'Правила и драматургия, ориентированные на зрителя',
      'Интерактивные элементы, влияющие на ход матча',
    ],
    sectionPress: '04 — Пресса',
    pressIntro: 'Публикации и интервью',
    pressHighlight: 'Судьям нужно что-то решать с качеством работы.',
    pressHighlightSource: 'Sports.ru',
    pressLinkLabels: pressLabelsRu,
    sectionContact: '05 — Контакты',
    contactTitle: 'Деловые контакты',
    contactLead:
      'Запросы по партнёрству, медиа и сопровождению турниров направляйте на электронную почту. Ответ формируется рабочей командой; просьба указывать тему и контакт для обратной связи.',
    contactHint:
      'Официальный Telegram-канал — новости и анонсы. По PR и рекламе удобнее писать на почту osipov@mfl.life.',
    contactMflChip: 'Медиалига',
    contactTelegramChip: 'Telegram',
    contactPlayerChip: 'Профиль игрока',
    contactBioChip: 'Биография',
    contactStudioEyebrow: 'Разработка сайта',
    contactStudioLead:
      'Страницу спроектировала и реализовала продуктовая IT-студия FL App: цифровые продукты, интерфейсы и сервисы с упором на бизнес-результат.',
    contactStudioCta: 'fl-app.ru',
  },

  en: {
    metaTitle: 'Nikolay Osipov',
    metaDescription:
      'Nikolay Osipov — leadership of the Media Football League and the NaPike tournament. Contacts and materials.',
    navBio: 'Bio',
    navLeague: 'League',
    navTournament: 'NaPike',
    navPress: 'Press',
    navContact: 'Contact',
    headerName: 'Nikolay Osipov',
    menuOpen: 'Menu',
    menuClose: 'Close menu',
    langRu: 'RU',
    langEn: 'EN',
    footerTagline: 'Media Football League · NaPike tournament',
    footerCreditsPrefix: 'Website by',
    footerCreditsAria: 'FL App product studio — open website',
    heroAria: 'Hero',
    heroBadge: 'Media football · on air',
    heroFirstName: 'Nikolay',
    heroSurname: 'Osipov',
    heroRoles: ['President of the Media Football League', 'League player', 'Founder of the NaPike tournament'],
    heroLead:
      'I steer the MFL as a recurring sports-and-media product: the season, clubs, broadcasts, and audience engagement. At the same time I play in league matches and bring the NaPike format to market — a tournament built like international media-football leagues.',
    heroCtaContact: 'Get in touch',
    heroCtaMfl: 'League website',
    heroCtaTables: 'Standings',
    heroPortraitCaption: 'portrait',
    heroScrollBio: 'Next — biography',
    marqueeAria: 'Media Football League — leagues, formats, and clubs',
    leagueTicker: [
      'Media Football League',
      'MFL',
      'NaPike',
      'mfl.life',
      'Celebrity Cup',
      '2DROTS',
      'AMKAL',
      'FC 10',
      'BROKE BOYS',
      'FIGHT NIGHTS',
      'LIT ENERGY',
      'PRIME SQUAD',
      'SYNDICAT',
      'VIBE',
      'NARODNAYA KOMANDA',
      'Media football',
    ],
    sectionBio: '01 — Biography',
    bioTitle: 'Biography',
    bioLead:
      'Nikolay Osipov is a key driver of media football in Russia: from the first major creator-team tournaments to a full league season with a calendar, tables, and broadcasts. His public path is about building a product where sport, media, and viewer engagement work as one system.',
    bioFacts: [
      { label: 'Focus', value: 'Media football, the league, tournament formats' },
      { label: 'Public role', value: 'MFL president, league player, NaPike initiator' },
      { label: 'Milestones', value: 'Celebrity Cup (2020), MFL launch (2022), ongoing seasons' },
    ],
    bioP1:
      'In 2020, the Moscow Celebrity Cup launched — one of the first high-profile creator-team showdowns. The Media Football League’s debut season began in spring 2022; it has become the home for blogger and media-project clubs with a full competitive and broadcast setup.',
    bioP2:
      'Interviews have stressed how story and presentation keep viewers watching: on-air sport competes for attention not only with other leagues but with all content. That shapes how matches, refereeing, editing, and tournament narrative are organised.',
    bioP3:
      'He plays in the MFL as a forward by design — to feel match tempo, refereeing decisions, and the product from the inside, not only from the office or the control room.',
    bioPullQuote:
      'Sport is a story for the viewer. Details and delivery create the feeling that keeps people in the broadcast.',
    bioPullCite: 'Sports.ru, media football',
    bioPlayerLink: 'Player stats and profile',
    bioFigureCaption: 'MFL · season materials',
    sectionLeague: '02 — League',
    mflTitle: 'Media Football League',
    mflP1:
      'The MFL is a recurring tournament with group stages, playoffs, and official stats. Matches stream online; current tables and squads are published on the league site.',
    mflP2:
      'Each season’s ecosystem brings together dozens of clubs and hundreds of thousands of online viewers. Below is a snapshot of teams; the full list and media are on mfl.life.',
    milestones: [
      { year: '2020', text: 'Moscow Celebrity Cup — a major creator-team tournament' },
      { year: '2022', text: 'Debut season of the Media Football League' },
      { year: 'Now', text: 'Regular seasons, NaPike, broadcasts and product work' },
    ],
    mflClubsLabel: 'Clubs this season',
    clubsChips: [
      '2DROTS',
      'AMKAL',
      'FC 10',
      'BROKE BOYS',
      'FIGHT NIGHTS',
      'LIT ENERGY',
      'PRIME SQUAD',
      'SYNDICAT',
      'VIBE',
      'NARODNAYA KOMANDA',
    ],
    mflClubsFootnote: 'and other clubs this season.',
    sectionTournament: '03 — Tournament',
    napekeTitle: 'NaPike tournament',
    napekeLead:
      'NaPike is a tournament in a format comparable to international media leagues: indoor arena, high tempo, participants from the media space. The format and global context have been discussed in interviews; the emphasis is on spectacle and audience involvement.',
    napekePoints: [
      'Indoor game, 6v6 format',
      'Rules and drama shaped for the viewer',
      'Interactive elements that influence the match',
    ],
    sectionPress: '04 — Press',
    pressIntro: 'Articles and interviews',
    pressHighlight: 'Referees need to address the quality of their work.',
    pressHighlightSource: 'Sports.ru',
    pressLinkLabels: pressLabelsEn,
    sectionContact: '05 — Contact',
    contactTitle: 'Business contact',
    contactLead:
      'For partnerships, media, and tournament support, please email us. The team will reply; include a subject line and a return contact.',
    contactHint:
      'Official Telegram channel for news and updates. For PR and advertising, email osipov@mfl.life.',
    contactMflChip: 'MFL',
    contactTelegramChip: 'Telegram',
    contactPlayerChip: 'Player profile',
    contactBioChip: 'Biography',
    contactStudioEyebrow: 'Website development',
    contactStudioLead:
      'Designed and built by FL App, a product IT studio: digital products, interfaces, and services focused on outcomes.',
    contactStudioCta: 'fl-app.ru',
  },
}
