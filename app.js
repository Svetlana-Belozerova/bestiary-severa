const CARDS = [
  {
    name: 'Лапшин Леша',
    role: 'Тим-лид команды Север',
    img: 'assets/cards/01.webp',
    bg: 'radial-gradient(circle at 50% 35%, #1d3b4d 0%, #0d1d29 65%, #071017 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(125, 211, 252, 0.45), transparent 60%)',
    particle: 'snow',
    artFx: 'fx-snow',
    charAnim: 'anim-gentle',
  },
  {
    name: 'Рожков Саша',
    role: 'Разработчик',
    img: 'assets/cards/02.webp',
    bg: 'radial-gradient(circle at 50% 35%, #144340 0%, #0b2423 65%, #061313 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(250, 204, 21, 0.42), transparent 60%)',
    particle: 'sparks',
    artFx: 'fx-magic',
    charAnim: 'anim-tractor',
  },
  {
    name: 'Сарьян Дима',
    role: 'Разработчик',
    img: 'assets/cards/03.webp',
    bg: 'radial-gradient(circle at 50% 35%, #19314d 0%, #0d1b2c 65%, #060e18 100%)',
    aura: 'radial-gradient(circle at 50% 40%, rgba(253, 224, 71, 0.35), transparent 60%)',
    particle: 'stars',
    artFx: 'fx-magic',
    charAnim: 'anim-gentle',
  },
  {
    name: 'Галюк Саша',
    role: 'Разработчик',
    img: 'assets/cards/04.webp',
    bg: 'radial-gradient(circle at 50% 35%, #5c1914 0%, #2b0a08 65%, #140403 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(249, 115, 22, 0.52), transparent 60%)',
    particle: 'fire',
    artFx: 'fx-fire',
    charAnim: 'anim-rock',
  },
  {
    name: 'Обухов Илья',
    role: 'Разработчик',
    img: 'assets/cards/05.webp',
    bg: 'radial-gradient(circle at 50% 35%, #1d422d 0%, #0d2116 65%, #06100a 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(251, 146, 60, 0.42), transparent 60%)',
    particle: 'fire',
    artFx: 'fx-sound',
    charAnim: 'anim-bounce',
  },
  {
    name: 'Бабенко Миша',
    role: 'Разработчик',
    img: 'assets/cards/06.webp',
    bg: 'radial-gradient(circle at 50% 35%, #2b234d 0%, #141029 65%, #090714 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(192, 132, 252, 0.45), transparent 60%)',
    particle: 'gold',
    artFx: 'fx-magic',
    charAnim: 'anim-bounce',
  },
  {
    name: 'Волковинский Андрей',
    role: 'Разработчик',
    img: 'assets/cards/07.webp',
    bg: 'radial-gradient(circle at 50% 35%, #542818 0%, #2a120b 65%, #140804 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(239, 68, 68, 0.45), transparent 60%)',
    particle: 'sparks',
    artFx: 'fx-fire',
    charAnim: 'anim-berserk',
  },
  {
    name: 'Гришко Женя',
    role: 'Разработчик',
    img: 'assets/cards/08.webp',
    bg: 'radial-gradient(circle at 50% 35%, #214536 0%, #0f241b 65%, #07120d 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(163, 230, 53, 0.35), transparent 60%)',
    particle: 'leaves',
    artFx: 'fx-steam',
    charAnim: 'anim-gentle',
  },
  {
    name: 'Сазонов Дима',
    role: 'Разработчик',
    img: 'assets/cards/09.webp',
    bg: 'radial-gradient(circle at 50% 35%, #223f34 0%, #10211b 65%, #07100d 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(74, 222, 128, 0.34), transparent 60%)',
    particle: 'leaves',
    artFx: 'fx-magic',
    charAnim: 'anim-gentle',
  },
  {
    name: 'Квашнин Андрей',
    role: 'Разработчик',
    img: 'assets/cards/10.webp',
    bg: 'radial-gradient(circle at 50% 35%, #1f3c2d 0%, #0e1e16 65%, #060f0a 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(110, 231, 183, 0.36), transparent 60%)',
    particle: 'snow',
    artFx: 'fx-snow',
    charAnim: 'anim-gentle',
  },
  {
    name: 'Сенотрусов Кирилл',
    role: 'Разработчик',
    img: 'assets/cards/11.webp',
    bg: 'radial-gradient(circle at 50% 35%, #1c3154 0%, #0c182b 65%, #060b16 100%)',
    aura: 'radial-gradient(circle at 50% 40%, rgba(56, 189, 248, 0.44), transparent 60%)',
    particle: 'stars',
    artFx: 'fx-cosmos',
    charAnim: 'anim-bounce',
  },
  {
    name: 'Ищук Коля',
    role: 'Тестировщик',
    img: 'assets/cards/12.webp',
    bg: 'radial-gradient(circle at 50% 35%, #2c4a24 0%, #142611 65%, #091207 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(163, 230, 53, 0.42), transparent 60%)',
    particle: 'leaves',
    artFx: 'fx-magic',
    charAnim: 'anim-bounce',
  },
  {
    name: 'Шаповалова Саша',
    role: 'Тестировщик',
    img: 'assets/cards/13.webp',
    bg: 'radial-gradient(circle at 50% 35%, #371b3d 0%, #1a0c1f 65%, #0c050f 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(217, 70, 239, 0.44), transparent 60%)',
    particle: 'glitch',
    artFx: 'fx-glitch',
    charAnim: 'anim-assassin',
  },
  {
    name: 'Кулаев Дима',
    role: 'Product Owner',
    img: 'assets/cards/14.webp',
    bg: 'radial-gradient(circle at 50% 35%, #364523 0%, #1a2410 65%, #0c1207 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(250, 204, 21, 0.38), transparent 60%)',
    particle: 'gold',
    artFx: 'fx-steam',
    charAnim: 'anim-gentle',
  },
  {
    name: 'Васенев Ваня',
    role: 'Product Owner',
    img: 'assets/cards/15.webp',
    bg: 'radial-gradient(circle at 50% 35%, #1b3654 0%, #0d1b2b 65%, #060d17 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(250, 204, 21, 0.46), transparent 60%)',
    particle: 'gold',
    artFx: 'fx-magic',
    charAnim: 'anim-dance',
  },
  {
    name: 'Шулькин Женя',
    role: 'Product Owner',
    img: 'assets/cards/16.webp',
    bg: 'radial-gradient(circle at 50% 35%, #5c1919 0%, #2d0b0b 65%, #160404 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(248, 113, 113, 0.45), transparent 60%)',
    particle: 'sparks',
    artFx: 'fx-sound',
    charAnim: 'anim-dance',
  },
  {
    name: 'Лончакова Катя',
    role: 'Дизайнер интерфейсов',
    img: 'assets/cards/17.webp',
    bg: 'radial-gradient(circle at 50% 35%, #4f2536 0%, #26101a 65%, #12060b 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(244, 114, 182, 0.4), transparent 60%)',
    particle: 'feathers',
    artFx: 'fx-magic',
    charAnim: 'anim-gentle',
  },
  {
    name: 'Лисица Света',
    role: 'Дизайнер интерфейсов',
    img: 'assets/cards/18.webp',
    bg: 'radial-gradient(circle at 50% 35%, #632414 0%, #311008 65%, #170603 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(251, 146, 60, 0.48), transparent 60%)',
    particle: 'pixels',
    artFx: 'fx-pixels',
    charAnim: 'anim-assassin',
  },
  {
    name: 'Легендарный пряник',
    role: 'Артефакт',
    img: 'assets/cards/19.webp',
    bg: 'radial-gradient(circle at 50% 35%, #6b4416 0%, #362109 65%, #1a0f04 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(250, 204, 21, 0.48), transparent 60%)',
    particle: 'gold',
    artFx: 'fx-magic',
  },
  {
    name: 'IFRAME: Пожиратель спринтов',
    role: 'Рейд-босс',
    img: 'assets/cards/20.webp',
    bg: 'radial-gradient(circle at 50% 35%, #5c1212 0%, #2b0707 65%, #140303 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(239, 68, 68, 0.52), transparent 60%)',
    particle: 'fire',
    artFx: 'fx-fire',
  },
  {
    name: 'Проклятие Чумного Доктора',
    role: 'Запретная карта',
    img: 'assets/cards/21.webp',
    bg: 'radial-gradient(circle at 50% 35%, #341d4a 0%, #180d24 65%, #0b0512 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(168, 85, 247, 0.46), transparent 60%)',
    particle: 'glitch',
    artFx: 'fx-steam',
  },
  {
    name: 'Сбор анализов',
    role: 'Чилл-зона',
    img: 'assets/cards/22.webp',
    bg: 'radial-gradient(circle at 50% 35%, #234729 0%, #102413 65%, #071209 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(74, 222, 128, 0.38), transparent 60%)',
    particle: 'leaves',
    artFx: 'fx-steam',
  },
  {
    name: 'Дежурный спринта',
    role: 'Хранитель доски',
    img: 'assets/cards/23.webp',
    bg: 'radial-gradient(circle at 50% 35%, #1f334a 0%, #0e1926 65%, #060b12 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(148, 163, 184, 0.42), transparent 60%)',
    particle: 'sparks',
    artFx: 'fx-sound',
  },
  {
    name: 'Многоликая химера',
    role: 'Босс',
    img: 'assets/cards/24.webp',
    bg: 'radial-gradient(circle at 50% 35%, #5c2214 0%, #2d0f08 65%, #140603 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(249, 115, 22, 0.48), transparent 60%)',
    particle: 'fire',
    artFx: 'fx-fire',
  },
  {
    name: 'Рейд в китайку',
    role: 'Кооп-ивент',
    img: 'assets/cards/25.webp',
    bg: 'radial-gradient(circle at 50% 35%, #691b18 0%, #360c0a 65%, #1a0504 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(251, 191, 36, 0.45), transparent 60%)',
    particle: 'gold',
    artFx: 'fx-steam',
  },
  {
    name: 'Обеденная рыба',
    role: 'Токсик-атака',
    img: 'assets/cards/26.webp',
    bg: 'radial-gradient(circle at 50% 35%, #37471a 0%, #1a240b 65%, #0c1205 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(163, 230, 53, 0.46), transparent 60%)',
    particle: 'leaves',
    artFx: 'fx-steam',
  },
  {
    name: 'Замес на дейлике',
    role: 'Событие',
    img: 'assets/cards/27.webp',
    bg: 'radial-gradient(circle at 50% 35%, #6b2e12 0%, #361608 65%, #1a0a03 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(251, 146, 60, 0.5), transparent 60%)',
    particle: 'sparks',
    artFx: 'fx-fire',
  },
  {
    name: 'Сегодня на удалёнке',
    role: 'Заклинание',
    img: 'assets/cards/28.webp',
    bg: 'radial-gradient(circle at 50% 35%, #392754 0%, #1c122b 65%, #0d0814 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(192, 132, 252, 0.46), transparent 60%)',
    particle: 'stars',
    artFx: 'fx-magic',
  },
  {
    name: 'Даша Мантулина',
    role: 'Стажёр-дизайнер интерфейсов',
    img: 'assets/cards/29.webp',
    bg: 'radial-gradient(circle at 50% 35%, #3d2459 0%, #1d102c 65%, #0c0614 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(132, 235, 84, 0.42), transparent 60%)',
    particle: 'stars',
    artFx: 'fx-magic',
  },
  {
    name: 'Битва за очко Димы',
    role: 'Таинственное событие',
    img: 'assets/cards/30.webp',
    bg: 'radial-gradient(circle at 50% 35%, #4a235a 0%, #24102e 65%, #110617 100%)',
    aura: 'radial-gradient(circle at 50% 45%, rgba(192, 132, 252, 0.48), transparent 60%)',
    particle: 'glitch',
    artFx: 'fx-magic',
  },
];

const sceneIntro = document.getElementById('scene-intro');
const sceneCards = document.getElementById('scene-cards');
const parallaxForest = document.getElementById('parallax-forest');
const dynamicBg = document.getElementById('dynamic-bg');
const introVideoOverlay = document.getElementById('intro-video-overlay');
const introVideo = document.getElementById('intro-video');
const bgGradient = document.getElementById('bg-gradient');
const bgAura = document.getElementById('bg-aura');

const CARD_SPEECH = {
  'Лапшин Леша': 'Табличный командор Севера. Оружие: супер-таблица на тысячу строк и боевая падл-ракетка. Сила: тотальная структуризация, превращает любой хаос в идеальный Excel с фильтрами и защищает команду от перегрузок. Слабость: офисная засуха и анекдоты — получает дебафф на зрение в сухом воздухе и шанс пятьдесят процентов на неловкую тишину после шутки. Пассив: ближний спавн, появляется на базе быстрее всех и даёт сто процентов к заботе о команде Север.',
  'Рожков Саша': 'Нейро-спидранер. Оружие: трактор Nuxt-4 с автопилотом и промпт-пушкой. Сила: турбо-спидран, пересобирает целые проекты за сорок восемь часов и закрывает таски быстрее, чем продакт успевает их описать. Слабость: превышение скорости — рискует получить выговор от продакта за слишком быструю работу, слабеет без Сникерса и пива. Пассив: топливный бафф — один Сникерс удваивает скорость кодинга, а кружка пива полностью снимает усталость с век.',
  'Сарьян Дима': 'Затаившийся падаван. Оружие: линзы проницательного молчания. Сила: невозмутимость джедая и стопроцентный фокус на коде. Слабость: задержка боевого клича — в критической ситуации скорее промолчит, чем пойдёт в атаку первым. Пассив: благодарный слушатель — плюс двадцать к морали любого союзника, который пошутил рядом, даже если шутка так себе.',
  'Галюк Саша': 'Мото-кот Хаоса. Оружие: цепь от байка и усилитель Мяу-тысяча ватт. Сила: смелость пушить в прод по зову души, а не по скучной спеке. Слабость: проклятие рамки iframe — при виде встроенного фрейма байк глохнет и урон падает в ноль, а попытка разрядить обстановку смайлом 🙂 только пугает команду. Пассив: боевой клич Мяу — сбивает с толку вражеских менеджеров.',
  'Обухов Илья': 'Связной Севера. Оружие: священный творог с бананом. Сила: Коллеги, связь! — мгновенно поднимает шум и обсуждение на любом созвоне, не оставляя тишине шанса. Слабость: аллергия на тишину — совершенно не умеет молчать, Зелье Безмолвия или кнопка Mute на созвоне накладывают на него оглушающий дебафф. Пассив: зумерский энтузиазм — плюс сто процентов к разговорчивости в отряде и иммунитет к непогоде благодаря outdoor-броне.',
  'Бабенко Миша': 'Граф Кадилакула. Оружие: пачка конфет и самоклеящиеся рунические стикеры. Сила: скрытная метка на спину — незаметно клеит стикер на спину любому коллеге, пока тот отвлёкся на конфетку. Слабость: проклятие пустой конфетницы — без запаса сладостей не может отвлечь цель для стикера, а при слове 100sp получает минус пятьдесят процентов к вниманию из-за флешбэков. Пассив: аура сахарного братства — раздаёт конфеты союзникам в радиусе пяти метров, повышая уровень глюкозы и доверия.',
  'Волковинский Андрей': 'Берсерк Афобазола. Оружие: тяжёлая палица Редактор статей и блистер Афобазола. Сила: богатырская мощь и талант разжевать любую фичу на пальцах. Слабость: перегрев сэнсэя — если коллега не понял объяснение с первого раза, шкала ярости взлетает до ста процентов, а откат возможен только через Афобазол или распаковку сикрет-бокса. Пассив: лутбокс-традиция — после отпуска выдаёт команде случайный сикрет-бокс с фигуркой, поднимая боевой дух.',
  'Гришко Женя': 'Дзен-мастер маракуйи. Оружие: кислая маракуйя. Сила: абсолютное хладнокровие — рассудительно пилит мультикарточки, даже когда требования меняются каждый час, а Дима молчит. Слабость: игнор от продакта — бесконечное ожидание ответа по сорока страницам технического задания медленно истощает запас маны. Пассив: кислотный иммунитет — спокойно ест суперкислую маракуйю, от которой у обычных существ сводит челюсти.',
  'Сазонов Дима': 'Хитрый герцог Артёма. Оружие: боевые морские свинки. Сила: магия контента из Артёма — управляет CMS сайта DNS дистанционно, пока морские свинки следят за порядком. Слабость: битва за очко. Пассив: может заговорить тим-лида и добавить себе два очка к силе перед отпуском.',
  'Квашнин Андрей': 'Рич-страж удалёнки. Оружие: генератор сочных рич-фото и стелс-телепорт домой. Сила: абсолютный дзен вне офиса и магия красивых карточек товара. Слабость: аллергия на офисный вайб — при попадании в офис получает мгновенный дебафф Минус вайб, минус восемьдесят процентов к настроению. Пассив: повелитель крыс — домашние крысы охраняют его удалённое логово от непрошеных звонков.',
  'Сенотрусов Кирилл': 'Вело-демиург Нейрогуся. Оружие: аэродинамический шлем и боевой Нейрогусь. Сила: призыв нейро-птицы — выпускает Нейрогуся на Клуб. Слабость: дальний пинг из Иркутска — добраться до Владивостока может только в рамках редкого сезонного квеста. Пассив: бесконечная выносливость и плюс пятьдесят к карме команды просто за присутствие.',
  'Ищук Коля': 'Эльф светлых репортов. Оружие: лупа доброго баг-репорта и обезоруживающая вежливость. Сила: исцеляющий фидбек — находит баги так мило и вежливо, что разработчики сами хотят их поскорее починить. Слабость: непереносимость токсичности — не умеет грубить и не участвует в алко-рейдах в бар. Пассив: снимает любую токсичность в чате одним добрым сообщением.',
  'Шаповалова Саша': 'Ассасин багов. Оружие: кинжал продовой сверки. Сила: крит-урон правдой-маткой по кривой вёрстке. Слабость: проклятие первого квеста, iframe — при одном упоминании айфрейма в глазах вспыхивает праведный гнев. Пассив: иммунитет улицы Тихой — закалена суровым районом, не боится ни багов, ни злых продактов, а капюшон даёт плюс тридцать к скрытности.',
  'Кулаев Дима': 'Император позднего ответа. Оружие: сборник многостраничного технического задания. Сила: проницательность третьего глаза — видит суть любой задачи насквозь, даже если сам исчез из чата на сутки. Слабость: асимметричный пинг — отвечает раз в двадцать четыре часа, но впадает в ярость, если его перебить или не ответить ему за пять секунд. Пассив: накладывает немоту на любого, кто рискнул его перебить.',
  'Васенев Ваня': 'Шаман с бананом. Оружие: легендарный банан и папка отборных мемов. Сила: астральный реконнект — после фразы Ой, ещё раз, что? перезагружает реальность и выдаёт гениальный мем. Слабость: пинг на ретро девятьсот девяносто девять миллисекунд — периодически улетает в астрал посреди созвона с отсутствующим взглядом. Пассив: барный телепорт — мгновенно соглашается на любой поход в бар, превращая унылый вечер в праздник.',
  'Шулькин Женя': 'Инквизитор статусов. Оружие: спам-пулемёт Что по статусу? и гипно-шаг бачаты. Сила: тотальный мониторинг — находит всё, что сломалось, раньше системы алертинга и засыпает чат десятками сообщений. Слабость: ловушка компромисса и тишины — впадает в панику, если чат молчит больше десяти минут. Пассив: дипломатическая бачата — всегда легко договориться за пару па.',
  'Лончакова Катя': 'Столичная повелительница гусей. Оружие: элегантное перо и стая нарисованных гусей. Сила: возмущённый взгляд и призыв — одним взглядом делает интерфейс элегантным, а при опасности выпускает стаю красивых гусей. Слабость: московская дистанция и iframe — айфрейм остаётся главным боссом, способным пробить её столичное спокойствие. Пассив: столичный шик — рисует гусей с грацией, недоступной простым смертным.',
  'Лисица Света': 'Пиксель-фурия. Оружие: пиксельный штангенциркуль на 1px. Сила: сверхзвуковой дизайн — собирает макеты быстрее скорости света и находит сдвиг в один пиксель на проде, доводя разрабов до слёз. Слабость: пред-отпускной берсерк и игнор Димы — опасна в плохой день, особенно если Дима молчит в чате или на горизонте маячат мультикарточки. Пассив: мастер квартальных рейдов — каждые три месяца собирает всю гильдию в баре и периодически дропает спринтовые мемы.',
};

const btnWatch = document.getElementById('btn-watch');
const btnToIntro = document.getElementById('btn-to-intro');
const monsterPaw = document.getElementById('monster-paw');

const cardCounter = document.getElementById('card-counter');
const charName = document.getElementById('char-name');
const charRole = document.getElementById('char-role');

const deckViewport = document.getElementById('deck-viewport');
const windStack = document.getElementById('wind-stack');
const cardWrap = document.getElementById('card-3d-wrap');
const cardFlipper = document.getElementById('card-flipper');
const cardImg = document.getElementById('card-img');
const cardArtFx = document.getElementById('card-art-fx');

let currentScene = 'intro';
let currentIdx = 0;
let isFlipped = false;
let isAnimating = false;

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function isExtraCard(card) {
  const m = card.img.match(/(\d+)\./);
  return m && Number(m[1]) >= 19 && Number(m[1]) <= 28;
}

function shuffleCards() {
  const heroes = shuffleArray(CARDS.filter((c) => !isExtraCard(c)));
  const extras = shuffleArray(CARDS.filter((c) => isExtraCard(c)));

  // Выбираем уникальные позиции после персонажей, чтобы доп. карты никогда не шли подряд
  const slots = shuffleArray(heroes.map((_, i) => i)).slice(0, extras.length);
  const slotSet = new Set(slots);

  const result = [];
  let eIdx = 0;
  for (let i = 0; i < heroes.length; i++) {
    result.push(heroes[i]);
    if (slotSet.has(i) && eIdx < extras.length) {
      result.push(extras[eIdx++]);
    }
  }

  CARDS.splice(0, CARDS.length, ...result);
}

// ========================
// ПЕРЕКЛЮЧЕНИЕ СЦЕН
// ========================
function goToScene(name) {
  currentScene = name;
  if (name === 'cards') {
    shuffleCards();
    currentIdx = 0;
    renderCard(0);
    setParticleMode(CARDS[0].particle);
    dealCardEntrance();
  }

  sceneIntro.classList.toggle('scene--active', name === 'intro');
  sceneCards.classList.toggle('scene--active', name === 'cards');
  parallaxForest.classList.toggle('is-dimmed', name === 'cards');
  dynamicBg.classList.toggle('is-visible', name === 'cards');

  if (name === 'intro') {
    if (window.forestAudio) window.forestAudio.stopSpeech();
    setParticleMode('embers');
  }
}

// Лапы чудовищ при ховере на «Смотреть» (появляются по очереди и с разных сторон)
const PAW_IMAGES = [
  'assets/paw.webp',
  'assets/paw_2.webp',
  'assets/paw_3.webp',
  'assets/paw_4.webp',
];
PAW_IMAGES.forEach((src) => { new Image().src = src; });

const PAW_SIDES = ['from-bottom', 'from-left', 'from-right', 'from-top'];
const monsterPawImg = monsterPaw ? monsterPaw.querySelector('img') : null;
let pawOrderIdx = 0;
let lastPawSide = '';
let pawHideTimer = null;
let pawHoverCount = 0;
let isButtonStolen = false;

function triggerPawSteal() {
  if (!monsterPaw || isButtonStolen) return;
  isButtonStolen = true;
  clearTimeout(pawHideTimer);

  if (window.forestAudio) {
    window.forestAudio.start();
    window.forestAudio.playMonsterLaugh();
  }

  // Появляется лапа строго снизу по центру
  if (monsterPawImg) monsterPawImg.src = 'assets/paw.webp';
  monsterPaw.style.transition = 'none';
  monsterPaw.className = 'monster-paw from-center-bottom is-visible';

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      monsterPaw.style.transition = 'transform 0.78s cubic-bezier(0.22, 1, 0.36, 1)';
      monsterPaw.classList.add('is-out');
    });
  });

  // Дотянувшись до кнопки, утаскивает её вниз за край экрана
  setTimeout(() => {
    btnWatch.classList.remove('is-returning');
    btnWatch.classList.add('is-stolen');
    monsterPaw.style.transition = 'transform 0.95s cubic-bezier(0.32, 0.08, 0.24, 1)';
    monsterPaw.classList.remove('is-out');
  }, 780);

  // Через 5 секунд рука возвращает кнопку на место
  setTimeout(() => {
    monsterPaw.style.transition = 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)';
    monsterPaw.classList.add('is-out');
    btnWatch.classList.remove('is-stolen');
    btnWatch.classList.add('is-returning');

    // Убирает лапу обратно вниз
    setTimeout(() => {
      monsterPaw.style.transition = 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)';
      monsterPaw.classList.remove('is-out');
      setTimeout(() => {
        monsterPaw.classList.remove('is-visible');
        monsterPaw.style.transition = '';
        isButtonStolen = false;
        pawHoverCount = 0;
      }, 950);
    }, 850);
  }, 5780);
}

btnWatch.addEventListener('pointerenter', () => {
  if (!monsterPaw || isButtonStolen) return;
  pawHoverCount++;
  if (pawHoverCount >= 5) {
    triggerPawSteal();
    return;
  }

  clearTimeout(pawHideTimer);
  const choices = PAW_SIDES.filter((s) => s !== lastPawSide);
  const side = choices[Math.floor(Math.random() * choices.length)];
  lastPawSide = side;

  const currentSrc = PAW_IMAGES[pawOrderIdx];
  if (monsterPawImg) {
    monsterPawImg.src = currentSrc;
    pawOrderIdx = (pawOrderIdx + 1) % PAW_IMAGES.length;
  }

  const isHoof = currentSrc.includes('paw_2.');
  monsterPaw.style.transition = 'none';
  monsterPaw.className = `monster-paw ${side}${isHoof ? ' is-hoof' : ''} is-visible`;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      monsterPaw.style.transition = '';
      monsterPaw.classList.add('is-out');
    });
  });
});

btnWatch.addEventListener('pointerleave', () => {
  if (!monsterPaw || isButtonStolen) return;
  monsterPaw.classList.remove('is-out');
  pawHideTimer = setTimeout(() => {
    if (!monsterPaw.classList.contains('is-out') && !isButtonStolen) {
      monsterPaw.classList.remove('is-visible');
    }
  }, 1200);
});

btnWatch.addEventListener('pointerdown', () => {
  if (window.forestAudio) {
    window.forestAudio.start();
    window.forestAudio.playWoodClick();
  }
});

btnWatch.addEventListener('click', () => {
  if (monsterPaw) monsterPaw.classList.remove('is-out');
  if (window.forestAudio) {
    window.forestAudio.start();
    window.forestAudio.playPortalChime();
  }
  goToScene('cards');
});
btnToIntro.addEventListener('click', () => {
  goToScene('intro');
  replayIntroAnimation();
});

// Кнопки звука и голоса + автозапуск при первом взаимодействии
document.querySelectorAll('.sound-toggle-btn').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (window.forestAudio) window.forestAudio.toggleMute();
  });
});

function getVoiceUrl(card) {
  const num = card.img.match(/(\d+)\.(png|jpe?g|webp)$/i);
  return num ? `assets/voice/${num[1]}.mp3` : null;
}

document.querySelectorAll('.voice-toggle-btn').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (window.forestAudio) {
      const enabled = window.forestAudio.toggleVoice();
      if (enabled && currentScene === 'cards') {
        window.forestAudio.speakCard(getVoiceUrl(CARDS[currentIdx]));
      }
    }
  });
});

function isIntroVideoActive() {
  return introVideoOverlay && !introVideoOverlay.classList.contains('is-hidden');
}

function autoStartAudioOnce(e) {
  if (e.target && e.target.closest && e.target.closest('.sound-toggle-btn')) return;

  if (isIntroVideoActive() && introVideo) {
    introVideo.muted = false;
    if (introVideo.paused) {
      introVideo.play().catch(() => {});
    }
  }

  if (window.forestAudio && !window.forestAudio.isMuted) {
    window.forestAudio.start().then((started) => {
      if (started) {
        window.removeEventListener('click', autoStartAudioOnce);
        window.removeEventListener('pointerup', autoStartAudioOnce);
        window.removeEventListener('keydown', autoStartAudioOnce);
      }
    });
  }
}
window.addEventListener('click', autoStartAudioOnce);
window.addEventListener('pointerup', autoStartAudioOnce);
window.addEventListener('keydown', autoStartAudioOnce);

// Пробуем запустить фоновую музыку сразу при входе
if (window.forestAudio) {
  window.forestAudio.start();
}

// ========================
// ПАРАЛЛАКС МЫШИ
// ========================
let targetMx = 0;
let targetMy = 0;
let smoothMx = 0;
let smoothMy = 0;

window.addEventListener('pointermove', (e) => {
  targetMx = (e.clientX / window.innerWidth - 0.5) * 2;
  targetMy = (e.clientY / window.innerHeight - 0.5) * 2;
});

function updateParallax(now) {
  const t = (now || performance.now()) * 0.001;
  smoothMx += (targetMx - smoothMx) * 0.08;
  smoothMy += (targetMy - smoothMy) * 0.08;

  // Автономная плавная левитация и покачивание карточки + движение от мыши
  const idleX = Math.sin(t * 0.85) * 0.45;
  const idleY = Math.cos(t * 0.65) * 0.38;
  const floatY = Math.sin(t * 1.15) * 7;

  const ry = smoothMx * 7 + idleX * 7;
  const rx = -smoothMy * 6 - idleY * 6;
  const glareX = smoothMx + idleX * 0.8;
  const glareY = smoothMy + idleY * 0.8;

  const root = document.documentElement.style;
  root.setProperty('--mx', smoothMx.toFixed(4));
  root.setProperty('--my', smoothMy.toFixed(4));
  root.setProperty('--card-ry', `${ry.toFixed(2)}deg`);
  root.setProperty('--card-rx', `${rx.toFixed(2)}deg`);
  root.setProperty('--card-float-y', `${floatY.toFixed(2)}px`);
  root.setProperty('--glare-x', glareX.toFixed(4));
  root.setProperty('--glare-y', glareY.toFixed(4));
  root.setProperty('--art-px', `${(smoothMx * -4).toFixed(2)}px`);
  root.setProperty('--art-py', `${(smoothMy * -3).toFixed(2)}px`);

  requestAnimationFrame(updateParallax);
}
requestAnimationFrame(updateParallax);

// ========================
// КАРТОЧКИ
// ========================
function renderCard(idx) {
  const card = CARDS[idx];
  cardImg.src = card.img;
  cardImg.alt = `${card.name} — ${card.role}`;

  cardArtFx.className = `card-art-fx ${card.artFx}`;

  bgGradient.style.background = card.bg;
  bgAura.style.background = card.aura;

  cardCounter.textContent = `${idx + 1} / ${CARDS.length}`;
  charName.textContent = card.name;
  charRole.textContent = card.role;

  if (currentScene === 'cards') {
    setParticleMode(card.particle);
  }

  // Предзагрузка соседних карточек и их озвучки
  const nextIdx = (idx + 1) % CARDS.length;
  const prevIdx = (idx - 1 + CARDS.length) % CARDS.length;
  new Image().src = CARDS[nextIdx].img;
  new Image().src = CARDS[prevIdx].img;
  if (window.forestAudio && typeof window.forestAudio.preloadVoice === 'function') {
    window.forestAudio.preloadVoice(getVoiceUrl(card));
    window.forestAudio.preloadVoice(getVoiceUrl(CARDS[nextIdx]));
    window.forestAudio.preloadVoice(getVoiceUrl(CARDS[prevIdx]));
  }
}

function dealCardEntrance(fromDirection = 1) {
  isAnimating = true;
  isFlipped = true;
  if (window.forestAudio) {
    window.forestAudio.stopSpeech();
    window.forestAudio.playCardDeal();
  }

  cardWrap.classList.add('is-instant');
  cardFlipper.style.transition = 'none';
  cardFlipper.classList.add('is-flipped');

  const startX = fromDirection >= 0 ? 110 : -110;
  const startRot = fromDirection >= 0 ? 7 : -7;
  cardWrap.style.transform = `translate3d(${startX}px, -55px, 0) rotate(${startRot}deg) scale(0.84)`;
  cardWrap.style.opacity = '0';
  void cardWrap.offsetWidth;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      cardFlipper.style.transition = '';
      cardWrap.classList.remove('is-instant');
      cardWrap.style.transform = 'translate3d(0, 0, 0) rotate(0deg) scale(1)';
      cardWrap.style.opacity = '1';

      setTimeout(() => {
        isFlipped = false;
        cardFlipper.classList.remove('is-flipped');
        setTimeout(() => {
          isAnimating = false;
          if (currentScene === 'cards' && window.forestAudio) {
            window.forestAudio.speakCard(getVoiceUrl(CARDS[currentIdx]));
          }
        }, 520);
      }, 240);
    });
  });
}

function switchCard(nextIndex, direction) {
  if (isAnimating) return;
  isAnimating = true;

  const outX = direction > 0 ? -150 : 150;
  const outRot = direction > 0 ? -10 : 10;

  cardWrap.style.transform = `translate3d(${outX}px, 16px, 0) rotate(${outRot}deg) scale(0.9)`;
  cardWrap.style.opacity = '0';

  setTimeout(() => {
    currentIdx = (nextIndex + CARDS.length) % CARDS.length;
    renderCard(currentIdx);
    dealCardEntrance(direction);
  }, 200);
}

function replayIntroAnimation() {
  btnWatch.classList.remove('is-stolen', 'is-returning');
  parallaxForest.classList.remove('is-intro-static', 'is-intro-anim');
  sceneIntro.classList.remove('is-intro-static', 'is-intro-anim');
  void sceneIntro.offsetWidth;
  requestAnimationFrame(() => {
    parallaxForest.classList.add('is-intro-anim');
    sceneIntro.classList.add('is-intro-anim');
    scheduleIntroMagicBurst();
  });
}

function playFinaleWind() {
  if (isAnimating) return;
  isAnimating = true;
  cardWrap.style.transform = 'translateX(0) rotate(0deg) scale(1)';
  cardWrap.style.opacity = '1';
  if (window.forestAudio) {
    window.forestAudio.stopSpeech();
  }

  // Накладываем несколько карт одна на другую поверх текущей
  windStack.innerHTML = '';
  const stackCount = 5;
  const stackCards = [];

  for (let i = 0; i < stackCount; i++) {
    const cIdx = (currentIdx - (stackCount - i) + CARDS.length) % CARDS.length;
    const div = document.createElement('div');
    div.className = 'wind-card';
    const sx = (i - 2) * 14;
    const sy = (i - 2) * -8;
    const srot = (i - 2) * 3.5;
    div.style.setProperty('--sx', `${sx}px`);
    div.style.setProperty('--sy', `${sy}px`);
    div.style.setProperty('--srot', `${srot}deg`);
    div.style.setProperty('--bx', `${880 + i * 160}px`);
    div.style.setProperty('--by', `${-240 - i * 90}px`);
    div.style.setProperty('--brot', `${28 + i * 12}deg`);

    const img = document.createElement('img');
    img.src = i === stackCount - 1 ? 'assets/cards/back.webp' : CARDS[cIdx].img;
    img.alt = '';
    div.appendChild(img);
    windStack.appendChild(div);
    stackCards.push(div);

    setTimeout(() => {
      div.classList.add('is-stacked');
    }, i * 260);
  }

  // После наложения карт неспешно сдуваем всю стопку ветром
  setTimeout(() => {
    setParticleMode('leaves');
    if (window.forestAudio) {
      window.forestAudio.playWindGust();
    }
    cardWrap.style.setProperty('--bx', '1050px');
    cardWrap.style.setProperty('--by', '-320px');
    cardWrap.style.setProperty('--brot', '38deg');
    cardWrap.classList.add('is-blown');

    stackCards.forEach((el, idx) => {
      setTimeout(() => {
        el.classList.add('is-blown');
      }, idx * 160);
    });
  }, stackCount * 260 + 700);

  // Переключаемся на первый экран и заново запускаем интро-анимацию
  setTimeout(() => {
    windStack.innerHTML = '';
    cardWrap.classList.remove('is-blown');
    cardWrap.style.transform = '';
    cardWrap.style.opacity = '';
    goToScene('intro');
    replayIntroAnimation();
    isAnimating = false;
  }, stackCount * 260 + 3000);
}

function nextCard() {
  if (currentIdx === CARDS.length - 1) {
    playFinaleWind();
    return;
  }
  switchCard(currentIdx + 1, 1);
}

function prevCard() {
  switchCard(currentIdx - 1, -1);
}

// Клавиатура
window.addEventListener('keydown', (e) => {
  if (currentScene !== 'cards') {
    if (e.key === 'Enter' || e.key === ' ') {
      if (currentScene === 'intro') goToScene('cards');
    }
    return;
  }

  if (e.key === 'ArrowRight') nextCard();
  else if (e.key === 'ArrowLeft') prevCard();
});

// Колесо мыши с debounce
let wheelLock = false;
window.addEventListener('wheel', (e) => {
  if (currentScene !== 'cards' || wheelLock) return;
  if (Math.abs(e.deltaY) > 18 || Math.abs(e.deltaX) > 18) {
    wheelLock = true;
    const dir = e.deltaY + e.deltaX > 0 ? 1 : -1;
    if (dir > 0) nextCard();
    else prevCard();
    setTimeout(() => { wheelLock = false; }, 380);
  }
}, { passive: true });

// Свайп мышкой и тачем
let dragStartX = null;
let dragDeltaX = 0;

deckViewport.addEventListener('pointerdown', (e) => {
  if (isAnimating || e.button !== 0) return;
  dragStartX = e.clientX;
  dragDeltaX = 0;
  deckViewport.classList.add('is-dragging');
  cardWrap.classList.add('is-instant');
  deckViewport.setPointerCapture(e.pointerId);
});

deckViewport.addEventListener('pointermove', (e) => {
  if (dragStartX === null) return;
  dragDeltaX = e.clientX - dragStartX;
  const rot = dragDeltaX * 0.04;
  const opacity = Math.max(0.35, 1 - Math.abs(dragDeltaX) / 480);
  cardWrap.style.transform = `translateX(${dragDeltaX}px) rotate(${rot}deg)`;
  cardWrap.style.opacity = opacity;
});

function endDrag() {
  if (dragStartX === null) return;
  deckViewport.classList.remove('is-dragging');
  cardWrap.classList.remove('is-instant');

  const threshold = 70;
  if (dragDeltaX < -threshold) {
    dragStartX = null;
    nextCard();
  } else if (dragDeltaX > threshold) {
    dragStartX = null;
    prevCard();
  } else {
    dragStartX = null;
    cardWrap.style.transform = 'translateX(0) rotate(0deg) scale(1)';
    cardWrap.style.opacity = '1';
  }
}

deckViewport.addEventListener('pointerup', endDrag);
deckViewport.addEventListener('pointercancel', endDrag);

// ========================
// CANVAS-ЧАСТИЦЫ ПО СЮЖЕТУ
// ========================
const canvas = document.getElementById('fx-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let magicSparks = [];
let particleMode = 'snow';
let magicBurstTimer = null;

function triggerMagicBurst() {
  const cx = canvas.width * 0.5;
  const cy = canvas.height * 0.42;
  const leafPalette = ['#b87333', '#d48c3b', '#8ea352', '#c95f2b', '#e0a94f', '#6b8e4e'];
  for (let i = 0; i < 48; i++) {
    const angle = (Math.PI * 2 * i) / 48 + (Math.random() - 0.5) * 0.4;
    const speed = 2.4 + Math.random() * 5.2;
    magicSparks.push({
      x: cx + (Math.random() - 0.5) * 240,
      y: cy + (Math.random() - 0.5) * 110,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed * 0.75 - 0.8,
      size: 7 + Math.random() * 8,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.14,
      wobble: Math.random() * Math.PI * 2,
      life: 1.0,
      decay: 0.0075 + Math.random() * 0.007,
      color: leafPalette[Math.floor(Math.random() * leafPalette.length)],
    });
  }
}

function scheduleIntroMagicBurst() {
  clearTimeout(magicBurstTimer);
  magicBurstTimer = setTimeout(() => {
    if (currentScene === 'intro') {
      triggerMagicBurst();
    }
  }, 2200);
}

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function createParticle(mode) {
  const w = canvas.width;
  const h = canvas.height;
  const p = {
    x: Math.random() * w,
    y: Math.random() * h,
    size: 2 + Math.random() * 3,
    vx: (Math.random() - 0.5) * 0.6,
    vy: 0.4 + Math.random() * 1.1,
    alpha: 0.3 + Math.random() * 0.6,
    phase: Math.random() * Math.PI * 2,
    color: '#ffffff',
  };

  if (mode === 'embers') {
    p.x = w * (0.12 + Math.random() * 0.76);
    p.y = h + Math.random() * 80;
    p.vy = -(0.7 + Math.random() * 1.7);
    p.vx = (Math.random() - 0.5) * 0.8;
    p.size = 1.6 + Math.random() * 2.8;
    p.alpha = 0.45 + Math.random() * 0.55;
    const emberColors = ['#ff7a18', '#ffa733', '#fde047', '#ff5722'];
    p.color = emberColors[Math.floor(Math.random() * emberColors.length)];
  } else if (mode === 'fire' || mode === 'sparks') {
    p.y = h + Math.random() * 40;
    p.vy = -(0.9 + Math.random() * 1.9);
    p.vx = (Math.random() - 0.5) * 1.2;
    p.size = 1.8 + Math.random() * 3;
    p.color = mode === 'fire'
      ? (Math.random() > 0.4 ? '#fb923c' : '#fde047')
      : '#fcd34d';
  } else if (mode === 'stars') {
    p.vx = (Math.random() - 0.5) * 0.15;
    p.vy = (Math.random() - 0.5) * 0.15;
    p.size = 1.2 + Math.random() * 2.2;
    p.color = Math.random() > 0.3 ? '#e0f2fe' : '#fde68a';
  } else if (mode === 'leaves') {
    p.vx = 0.3 + Math.random() * 0.7;
    p.vy = 0.5 + Math.random() * 0.9;
    p.size = 4 + Math.random() * 4;
    p.color = Math.random() > 0.5 ? '#84cc16' : '#4ade80';
  } else if (mode === 'glitch' || mode === 'pixels') {
    p.vx = (Math.random() - 0.5) * 1.5;
    p.vy = -(0.4 + Math.random() * 1.1);
    p.size = 4 + Math.random() * 5;
    const palette = mode === 'glitch'
      ? ['#e879f9', '#38bdf8', '#c084fc']
      : ['#f97316', '#38bdf8', '#facc15', '#f43f5e'];
    p.color = palette[Math.floor(Math.random() * palette.length)];
  } else if (mode === 'gold') {
    p.vy = -(0.3 + Math.random() * 0.8);
    p.color = '#fde047';
  } else if (mode === 'feathers') {
    p.vx = (Math.random() - 0.5) * 0.8;
    p.vy = 0.35 + Math.random() * 0.65;
    p.size = 5 + Math.random() * 4;
    p.color = '#fff1f2';
  }
  return p;
}

function setParticleMode(mode) {
  particleMode = mode;
  const count = mode === 'embers' ? 58 : mode === 'stars' ? 55 : 40;
  particles = Array.from({ length: count }, () => createParticle(mode));
}

function tickParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.phase += particleMode === 'embers' ? 0.045 : 0.03;
    p.x += p.vx + Math.sin(p.phase) * (particleMode === 'embers' ? 0.55 : 0.25);
    p.y += p.vy;

    if (p.y > canvas.height + 20) {
      p.y = -15;
      p.x = Math.random() * canvas.width;
    } else if (p.y < -20) {
      p.y = canvas.height + 15;
      p.x = particleMode === 'embers' ? canvas.width * (0.12 + Math.random() * 0.76) : Math.random() * canvas.width;
    }
    if (p.x > canvas.width + 20) p.x = -15;
    if (p.x < -20) p.x = canvas.width + 15;

    ctx.save();
    const heightFade = particleMode === 'embers' ? Math.max(0, Math.min(1, p.y / (canvas.height * 0.75))) : 1;
    ctx.globalAlpha = p.alpha * heightFade * (0.75 + 0.25 * Math.sin(p.phase * 1.5));
    ctx.fillStyle = p.color;
    if (particleMode === 'embers') {
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;
    }

    if (particleMode === 'pixels' || particleMode === 'glitch') {
      ctx.fillRect(p.x, p.y, p.size, p.size);
    } else if (particleMode === 'leaves' || particleMode === 'feathers') {
      ctx.translate(p.x, p.y);
      ctx.rotate(p.phase);
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.45, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Листочки, разлетающиеся из-под плашки «Бестиарий Севера»
  for (let i = magicSparks.length - 1; i >= 0; i--) {
    const s = magicSparks[i];
    s.wobble += 0.08;
    s.x += s.vx + Math.sin(s.wobble) * 0.6;
    s.y += s.vy;
    s.vx *= 0.975;
    s.vy = s.vy * 0.975 + 0.045; // лёгкое падение вниз как у настоящих листьев
    s.rot += s.vrot;
    s.life -= s.decay;
    if (s.life <= 0) {
      magicSparks.splice(i, 1);
      continue;
    }
    ctx.save();
    ctx.globalAlpha = Math.min(1, s.life * 1.4);
    ctx.translate(s.x, s.y);
    ctx.rotate(s.rot);
    ctx.fillStyle = s.color;
    ctx.strokeStyle = '#1b110a';
    ctx.lineWidth = 1.2;
    // Форма заострённого листика с прожилкой
    ctx.beginPath();
    ctx.moveTo(-s.size, 0);
    ctx.quadraticCurveTo(0, -s.size * 0.65, s.size, 0);
    ctx.quadraticCurveTo(0, s.size * 0.65, -s.size, 0);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-s.size * 0.7, 0);
    ctx.lineTo(s.size * 0.7, 0);
    ctx.stroke();
    ctx.restore();
  }

  requestAnimationFrame(tickParticles);
}

// Стартовое интро-видео при первом входе: после 12с плавно затемняется, на 15с открывает основной экран
function hideIntroVideoOverlay() {
  if (!introVideoOverlay || introVideoOverlay.classList.contains('is-hidden')) return;
  if (introVideo) introVideo.pause();
  introVideoOverlay.classList.add('is-hidden');
  if (window.forestAudio && !window.forestAudio.isMuted) {
    window.forestAudio.start();
  }
  setTimeout(() => {
    introVideoOverlay.style.display = 'none';
  }, 980);
}

if (introVideo) {
  introVideo.addEventListener('timeupdate', () => {
    const t = introVideo.currentTime;
    if (t >= 12) {
      introVideo.classList.add('is-fading-dark');
      const fadeProgress = Math.min(1, (t - 12) / 3);
      introVideo.volume = Math.max(0, 1 - fadeProgress);
    }
    if (t >= 15) {
      hideIntroVideoOverlay();
    }
  });
  introVideo.addEventListener('ended', hideIntroVideoOverlay);
  introVideo.addEventListener('error', hideIntroVideoOverlay);
  introVideo.muted = false;
  introVideo.play().catch(() => {
    // Если браузер заблокировал автозапуск со звуком — запускаем без звука и размутим при первом клике
    introVideo.muted = true;
    introVideo.play().catch(hideIntroVideoOverlay);
  });
}

// Инициализация
shuffleCards();
renderCard(0);
setParticleMode('embers');
requestAnimationFrame(tickParticles);
