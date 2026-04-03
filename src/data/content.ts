/** Рабочая почта для деловых запросов и PR */
export const contactEmail = 'osipov@mfl.life' as const

export const links = {
  flApp: 'https://fl-app.ru/',
  mfl: 'https://mfl.life/',
  champs: 'https://mfl.life/champs/17/',
  player: 'https://mfl.life/players/3141/',
  telegram: 'https://t.me/osipovnikolayofficial',
  pressReferee:
    'https://www.sports.ru/mediafootball/1117082930-prezident-mfl-osipov-sudyam-nuzhno-chto-to-reshat-s-kachestvom-raboty.html',
  pressPlans:
    'https://www.sports.ru/mediafootball/1116541697-nikolaj-osipov-na-2025-god-planiruetsya-konczepcziya-kotoraya-pozvolit.html',
  pressRambler:
    'https://sport.rambler.ru/football/56078376-prezident-mfl-osipov-o-sudeystve-v-napike-im-nuzhno-chto-to-reshat-s-kachestvom-raboty.html',
  pressSportStory:
    'https://www.sports.ru/mediafootball/1115725758-prezident-medialigi-osipov-sport-eto-istoriya-dlya-zritelya-esli-ty-mo.html',
  pressCreator:
    'https://www.sports.ru/mediafootball/1117110707-nikolaj-osipov-ya-sozdatel-mediafutbola.html',
} as const

/** Порядок ссылок в блоке прессы — подписи в `messages` по `id` */
export const pressLinkItems = [
  { href: links.pressCreator, id: 'creator' },
  { href: links.pressSportStory, id: 'sportStory' },
  { href: links.pressReferee, id: 'referee' },
  { href: links.pressPlans, id: 'plans' },
  { href: links.pressRambler, id: 'rambler' },
] as const

export type PressLinkId = (typeof pressLinkItems)[number]['id']
