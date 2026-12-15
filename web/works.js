const FILMS = {
  "301": {
    "id": "301",
    "en": "The Matrix",
    "ru": "Матрица",
    "kp": 8.5,
    "im": 8.7,
    "url": "https://www.kinopoisk.ru/film/301/",
    "imdbId": "tt0133093"
  },
  "309": {
    "id": "309",
    "en": "Equilibrium",
    "ru": "Эквилибриум",
    "kp": 7.9,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/309/",
    "imdbId": "tt0238380"
  },
  "318": {
    "id": "318",
    "en": "The Italian Job",
    "ru": "Ограбление по-итальянски",
    "kp": 7.6,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/318/",
    "imdbId": "tt0317740"
  },
  "324": {
    "id": "324",
    "en": "Catch Me If You Can",
    "ru": "Поймай меня, если сможешь",
    "kp": 8.5,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/324/",
    "imdbId": "tt0264464"
  },
  "325": {
    "id": "325",
    "en": "The Godfather",
    "ru": "Крёстный отец",
    "kp": 8.7,
    "im": 9.2,
    "url": "https://www.kinopoisk.ru/film/325/",
    "imdbId": "tt0068646"
  },
  "326": {
    "id": "326",
    "en": "The Shawshank Redemption",
    "ru": "Побег из Шоушенка",
    "kp": 9.1,
    "im": 9.3,
    "url": "https://www.kinopoisk.ru/film/326/",
    "imdbId": "tt0111161"
  },
  "327": {
    "id": "327",
    "en": "The Godfather Part II",
    "ru": "Крёстный отец 2",
    "kp": 8.5,
    "im": 9,
    "url": "https://www.kinopoisk.ru/film/327/",
    "imdbId": "tt0071562"
  },
  "328": {
    "id": "328",
    "en": "The Lord of the Rings: The Fellowship of the Ring",
    "ru": "Властелин колец: Братство Кольца",
    "kp": 8.6,
    "im": 8.9,
    "url": "https://www.kinopoisk.ru/film/328/",
    "imdbId": "tt0120737"
  },
  "329": {
    "id": "329",
    "en": "Schindler’s List",
    "ru": "Список Шиндлера",
    "kp": 8.9,
    "im": 9,
    "url": "https://www.kinopoisk.ru/film/329/",
    "imdbId": "tt0108052"
  },
  "333": {
    "id": "333",
    "en": "Star Wars",
    "ru": "Звёздные войны: Эпизод 4 — Новая надежда",
    "kp": 8.1,
    "im": 8.6,
    "url": "https://www.kinopoisk.ru/film/333/",
    "imdbId": "tt0076759"
  },
  "338": {
    "id": "338",
    "en": "The Empire Strikes Back",
    "ru": "Звёздные войны: Эпизод 5 — Империя наносит ответный удар",
    "kp": 8.1,
    "im": 8.7,
    "url": "https://www.kinopoisk.ru/film/338/",
    "imdbId": "tt0080684"
  },
  "339": {
    "id": "339",
    "en": "Raiders of the Lost Ark",
    "ru": "Индиана Джонс: В поисках утраченного ковчега",
    "kp": 8,
    "im": 8.4,
    "url": "https://www.kinopoisk.ru/film/339/",
    "imdbId": "tt0082971"
  },
  "342": {
    "id": "342",
    "en": "Pulp Fiction",
    "ru": "Криминальное чтиво",
    "kp": 8.7,
    "im": 8.8,
    "url": "https://www.kinopoisk.ru/film/342/",
    "imdbId": "tt0110912"
  },
  "345": {
    "id": "345",
    "en": "The Silence of the Lambs",
    "ru": "Молчание ягнят",
    "kp": 8.3,
    "im": 8.6,
    "url": "https://www.kinopoisk.ru/film/345/",
    "imdbId": "tt0102926"
  },
  "350": {
    "id": "350",
    "en": "Goodfellas",
    "ru": "Славные парни",
    "kp": 8.1,
    "im": 8.7,
    "url": "https://www.kinopoisk.ru/film/350/",
    "imdbId": "tt0099685"
  },
  "358": {
    "id": "358",
    "en": "Taxi Driver",
    "ru": "Таксист",
    "kp": 7.7,
    "im": 8.2,
    "url": "https://www.kinopoisk.ru/film/358/",
    "imdbId": "tt0075314"
  },
  "361": {
    "id": "361",
    "en": "Fight Club",
    "ru": "Бойцовский клуб",
    "kp": 8.7,
    "im": 8.8,
    "url": "https://www.kinopoisk.ru/film/361/",
    "imdbId": "tt0137523"
  },
  "363": {
    "id": "363",
    "en": "L.A. Confidential",
    "ru": "Секреты Лос-Анджелеса",
    "kp": 7.9,
    "im": 8.2,
    "url": "https://www.kinopoisk.ru/film/363/",
    "imdbId": "tt0119488"
  },
  "371": {
    "id": "371",
    "en": "Saving Private Ryan",
    "ru": "Спасти рядового Райана",
    "kp": 8.2,
    "im": 8.6,
    "url": "https://www.kinopoisk.ru/film/371/",
    "imdbId": "tt0120815"
  },
  "374": {
    "id": "374",
    "en": "Raging Bull",
    "ru": "Бешеный бык",
    "kp": 7.8,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/374/",
    "imdbId": "tt0081398"
  },
  "377": {
    "id": "377",
    "en": "Se7en",
    "ru": "Семь",
    "kp": 8.3,
    "im": 8.6,
    "url": "https://www.kinopoisk.ru/film/377/",
    "imdbId": "tt0114369"
  },
  "382": {
    "id": "382",
    "en": "American History X",
    "ru": "Американская история X",
    "kp": 8.3,
    "im": 8.5,
    "url": "https://www.kinopoisk.ru/film/382/",
    "imdbId": "tt0120586"
  },
  "389": {
    "id": "389",
    "en": "Léon: The Professional",
    "ru": "Леон",
    "kp": 8.7,
    "im": 8.5,
    "url": "https://www.kinopoisk.ru/film/389/",
    "imdbId": "tt0110413"
  },
  "403": {
    "id": "403",
    "en": "Blade Runner",
    "ru": "Бегущий по лезвию",
    "kp": 7.8,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/403/",
    "imdbId": "tt0083658"
  },
  "435": {
    "id": "435",
    "en": "The Green Mile",
    "ru": "Зелёная миля",
    "kp": 9.1,
    "im": 8.6,
    "url": "https://www.kinopoisk.ru/film/435/",
    "imdbId": "tt0120689"
  },
  "448": {
    "id": "448",
    "en": "Forrest Gump",
    "ru": "Форрест Гамп",
    "kp": 8.9,
    "im": 8.8,
    "url": "https://www.kinopoisk.ru/film/448/",
    "imdbId": "tt0109830"
  },
  "464": {
    "id": "464",
    "en": "The Elephant Man",
    "ru": "Человек-слон",
    "kp": 8.1,
    "im": 8.2,
    "url": "https://www.kinopoisk.ru/film/464/",
    "imdbId": "tt0080678"
  },
  "467": {
    "id": "467",
    "en": "The Insider",
    "ru": "Свой человек",
    "kp": 7.6,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/467/",
    "imdbId": "tt0140352"
  },
  "474": {
    "id": "474",
    "en": "Gladiator",
    "ru": "Гладиатор",
    "kp": 8.6,
    "im": 8.5,
    "url": "https://www.kinopoisk.ru/film/474/",
    "imdbId": "tt0172495"
  },
  "500": {
    "id": "500",
    "en": "Dog Day Afternoon",
    "ru": "Собачий полдень",
    "kp": 7.7,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/500/",
    "imdbId": "tt0072890"
  },
  "519": {
    "id": "519",
    "en": "Rain Man",
    "ru": "Человек дождя",
    "kp": 8.2,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/519/",
    "imdbId": "tt0095953"
  },
  "530": {
    "id": "530",
    "en": "A Beautiful Mind",
    "ru": "Игры разума",
    "kp": 8.5,
    "im": 8.2,
    "url": "https://www.kinopoisk.ru/film/530/",
    "imdbId": "tt0268978"
  },
  "539": {
    "id": "539",
    "en": "Good Will Hunting",
    "ru": "Умница Уилл Хантинг",
    "kp": 8.1,
    "im": 8.4,
    "url": "https://www.kinopoisk.ru/film/539/",
    "imdbId": "tt0119217"
  },
  "546": {
    "id": "546",
    "en": "O Brother, Where Art Thou?",
    "ru": "О, где же ты, брат?",
    "kp": 7.3,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/546/",
    "imdbId": "tt0190590"
  },
  "548": {
    "id": "548",
    "en": "Road to Perdition",
    "ru": "Проклятый путь",
    "kp": 7.6,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/548/",
    "imdbId": "tt0257044"
  },
  "571": {
    "id": "571",
    "en": "Heat",
    "ru": "Схватка",
    "kp": 8.1,
    "im": 8.3,
    "url": "https://www.kinopoisk.ru/film/571/",
    "imdbId": "tt0113277"
  },
  "619": {
    "id": "619",
    "en": "The Bourne Identity",
    "ru": "Идентификация Борна",
    "kp": 7.8,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/619/",
    "imdbId": "tt0258463"
  },
  "627": {
    "id": "627",
    "en": "Cast Away",
    "ru": "Изгой",
    "kp": 8.3,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/627/",
    "imdbId": "tt0162222"
  },
  "770": {
    "id": "770",
    "en": "Ocean’s Eleven",
    "ru": "Одиннадцать друзей Оушена",
    "kp": 8.1,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/770/",
    "imdbId": "tt0240772"
  },
  "863": {
    "id": "863",
    "en": "Training Day",
    "ru": "Тренировочный день",
    "kp": 7.8,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/863/",
    "imdbId": "tt0139654"
  },
  "1091": {
    "id": "1091",
    "en": "Men in Black",
    "ru": "Люди в чёрном",
    "kp": 8,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/1091/",
    "imdbId": "tt0119654"
  },
  "1105": {
    "id": "1105",
    "en": "Malcolm X",
    "ru": "Малкольм Икс",
    "kp": 7.3,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/1105/",
    "imdbId": "tt0104797"
  },
  "1727": {
    "id": "1727",
    "en": "Bram Stoker’s Dracula",
    "ru": "Дракула",
    "kp": 7.8,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/1727/",
    "imdbId": "tt0103874"
  },
  "1968": {
    "id": "1968",
    "en": "Speed",
    "ru": "Скорость",
    "kp": 7.8,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/1968/",
    "imdbId": "tt0111257"
  },
  "1990": {
    "id": "1990",
    "en": "Point Break",
    "ru": "На гребне волны",
    "kp": 7.9,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/1990/",
    "imdbId": "tt0102685"
  },
  "2058": {
    "id": "2058",
    "en": "Chaplin",
    "ru": "Чаплин",
    "kp": 7.9,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/2058/",
    "imdbId": "tt0103939"
  },
  "2213": {
    "id": "2213",
    "en": "Titanic",
    "ru": "Титаник",
    "kp": 8.4,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/2213/",
    "imdbId": "tt0120338"
  },
  "2962": {
    "id": "2962",
    "en": "Primal Fear",
    "ru": "Первобытный страх",
    "kp": 7.8,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/2962/",
    "imdbId": "tt0117381"
  },
  "3442": {
    "id": "3442",
    "en": "Troy",
    "ru": "Троя",
    "kp": 8.1,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/3442/",
    "imdbId": "tt0332452"
  },
  "3556": {
    "id": "3556",
    "en": "GoldenEye",
    "ru": "Золотой глаз",
    "kp": 7,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/3556/",
    "imdbId": "tt0113189"
  },
  "3561": {
    "id": "3561",
    "en": "The Notebook",
    "ru": "Дневник памяти",
    "kp": 8.3,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/3561/",
    "imdbId": "tt0332280"
  },
  "3793": {
    "id": "3793",
    "en": "Constantine",
    "ru": "Константин: Повелитель тьмы",
    "kp": 7.9,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/3793/",
    "imdbId": "tt0360486"
  },
  "3915": {
    "id": "3915",
    "en": "The Fugitive",
    "ru": "Беглец",
    "kp": 7.9,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/3915/",
    "imdbId": "tt0106977"
  },
  "3961": {
    "id": "3961",
    "en": "Mission: Impossible",
    "ru": "Миссия невыполнима",
    "kp": 7.5,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/3961/",
    "imdbId": "tt0117060"
  },
  "3984": {
    "id": "3984",
    "en": "Donnie Brasco",
    "ru": "Донни Браско",
    "kp": 7.8,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/3984/",
    "imdbId": "tt0119008"
  },
  "4374": {
    "id": "4374",
    "en": "Pirates of the Caribbean: The Curse of the Black Pearl",
    "ru": "Пираты Карибского моря: Проклятие Чёрной жемчужины",
    "kp": 8.4,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/4374/",
    "imdbId": "tt0325980"
  },
  "4561": {
    "id": "4561",
    "en": "Jerry Maguire",
    "ru": "Джерри Магуайер",
    "kp": 7.4,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/4561/",
    "imdbId": "tt0116695"
  },
  "4628": {
    "id": "4628",
    "en": "Jackie Brown",
    "ru": "Джеки Браун",
    "kp": 7.1,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/4628/",
    "imdbId": "tt0119396"
  },
  "4695": {
    "id": "4695",
    "en": "Scarface",
    "ru": "Лицо со шрамом",
    "kp": 8.2,
    "im": 8.3,
    "url": "https://www.kinopoisk.ru/film/4695/",
    "imdbId": "tt0086250"
  },
  "4871": {
    "id": "4871",
    "en": "Scent of a Woman",
    "ru": "Запах женщины",
    "kp": 8.4,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/4871/",
    "imdbId": "tt0105323"
  },
  "4996": {
    "id": "4996",
    "en": "Dead Poets Society",
    "ru": "Общество мёртвых поэтов",
    "kp": 8.3,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/4996/",
    "imdbId": "tt0097165"
  },
  "5012": {
    "id": "5012",
    "en": "Gattaca",
    "ru": "Гаттака",
    "kp": 8,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/5012/",
    "imdbId": "tt0119177"
  },
  "5206": {
    "id": "5206",
    "en": "The Machinist",
    "ru": "Машинист",
    "kp": 7.6,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/5206/",
    "imdbId": "tt0361862"
  },
  "5565": {
    "id": "5565",
    "en": "Master and Commander: The Far Side of the World",
    "ru": "Хозяин морей: На краю земли",
    "kp": 7.6,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/5565/",
    "imdbId": "tt0311113"
  },
  "5622": {
    "id": "5622",
    "en": "Sleepy Hollow",
    "ru": "Сонная Лощина",
    "kp": 7.9,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/5622/",
    "imdbId": "tt0162661"
  },
  "6066": {
    "id": "6066",
    "en": "Driving Miss Daisy",
    "ru": "Шофёр мисс Дэйзи",
    "kp": 7.8,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/6066/",
    "imdbId": "tt0097239"
  },
  "6154": {
    "id": "6154",
    "en": "The Remains of the Day",
    "ru": "На исходе дня",
    "kp": 7.3,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/6154/",
    "imdbId": "tt0107943"
  },
  "6345": {
    "id": "6345",
    "en": "Rush Hour",
    "ru": "Час пик",
    "kp": 7.8,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/6345/",
    "imdbId": "tt0120812"
  },
  "6403": {
    "id": "6403",
    "en": "Philadelphia",
    "ru": "Филадельфия",
    "kp": 7.8,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/6403/",
    "imdbId": "tt0107818"
  },
  "6695": {
    "id": "6695",
    "en": "Star Wars: Episode I – The Phantom Menace",
    "ru": "Звёздные войны: Эпизод 1 — Скрытая угроза",
    "kp": 7.9,
    "im": 6.5,
    "url": "https://www.kinopoisk.ru/film/6695/",
    "imdbId": "tt0120915"
  },
  "6889": {
    "id": "6889",
    "en": "Man on Fire",
    "ru": "Гнев",
    "kp": 8,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/6889/",
    "imdbId": "tt0328107"
  },
  "8421": {
    "id": "8421",
    "en": "Edward Scissorhands",
    "ru": "Эдвард Руки-ножницы",
    "kp": 8,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/8421/",
    "imdbId": "tt0099487"
  },
  "9691": {
    "id": "9691",
    "en": "Inglourious Basterds",
    "ru": "Бесславные ублюдки",
    "kp": 8.1,
    "im": 8.4,
    "url": "https://www.kinopoisk.ru/film/9691/",
    "imdbId": "tt0361748"
  },
  "18368": {
    "id": "18368",
    "en": "Before Sunrise",
    "ru": "Перед рассветом",
    "kp": 8,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/18368/",
    "imdbId": "tt0112471"
  },
  "21540": {
    "id": "21540",
    "en": "Walk the Line",
    "ru": "Переступить черту",
    "kp": 7.7,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/21540/",
    "imdbId": "tt0358273"
  },
  "22791": {
    "id": "22791",
    "en": "Police Story",
    "ru": "Полицейская история",
    "kp": 7.9,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/22791/",
    "imdbId": "tt0089374"
  },
  "24693": {
    "id": "24693",
    "en": "Rumble in the Bronx",
    "ru": "Разборка в Бронксе",
    "kp": 7.7,
    "im": 6.8,
    "url": "https://www.kinopoisk.ru/film/24693/",
    "imdbId": "tt0113326"
  },
  "24705": {
    "id": "24705",
    "en": "Armour of God",
    "ru": "Доспехи Бога",
    "kp": 8,
    "im": 6.9,
    "url": "https://www.kinopoisk.ru/film/24705/",
    "imdbId": "tt0091431"
  },
  "24726": {
    "id": "24726",
    "en": "Drunken Master",
    "ru": "Пьяный мастер",
    "kp": 7.8,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/24726/",
    "imdbId": "tt0080179"
  },
  "38905": {
    "id": "38905",
    "en": "Charlie and the Chocolate Factory",
    "ru": "Чарли и шоколадная фабрика",
    "kp": 7.7,
    "im": 6.7,
    "url": "https://www.kinopoisk.ru/film/38905/",
    "imdbId": "tt0367594"
  },
  "47237": {
    "id": "47237",
    "en": "Batman Begins",
    "ru": "Бэтмен: Начало",
    "kp": 7.9,
    "im": 8.2,
    "url": "https://www.kinopoisk.ru/film/47237/",
    "imdbId": "tt0372784"
  },
  "49844": {
    "id": "49844",
    "en": "Casino Royale",
    "ru": "Казино Рояль",
    "kp": 7.8,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/49844/",
    "imdbId": "tt0381061"
  },
  "61237": {
    "id": "61237",
    "en": "Iron Man",
    "ru": "Железный человек",
    "kp": 8,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/film/61237/",
    "imdbId": "tt0371746"
  },
  "77859": {
    "id": "77859",
    "en": "Hotel Rwanda",
    "ru": "Отель «Руанда»",
    "kp": 7.8,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/77859/",
    "imdbId": "tt0395169"
  },
  "79741": {
    "id": "79741",
    "en": "ER",
    "ru": "Скорая помощь",
    "kp": 8.2,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/series/79741/",
    "imdbId": "tt0108757"
  },
  "81297": {
    "id": "81297",
    "en": "Million Dollar Baby",
    "ru": "Малышка на миллион",
    "kp": 8.2,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/81297/",
    "imdbId": "tt0405159"
  },
  "81314": {
    "id": "81314",
    "en": "The Departed",
    "ru": "Отступники",
    "kp": 8.5,
    "im": 8.5,
    "url": "https://www.kinopoisk.ru/film/81314/",
    "imdbId": "tt0407887"
  },
  "102198": {
    "id": "102198",
    "en": "The Illusionist",
    "ru": "Иллюзионист",
    "kp": 8,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/102198/",
    "imdbId": "tt0443543"
  },
  "102838": {
    "id": "102838",
    "en": "Zodiac",
    "ru": "Зодиак",
    "kp": 7.3,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/102838/",
    "imdbId": "tt0443706"
  },
  "104938": {
    "id": "104938",
    "en": "The Pursuit of Happyness",
    "ru": "В погоне за счастьем",
    "kp": 8.3,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/104938/",
    "imdbId": "tt0454921"
  },
  "104945": {
    "id": "104945",
    "en": "Michael Clayton",
    "ru": "Майкл Клейтон",
    "kp": 6.7,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/104945/",
    "imdbId": "tt0465538"
  },
  "111543": {
    "id": "111543",
    "en": "The Dark Knight",
    "ru": "Тёмный рыцарь",
    "kp": 8.5,
    "im": 9.1,
    "url": "https://www.kinopoisk.ru/film/111543/",
    "imdbId": "tt0468569"
  },
  "195334": {
    "id": "195334",
    "en": "The Prestige",
    "ru": "Престиж",
    "kp": 8.5,
    "im": 8.5,
    "url": "https://www.kinopoisk.ru/film/195334/",
    "imdbId": "tt0482571"
  },
  "195523": {
    "id": "195523",
    "en": "Westworld",
    "ru": "Мир Дикого Запада",
    "kp": 7.8,
    "im": 8.4,
    "url": "https://www.kinopoisk.ru/series/195523/",
    "imdbId": "tt0475784"
  },
  "195524": {
    "id": "195524",
    "en": "I Am Legend",
    "ru": "Я — легенда",
    "kp": 7.9,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/195524/",
    "imdbId": "tt0480249"
  },
  "196707": {
    "id": "196707",
    "en": "The Equalizer",
    "ru": "Великий уравнитель",
    "kp": 7.1,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/196707/",
    "imdbId": "tt0455944"
  },
  "252156": {
    "id": "252156",
    "en": "American Gangster",
    "ru": "Гангстер",
    "kp": 8,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/252156/",
    "imdbId": "tt0765429"
  },
  "257898": {
    "id": "257898",
    "en": "Shooter",
    "ru": "Стрелок",
    "kp": 7.7,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/257898/",
    "imdbId": "tt0822854"
  },
  "260898": {
    "id": "260898",
    "en": "Silence",
    "ru": "Молчание",
    "kp": 7.2,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/260898/",
    "imdbId": "tt0490215"
  },
  "263531": {
    "id": "263531",
    "en": "The Avengers",
    "ru": "Мстители",
    "kp": 7.9,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/263531/",
    "imdbId": "tt0848228"
  },
  "276376": {
    "id": "276376",
    "en": "Taken",
    "ru": "Заложница",
    "kp": 7.9,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/276376/",
    "imdbId": "tt0936501"
  },
  "276598": {
    "id": "276598",
    "en": "Drive",
    "ru": "Драйв",
    "kp": 7.2,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/276598/",
    "imdbId": "tt0780504"
  },
  "277676": {
    "id": "277676",
    "en": "The Fresh Prince of Bel-Air",
    "ru": "Принц из Беверли-Хиллз",
    "kp": 7.4,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/series/277676/",
    "imdbId": "tt0098800"
  },
  "278217": {
    "id": "278217",
    "en": "The Amazing Spider-Man",
    "ru": "Новый Человек-паук",
    "kp": 7,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/278217/",
    "imdbId": "tt0948470"
  },
  "279580": {
    "id": "279580",
    "en": "The Fighter",
    "ru": "Боец",
    "kp": 7.8,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/279580/",
    "imdbId": "tt0964517"
  },
  "391729": {
    "id": "391729",
    "en": "Boyhood",
    "ru": "Отрочество",
    "kp": 7.4,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/film/391729/",
    "imdbId": "tt1065073"
  },
  "397667": {
    "id": "397667",
    "en": "Shutter Island",
    "ru": "Остров проклятых",
    "kp": 8.6,
    "im": 8.2,
    "url": "https://www.kinopoisk.ru/film/397667/",
    "imdbId": "tt1130884"
  },
  "408871": {
    "id": "408871",
    "en": "Skyfall",
    "ru": "007: Координаты «Скайфолл»",
    "kp": 7.4,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/408871/",
    "imdbId": "tt1074638"
  },
  "420923": {
    "id": "420923",
    "en": "Sherlock Holmes",
    "ru": "Шерлок Холмс",
    "kp": 8.1,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/420923/",
    "imdbId": "tt0988045"
  },
  "427198": {
    "id": "427198",
    "en": "The Social Network",
    "ru": "Социальная сеть",
    "kp": 7.7,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/427198/",
    "imdbId": "tt1285016"
  },
  "447301": {
    "id": "447301",
    "en": "Inception",
    "ru": "Начало",
    "kp": 8.7,
    "im": 8.8,
    "url": "https://www.kinopoisk.ru/film/447301/",
    "imdbId": "tt1375666"
  },
  "455194": {
    "id": "455194",
    "en": "Prisoners",
    "ru": "Пленницы",
    "kp": 7.8,
    "im": 8.2,
    "url": "https://www.kinopoisk.ru/film/455194/",
    "imdbId": "tt1392214"
  },
  "462305": {
    "id": "462305",
    "en": "The Irishman",
    "ru": "Ирландец",
    "kp": 7.4,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/462305/",
    "imdbId": "tt1302006"
  },
  "462356": {
    "id": "462356",
    "en": "Lone Survivor",
    "ru": "Уцелевший",
    "kp": 7.2,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/462356/",
    "imdbId": "tt1091191"
  },
  "462487": {
    "id": "462487",
    "en": "Argo",
    "ru": "Операция «Арго»",
    "kp": 7.5,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/462487/",
    "imdbId": "tt1024648"
  },
  "462732": {
    "id": "462732",
    "en": "The Town",
    "ru": "Город воров",
    "kp": 7.4,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/462732/",
    "imdbId": "tt0840361"
  },
  "464130": {
    "id": "464130",
    "en": "Up in the Air",
    "ru": "Мне бы в небо",
    "kp": 7.3,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/464130/",
    "imdbId": "tt1193138"
  },
  "464963": {
    "id": "464963",
    "en": "Game of Thrones",
    "ru": "Игра престолов",
    "kp": 9,
    "im": 9.2,
    "url": "https://www.kinopoisk.ru/series/464963/",
    "imdbId": "tt0944947"
  },
  "470173": {
    "id": "470173",
    "en": "The Greatest Showman",
    "ru": "Величайший шоумен",
    "kp": 7.6,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/470173/",
    "imdbId": "tt1485796"
  },
  "503853": {
    "id": "503853",
    "en": "The Grey",
    "ru": "Схватка",
    "kp": 7.1,
    "im": 6.7,
    "url": "https://www.kinopoisk.ru/film/503853/",
    "imdbId": "tt1601913"
  },
  "505851": {
    "id": "505851",
    "en": "Edge of Tomorrow",
    "ru": "Грань будущего",
    "kp": 7.9,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/film/505851/",
    "imdbId": "tt1631867"
  },
  "522941": {
    "id": "522941",
    "en": "The Revenant",
    "ru": "Выживший",
    "kp": 7.9,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/522941/",
    "imdbId": "tt1663202"
  },
  "566055": {
    "id": "566055",
    "en": "Les Misérables",
    "ru": "Отверженные",
    "kp": 7.9,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/566055/",
    "imdbId": "tt1707386"
  },
  "572032": {
    "id": "572032",
    "en": "Top Gun: Maverick",
    "ru": "Топ Ган: Мэверик",
    "kp": 7.7,
    "im": 8.2,
    "url": "https://www.kinopoisk.ru/film/572032/",
    "imdbId": "tt1745960"
  },
  "577673": {
    "id": "577673",
    "en": "The Place Beyond the Pines",
    "ru": "Место под соснами",
    "kp": 7.3,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/577673/",
    "imdbId": "tt1817273"
  },
  "586397": {
    "id": "586397",
    "en": "Django Unchained",
    "ru": "Джанго освобождённый",
    "kp": 8.3,
    "im": 8.5,
    "url": "https://www.kinopoisk.ru/film/586397/",
    "imdbId": "tt1853728"
  },
  "589290": {
    "id": "589290",
    "en": "Blade Runner 2049",
    "ru": "Бегущий по лезвию 2049",
    "kp": 7.8,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/589290/",
    "imdbId": "tt1856101"
  },
  "649917": {
    "id": "649917",
    "en": "Hacksaw Ridge",
    "ru": "По соображениям совести",
    "kp": 8.3,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/649917/",
    "imdbId": "tt2119532"
  },
  "662359": {
    "id": "662359",
    "en": "The Accountant",
    "ru": "Расплата",
    "kp": 7.4,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/662359/",
    "imdbId": "tt2140479"
  },
  "692861": {
    "id": "692861",
    "en": "Gone Girl",
    "ru": "Исчезнувшая",
    "kp": 8,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/692861/",
    "imdbId": "tt2267998"
  },
  "706019": {
    "id": "706019",
    "en": "No Time to Die",
    "ru": "Не время умирать",
    "kp": 7.1,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/706019/",
    "imdbId": "tt2382320"
  },
  "722827": {
    "id": "722827",
    "en": "Birdman",
    "ru": "Бёрдмэн",
    "kp": 7.7,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/722827/",
    "imdbId": "tt2562232"
  },
  "762738": {
    "id": "762738",
    "en": "John Wick",
    "ru": "Джон Уик",
    "kp": 7,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/762738/",
    "imdbId": "tt2911666"
  },
  "807682": {
    "id": "807682",
    "en": "Logan",
    "ru": "Логан",
    "kp": 7.7,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/807682/",
    "imdbId": "tt3315342"
  },
  "819101": {
    "id": "819101",
    "en": "The Hateful Eight",
    "ru": "Омерзительная восьмёрка",
    "kp": 8,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/819101/",
    "imdbId": "tt3460252"
  },
  "835086": {
    "id": "835086",
    "en": "Ford v Ferrari",
    "ru": "Ford против Ferrari",
    "kp": 8.2,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/835086/",
    "imdbId": "tt1950186"
  },
  "841081": {
    "id": "841081",
    "en": "La La Land",
    "ru": "Ла-Ла Ленд",
    "kp": 8,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/841081/",
    "imdbId": "tt3783958"
  },
  "841700": {
    "id": "841700",
    "en": "The Martian",
    "ru": "Марсианин",
    "kp": 7.8,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/841700/",
    "imdbId": "tt3659388"
  },
  "972777": {
    "id": "972777",
    "en": "Darkest Hour",
    "ru": "Тёмные времена",
    "kp": 7.4,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/972777/",
    "imdbId": "tt4555426"
  },
  "1047883": {
    "id": "1047883",
    "en": "Once Upon a Time in Hollywood",
    "ru": "Однажды в… Голливуде",
    "kp": 7.7,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/1047883/",
    "imdbId": "tt7131622"
  },
  "1048334": {
    "id": "1048334",
    "en": "Joker",
    "ru": "Джокер",
    "kp": 8,
    "im": 8.3,
    "url": "https://www.kinopoisk.ru/film/1048334/",
    "imdbId": "tt7286456"
  },
  "1174293": {
    "id": "1174293",
    "en": "tick, tick… BOOM!",
    "ru": "Тик-так… БУМ!",
    "kp": 7.8,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/1174293/",
    "imdbId": "tt8721424"
  },
  "1188529": {
    "id": "1188529",
    "en": "Knives Out",
    "ru": "Достать ножи",
    "kp": 8.2,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/film/1188529/",
    "imdbId": "tt8946378"
  },
  "1262160": {
    "id": "1262160",
    "en": "The Father",
    "ru": "Отец",
    "kp": 7.9,
    "im": 8.2,
    "url": "https://www.kinopoisk.ru/film/1262160/",
    "imdbId": "tt10272386"
  },
  "1272469": {
    "id": "1272469",
    "en": "King Richard",
    "ru": "Король Ричард",
    "kp": 7.6,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/1272469/",
    "imdbId": "tt9620288"
  },
  "1309501": {
    "id": "1309501",
    "en": "C’mon C’mon",
    "ru": "Камон Камон",
    "kp": 7.5,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/1309501/",
    "imdbId": "tt10986222"
  },
  "1331649": {
    "id": "1331649",
    "en": "Slow Horses",
    "ru": "Медленные лошади",
    "kp": 7.9,
    "im": 8.4,
    "url": "https://www.kinopoisk.ru/series/1331649/",
    "imdbId": "tt5875444"
  },
  "4664634": {
    "id": "4664634",
    "en": "Oppenheimer",
    "ru": "Оппенгеймер",
    "kp": 8.1,
    "im": 8.2,
    "url": "https://www.kinopoisk.ru/film/4664634/",
    "imdbId": "tt15398776"
  },
  "419200": {
    "id": "419200",
    "en": "Kick-Ass",
    "ru": "Пипец",
    "kp": 6.9,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/419200/",
    "imdbId": "tt1250777"
  },
  "1392550": {
    "id": "1392550",
    "en": "Bullet Train",
    "ru": "Быстрее пули",
    "kp": 7.7,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/1392550/",
    "imdbId": "tt12593682"
  },
  "909898": {
    "id": "909898",
    "en": "Nocturnal Animals",
    "ru": "Под покровом ночи",
    "kp": 7.3,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/909898/",
    "imdbId": "tt4550098"
  },
  "679830": {
    "id": "679830",
    "en": "Avengers: Age of Ultron",
    "ru": "Мстители: Эра Альтрона",
    "kp": 7.3,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/679830/",
    "imdbId": "tt2395427"
  },
  "260991": {
    "id": "260991",
    "en": "Godzilla",
    "ru": "Годзилла",
    "kp": 6.1,
    "im": 6.4,
    "url": "https://www.kinopoisk.ru/film/260991/",
    "imdbId": "tt0831387"
  },
  "77576": {
    "id": "77576",
    "en": "Click",
    "ru": "Клик: С пультом по жизни",
    "kp": 7.1,
    "im": 6.4,
    "url": "https://www.kinopoisk.ru/film/77576/",
    "imdbId": "tt0389860"
  },
  "1794": {
    "id": "1794",
    "en": "50 First Dates",
    "ru": "50 первых поцелуев",
    "kp": 7.3,
    "im": 6.8,
    "url": "https://www.kinopoisk.ru/film/1794/",
    "imdbId": "tt0343660"
  },
  "1076152": {
    "id": "1076152",
    "en": "Uncut Gems",
    "ru": "Неогранённые алмазы",
    "kp": 7.2,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/1076152/",
    "imdbId": "tt5727208"
  },
  "1803": {
    "id": "1803",
    "en": "The Wedding Singer",
    "ru": "Певец на свадьбе",
    "kp": 6.9,
    "im": 6.9,
    "url": "https://www.kinopoisk.ru/film/1803/",
    "imdbId": "tt0120888"
  },
  "1437989": {
    "id": "1437989",
    "en": "Hustle",
    "ru": "Прорваться в НБА",
    "kp": 7.5,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/1437989/",
    "imdbId": "tt8009428"
  },
  "63912": {
    "id": "63912",
    "en": "The Taming of the Scoundrel",
    "ru": "Укрощение строптивого",
    "kp": 8.4,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/63912/",
    "imdbId": "tt0080439"
  },
  "147969": {
    "id": "147969",
    "en": "Madly in Love",
    "ru": "Безумно влюблённый",
    "kp": 8.1,
    "im": 6.9,
    "url": "https://www.kinopoisk.ru/film/147969/",
    "imdbId": "tt0082562"
  },
  "10179": {
    "id": "10179",
    "en": "The Con Artists",
    "ru": "Блеф",
    "kp": 8.2,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/10179/",
    "imdbId": "tt0076101"
  },
  "136947": {
    "id": "136947",
    "en": "Ace",
    "ru": "Туз",
    "kp": 7.9,
    "im": 6.4,
    "url": "https://www.kinopoisk.ru/film/136947/",
    "imdbId": "tt0082034"
  },
  "57738": {
    "id": "57738",
    "en": "Velvet Hands",
    "ru": "Бархатные ручки",
    "kp": 7.8,
    "im": 6.4,
    "url": "https://www.kinopoisk.ru/film/57738/",
    "imdbId": "tt0079523"
  },
  "355": {
    "id": "355",
    "en": "The Pianist",
    "ru": "Пианист",
    "kp": 8.5,
    "im": 8.5,
    "url": "https://www.kinopoisk.ru/film/355/",
    "imdbId": "tt0253474"
  },
  "683999": {
    "id": "683999",
    "en": "The Grand Budapest Hotel",
    "ru": "Отель «Гранд Будапешт»",
    "kp": 7.9,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/683999/",
    "imdbId": "tt2278388"
  },
  "504465": {
    "id": "504465",
    "en": "Midnight in Paris",
    "ru": "Полночь в Париже",
    "kp": 7.8,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/504465/",
    "imdbId": "tt1605783"
  },
  "5908": {
    "id": "5908",
    "en": "King Kong",
    "ru": "Кинг Конг",
    "kp": 7.6,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/5908/",
    "imdbId": "tt0360717"
  },
  "535337": {
    "id": "535337",
    "en": "Detachment",
    "ru": "Учитель на замену",
    "kp": 7.8,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/535337/",
    "imdbId": "tt1683526"
  },
  "80253": {
    "id": "80253",
    "en": "Le samouraï",
    "ru": "Самурай",
    "kp": 7.8,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/80253/",
    "imdbId": "tt0062229"
  },
  "93412": {
    "id": "93412",
    "en": "Purple Noon",
    "ru": "На ярком солнце",
    "kp": 7.8,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/93412/",
    "imdbId": "tt0054189"
  },
  "79507": {
    "id": "79507",
    "en": "The Red Circle",
    "ru": "Красный круг",
    "kp": 7.8,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/film/79507/",
    "imdbId": "tt0065531"
  },
  "79427": {
    "id": "79427",
    "en": "The Swimming Pool",
    "ru": "Бассейн",
    "kp": 7.6,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/79427/",
    "imdbId": "tt0064816"
  },
  "13540": {
    "id": "13540",
    "en": "Rocco and His Brothers",
    "ru": "Рокко и его братья",
    "kp": 8.1,
    "im": 8.2,
    "url": "https://www.kinopoisk.ru/film/13540/",
    "imdbId": "tt0054248"
  },
  "471": {
    "id": "471",
    "en": "Die Hard",
    "ru": "Крепкий орешек",
    "kp": 8.0,
    "im": 8.2,
    "url": "https://www.kinopoisk.ru/film/471/",
    "imdbId": "tt0095016"
  },
  "407636": {
    "id": "407636",
    "en": "Harry Potter and the Deathly Hallows - Part 2",
    "ru": "Гарри Поттер и Дары Смерти: Часть II",
    "kp": 8.2,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/407636/",
    "imdbId": "tt1201607"
  },
  "6148": {
    "id": "6148",
    "en": "Sense and Sensibility",
    "ru": "Разум и чувства",
    "kp": 7.9,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/6148/",
    "imdbId": "tt0114388"
  },
  "6144": {
    "id": "6144",
    "en": "Love Actually",
    "ru": "Реальная любовь",
    "kp": 8.0,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/6144/",
    "imdbId": "tt0314331"
  },
  "2544": {
    "id": "2544",
    "en": "Galaxy Quest",
    "ru": "В поисках галактики",
    "kp": 7.1,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/2544/",
    "imdbId": "tt0177789"
  },
  "312": {
    "id": "312",
    "en": "The Lord of the Rings: The Two Towers",
    "ru": "Властелин колец: Две крепости",
    "kp": 8.6,
    "im": 8.8,
    "url": "https://www.kinopoisk.ru/film/312/",
    "imdbId": "tt0167261"
  },
  "646674": {
    "id": "646674",
    "en": "Dawn of the Planet of the Apes",
    "ru": "Планета обезьян: Революция",
    "kp": 7.1,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/646674/",
    "imdbId": "tt2103281"
  },
  "590286": {
    "id": "590286",
    "en": "The Batman",
    "ru": "Бэтмен",
    "kp": 7.2,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/590286/",
    "imdbId": "tt1877830"
  },
  "7096": {
    "id": "7096",
    "en": "The Mask of Zorro",
    "ru": "Маска Зорро",
    "kp": 7.5,
    "im": 6.8,
    "url": "https://www.kinopoisk.ru/film/7096/",
    "imdbId": "tt0120746"
  },
  "8826": {
    "id": "8826",
    "en": "Desperado",
    "ru": "Отчаянный",
    "kp": 7.7,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/8826/",
    "imdbId": "tt0112851"
  },
  "1138762": {
    "id": "1138762",
    "en": "Pain and Glory",
    "ru": "Боль и слава",
    "kp": 7.3,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/1138762/",
    "imdbId": "tt8291806"
  },
  "10273": {
    "id": "10273",
    "en": "The 13th Warrior",
    "ru": "13-й воин",
    "kp": 7.4,
    "im": 6.6,
    "url": "https://www.kinopoisk.ru/film/10273/",
    "imdbId": "tt0120657"
  },
  "8151": {
    "id": "8151",
    "en": "Interview with the Vampire: The Vampire Chronicles",
    "ru": "Интервью с вампиром",
    "kp": 8.0,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/8151/",
    "imdbId": "tt0110148"
  },
  "444": {
    "id": "444",
    "en": "Terminator 2: Judgment Day",
    "ru": "Терминатор 2: Судный день",
    "kp": 8.4,
    "im": 8.6,
    "url": "https://www.kinopoisk.ru/film/444/",
    "imdbId": "tt0103064"
  },
  "6303": {
    "id": "6303",
    "en": "Predator",
    "ru": "Хищник",
    "kp": 7.9,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/6303/",
    "imdbId": "tt0093773"
  },
  "2443": {
    "id": "2443",
    "en": "Total Recall",
    "ru": "Вспомнить всё",
    "kp": 7.7,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/2443/",
    "imdbId": "tt0100802"
  },
  "2219": {
    "id": "2219",
    "en": "True Lies",
    "ru": "Правдивая ложь",
    "kp": 7.8,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/2219/",
    "imdbId": "tt0111503"
  },
  "507": {
    "id": "507",
    "en": "The Terminator",
    "ru": "Терминатор",
    "kp": 8.0,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/507/",
    "imdbId": "tt0088247"
  },
  "6034": {
    "id": "6034",
    "en": "The Secret Life of Walter Mitty",
    "ru": "Невероятная жизнь Уолтера Митти",
    "kp": 7.7,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/6034/",
    "imdbId": "tt0359950"
  },
  "178580": {
    "id": "178580",
    "en": "Night at the Museum",
    "ru": "Ночь в музее",
    "kp": 7.0,
    "im": 6.5,
    "url": "https://www.kinopoisk.ru/film/178580/",
    "imdbId": "tt0477347"
  },
  "750": {
    "id": "750",
    "en": "Meet the Parents",
    "ru": "Знакомство с родителями",
    "kp": 7.5,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/750/",
    "imdbId": "tt0212338"
  },
  "809": {
    "id": "809",
    "en": "The Royal Tenenbaums",
    "ru": "Семейка Тененбаум",
    "kp": 7.4,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/809/",
    "imdbId": "tt0265666"
  },
  "23576": {
    "id": "23576",
    "en": "Dodgeball: A True Underdog Story",
    "ru": "Вышибалы",
    "kp": 6.3,
    "im": 6.7,
    "url": "https://www.kinopoisk.ru/film/23576/",
    "imdbId": "tt0364725"
  },
  "502838": {
    "id": "502838",
    "en": "Sherlock",
    "ru": "Шерлок",
    "kp": 8.9,
    "im": 9,
    "url": "https://www.kinopoisk.ru/series/502838/",
    "imdbId": "tt1475582"
  },
  "635772": {
    "id": "635772",
    "en": "The Imitation Game",
    "ru": "Игра в имитацию",
    "kp": 7.8,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/635772/",
    "imdbId": "tt2084970"
  },
  "409600": {
    "id": "409600",
    "en": "Doctor Strange",
    "ru": "Доктор Стрэндж",
    "kp": 7.5,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/409600/",
    "imdbId": "tt1211837"
  },
  "1262931": {
    "id": "1262931",
    "en": "The Power of the Dog",
    "ru": "Власть пса",
    "kp": 6.6,
    "im": 6.8,
    "url": "https://www.kinopoisk.ru/film/1262931/",
    "imdbId": "tt10293406"
  },
  "408876": {
    "id": "408876",
    "en": "The Hobbit: The Desolation of Smaug",
    "ru": "Хоббит: Пустошь Смауга",
    "kp": 8.0,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/408876/",
    "imdbId": "tt1170358"
  },
  "527": {
    "id": "527",
    "en": "Groundhog Day",
    "ru": "День сурка",
    "kp": 8.1,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/527/",
    "imdbId": "tt0107048"
  },
  "5930": {
    "id": "5930",
    "en": "Lost in Translation",
    "ru": "Трудности перевода",
    "kp": 7.2,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/5930/",
    "imdbId": "tt0335266"
  },
  "2467": {
    "id": "2467",
    "en": "Ghostbusters",
    "ru": "Охотники за привидениями",
    "kp": 8.0,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/2467/",
    "imdbId": "tt0087332"
  },
  "425673": {
    "id": "425673",
    "en": "Ghostbusters",
    "ru": "Охотники за привидениями",
    "kp": 4.4,
    "im": 6.8,
    "url": "https://www.kinopoisk.ru/film/425673/",
    "imdbId": "tt1289401"
  },
  "474935": {
    "id": "474935",
    "en": "A Star Is Born",
    "ru": "Звезда родилась",
    "kp": 7.4,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/474935/",
    "imdbId": "tt1517451"
  },
  "462938": {
    "id": "462938",
    "en": "Silver Linings Playbook",
    "ru": "Мой парень – псих",
    "kp": 7.2,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/462938/",
    "imdbId": "tt1045658"
  },
  "462606": {
    "id": "462606",
    "en": "Limitless",
    "ru": "Области тьмы",
    "kp": 8.0,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/462606/",
    "imdbId": "tt1219289"
  },
  "683919": {
    "id": "683919",
    "en": "American Sniper",
    "ru": "Снайпер",
    "kp": 7.0,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/683919/",
    "imdbId": "tt2179136"
  },
  "4484": {
    "id": "4484",
    "en": "The Mummy",
    "ru": "Мумия",
    "kp": 7.8,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/4484/",
    "imdbId": "tt0120616"
  },
  "4321512": {
    "id": "4321512",
    "en": "The Whale",
    "ru": "Кит",
    "kp": 7.7,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/4321512/",
    "imdbId": "tt13833688"
  },
  "2408": {
    "id": "2408",
    "en": "Blast from the Past",
    "ru": "Взрыв из прошлого",
    "kp": 7.6,
    "im": 6.7,
    "url": "https://www.kinopoisk.ru/film/2408/",
    "imdbId": "tt0124298"
  },
  "760": {
    "id": "760",
    "en": "The Mummy Returns",
    "ru": "Мумия возвращается",
    "kp": 7.4,
    "im": 6.4,
    "url": "https://www.kinopoisk.ru/film/760/",
    "imdbId": "tt0209163"
  },
  "61297": {
    "id": "61297",
    "en": "Crash",
    "ru": "Столкновение",
    "kp": 7.8,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/61297/",
    "imdbId": "tt0375679"
  },
  "395": {
    "id": "395",
    "en": "The Sixth Sense",
    "ru": "Шестое чувство",
    "kp": 8.2,
    "im": 8.2,
    "url": "https://www.kinopoisk.ru/film/395/",
    "imdbId": "tt0167404"
  },
  "2656": {
    "id": "2656",
    "en": "The Fifth Element",
    "ru": "Пятый элемент",
    "kp": 8.2,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/2656/",
    "imdbId": "tt0119116"
  },
  "502": {
    "id": "502",
    "en": "Twelve Monkeys",
    "ru": "12 обезьян",
    "kp": 7.8,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/502/",
    "imdbId": "tt0114746"
  },
  "413080": {
    "id": "413080",
    "en": "21 Jump Street",
    "ru": "Мачо и ботан",
    "kp": 7.0,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/413080/",
    "imdbId": "tt1232829"
  },
  "638053": {
    "id": "638053",
    "en": "Foxcatcher",
    "ru": "Охотник на лис",
    "kp": 6.5,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/638053/",
    "imdbId": "tt1100089"
  },
  "77531": {
    "id": "77531",
    "en": "Coach Carter",
    "ru": "Тренер Картер",
    "kp": 8.1,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/77531/",
    "imdbId": "tt0393162"
  },
  "980011": {
    "id": "980011",
    "en": "Logan Lucky",
    "ru": "Удача Логана",
    "kp": 6.9,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/980011/",
    "imdbId": "tt5439796"
  },
  "415687": {
    "id": "415687",
    "en": "Dear John",
    "ru": "Дорогой Джон",
    "kp": 7.2,
    "im": 6.3,
    "url": "https://www.kinopoisk.ru/film/415687/",
    "imdbId": "tt0989757"
  },
  "417846": {
    "id": "417846",
    "en": "Sons of Anarchy",
    "ru": "Сыны анархии",
    "kp": 8.2,
    "im": 8.5,
    "url": "https://www.kinopoisk.ru/series/417846/",
    "imdbId": "tt1124373"
  },
  "1143242": {
    "id": "1143242",
    "en": "The Gentlemen",
    "ru": "Джентльмены",
    "kp": 8.6,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/1143242/",
    "imdbId": "tt8367814"
  },
  "546915": {
    "id": "546915",
    "en": "Pacific Rim",
    "ru": "Тихоокеанский рубеж",
    "kp": 7.0,
    "im": 6.9,
    "url": "https://www.kinopoisk.ru/film/546915/",
    "imdbId": "tt1663662"
  },
  "939411": {
    "id": "939411",
    "en": "Papillon",
    "ru": "Мотылёк",
    "kp": 7.9,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/939411/",
    "imdbId": "tt5093026"
  },
  "824437": {
    "id": "824437",
    "en": "King Arthur: Legend of the Sword",
    "ru": "Меч короля Артура",
    "kp": 7.2,
    "im": 6.7,
    "url": "https://www.kinopoisk.ru/film/824437/",
    "imdbId": "tt1972591"
  },
  "676266": {
    "id": "676266",
    "en": "Captain America: The Winter Soldier",
    "ru": "Первый мститель: Другая война",
    "kp": 7.3,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/676266/",
    "imdbId": "tt1843866"
  },
  "843650": {
    "id": "843650",
    "en": "Avengers: Endgame",
    "ru": "Мстители: Финал",
    "kp": 7.9,
    "im": 8.4,
    "url": "https://www.kinopoisk.ru/film/843650/",
    "imdbId": "tt4154796"
  },
  "566283": {
    "id": "566283",
    "en": "Snowpiercer",
    "ru": "Сквозь снег",
    "kp": 6.8,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/566283/",
    "imdbId": "tt1706620"
  },
  "929348": {
    "id": "929348",
    "en": "Gifted",
    "ru": "Одаренная",
    "kp": 8.0,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/929348/",
    "imdbId": "tt4481414"
  },
  "822709": {
    "id": "822709",
    "en": "Thor: Ragnarok",
    "ru": "Тор: Рагнарёк",
    "kp": 7.7,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/film/822709/",
    "imdbId": "tt3501632"
  },
  "596125": {
    "id": "596125",
    "en": "Rush",
    "ru": "Гонка",
    "kp": 8.1,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/596125/",
    "imdbId": "tt1979320"
  },
  "1190387": {
    "id": "1190387",
    "en": "Extraction",
    "ru": "Тайлер Рейк: Операция по спасению",
    "kp": 6.9,
    "im": 6.8,
    "url": "https://www.kinopoisk.ru/film/1190387/",
    "imdbId": "tt8936646"
  },
  "1388409": {
    "id": "1388409",
    "en": "Furiosa: A Mad Max Saga",
    "ru": "Фуриоса: Хроники Безумного Макса",
    "kp": 7.1,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/1388409/",
    "imdbId": "tt12037194"
  },
  "689066": {
    "id": "689066",
    "en": "Guardians of the Galaxy",
    "ru": "Стражи Галактики",
    "kp": 7.9,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/689066/",
    "imdbId": "tt2015381"
  },
  "594554": {
    "id": "594554",
    "en": "Jurassic World",
    "ru": "Мир Юрского периода",
    "kp": 6.9,
    "im": 6.9,
    "url": "https://www.kinopoisk.ru/film/594554/",
    "imdbId": "tt0369610"
  },
  "432791": {
    "id": "432791",
    "en": "Moneyball",
    "ru": "Человек, который изменил всё",
    "kp": 7.7,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/432791/",
    "imdbId": "tt1210166"
  },
  "470689": {
    "id": "470689",
    "en": "Passengers",
    "ru": "Пассажиры",
    "kp": 7.2,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/470689/",
    "imdbId": "tt1355644"
  },
  "841263": {
    "id": "841263",
    "en": "Guardians of the Galaxy Vol. 2",
    "ru": "Стражи Галактики. Часть 2",
    "kp": 7.8,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/841263/",
    "imdbId": "tt3896198"
  },
  "557837": {
    "id": "557837",
    "en": "Carnage",
    "ru": "Резня",
    "kp": 7.3,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/557837/",
    "imdbId": "tt1692486"
  },
  "573869": {
    "id": "573869",
    "en": "Big Eyes",
    "ru": "Большие глаза",
    "kp": 7.2,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/573869/",
    "imdbId": "tt1126590"
  },
  "88173": {
    "id": "88173",
    "en": "Alita: Battle Angel",
    "ru": "Алита: Боевой ангел",
    "kp": 7.2,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/88173/",
    "imdbId": "tt0437086"
  },
  "716587": {
    "id": "716587",
    "en": "Peaky Blinders",
    "ru": "Острые козырьки",
    "kp": 8.4,
    "im": 8.7,
    "url": "https://www.kinopoisk.ru/series/716587/",
    "imdbId": "tt2442560"
  },
  "577": {
    "id": "577",
    "en": "28 Days Later...",
    "ru": "28 дней спустя",
    "kp": 7.4,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/577/",
    "imdbId": "tt0289043"
  },
  "931677": {
    "id": "931677",
    "en": "Dunkirk",
    "ru": "Дюнкерк",
    "kp": 7.3,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/931677/",
    "imdbId": "tt5013056"
  },
  "276295": {
    "id": "276295",
    "en": "In Bruges",
    "ru": "Залечь на дно в Брюгге",
    "kp": 7.8,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/film/276295/",
    "imdbId": "tt0780536"
  },
  "1354524": {
    "id": "1354524",
    "en": "The Banshees of Inisherin",
    "ru": "Банши Инишерина",
    "kp": 7.5,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/1354524/",
    "imdbId": "tt11813216"
  },
  "496": {
    "id": "496",
    "en": "Minority Report",
    "ru": "Особое мнение",
    "kp": 7.7,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/496/",
    "imdbId": "tt0181689"
  },
  "322": {
    "id": "322",
    "en": "Harry Potter and the Prisoner of Azkaban",
    "ru": "Гарри Поттер и узник Азкабана",
    "kp": 8.2,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/film/322/",
    "imdbId": "tt0304141"
  },
  "918087": {
    "id": "918087",
    "en": "Swiss Army Man",
    "ru": "Человек-швейцарский нож",
    "kp": 6.8,
    "im": 6.9,
    "url": "https://www.kinopoisk.ru/film/918087/",
    "imdbId": "tt4034354"
  },
  "893843": {
    "id": "893843",
    "en": "Jungle",
    "ru": "Джунгли",
    "kp": 7.1,
    "im": 6.7,
    "url": "https://www.kinopoisk.ru/film/893843/",
    "imdbId": "tt3758172"
  },
  "498707": {
    "id": "498707",
    "en": "The Woman in Black",
    "ru": "Женщина в черном",
    "kp": 6.5,
    "im": 6.4,
    "url": "https://www.kinopoisk.ru/film/498707/",
    "imdbId": "tt1596365"
  },
  "413362": {
    "id": "413362",
    "en": "Slumdog Millionaire",
    "ru": "Миллионер из трущоб",
    "kp": 7.8,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/413362/",
    "imdbId": "tt1010048"
  },
  "864138": {
    "id": "864138",
    "en": "Lion",
    "ru": "Лев",
    "kp": 8.2,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/864138/",
    "imdbId": "tt3741834"
  },
  "958519": {
    "id": "958519",
    "en": "Hotel Mumbai",
    "ru": "Отель Мумбаи: Противостояние",
    "kp": 8.0,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/958519/",
    "imdbId": "tt5461944"
  },
  "841613": {
    "id": "841613",
    "en": "The Man Who Knew Infinity",
    "ru": "Человек, который познал бесконечность",
    "kp": 7.7,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/841613/",
    "imdbId": "tt0787524"
  },
  "324657": {
    "id": "324657",
    "en": "Skins UK",
    "ru": "Молокососы",
    "kp": 8.0,
    "im": 8.2,
    "url": "https://www.kinopoisk.ru/series/324657/",
    "imdbId": "tt0840196"
  },
  "695609": {
    "id": "695609",
    "en": "Jumanji: Welcome to the Jungle",
    "ru": "Джуманджи: Зов джунглей",
    "kp": 6.9,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/695609/",
    "imdbId": "tt2283362"
  },
  "496943": {
    "id": "496943",
    "en": "Fast Five",
    "ru": "Форсаж 5",
    "kp": 7.6,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/496943/",
    "imdbId": "tt1596343"
  },
  "5412": {
    "id": "5412",
    "en": "The Rundown",
    "ru": "Сокровище Амазонки",
    "kp": 7.1,
    "im": 6.7,
    "url": "https://www.kinopoisk.ru/film/5412/",
    "imdbId": "tt0327850"
  },
  "84034": {
    "id": "84034",
    "en": "Gridiron Gang",
    "ru": "Второй шанс",
    "kp": 7.7,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/84034/",
    "imdbId": "tt0421206"
  },
  "594736": {
    "id": "594736",
    "en": "Furious 6",
    "ru": "Форсаж 6",
    "kp": 7.0,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/594736/",
    "imdbId": "tt1905041"
  },
  "4541": {
    "id": "4541",
    "en": "The Truman Show",
    "ru": "Шоу Трумана",
    "kp": 8.3,
    "im": 8.2,
    "url": "https://www.kinopoisk.ru/film/4541/",
    "imdbId": "tt0120382"
  },
  "2333": {
    "id": "2333",
    "en": "The Rock",
    "ru": "Скала",
    "kp": 7.9,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/2333/",
    "imdbId": "tt0117500"
  },
  "2217": {
    "id": "2217",
    "en": "Apollo 13",
    "ru": "Аполлон 13",
    "kp": 7.7,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/2217/",
    "imdbId": "tt0112384"
  },
  "2342": {
    "id": "2342",
    "en": "The Abyss",
    "ru": "Бездна",
    "kp": 7.8,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/2342/",
    "imdbId": "tt0096754"
  },
  "2318": {
    "id": "2318",
    "en": "Beverly Hills Cop",
    "ru": "Полицейский из Беверли-Хиллз",
    "kp": 7.6,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/2318/",
    "imdbId": "tt0086960"
  },
  "5285": {
    "id": "5285",
    "en": "Trading Places",
    "ru": "Поменяться местами",
    "kp": 7.7,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/5285/",
    "imdbId": "tt0086465"
  },
  "5281": {
    "id": "5281",
    "en": "Coming to America",
    "ru": "Поездка в Америку",
    "kp": 7.7,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/5281/",
    "imdbId": "tt0094898"
  },
  "171888": {
    "id": "171888",
    "en": "Dreamgirls",
    "ru": "Девушки мечты",
    "kp": 6.8,
    "im": 6.6,
    "url": "https://www.kinopoisk.ru/film/171888/",
    "imdbId": "tt0443489"
  },
  "2316": {
    "id": "2316",
    "en": "Beverly Hills Cop II",
    "ru": "Полицейский из Беверли-Хиллз 2",
    "kp": 7.2,
    "im": 6.6,
    "url": "https://www.kinopoisk.ru/film/2316/",
    "imdbId": "tt0092644"
  },
  "3498": {
    "id": "3498",
    "en": "The Lord of the Rings: The Return of the King",
    "ru": "Властелин колец: Возвращение короля",
    "kp": 8.7,
    "im": 9,
    "url": "https://www.kinopoisk.ru/film/3498/",
    "imdbId": "tt0167260"
  },
  "78261": {
    "id": "78261",
    "en": "Everything Is Illuminated",
    "ru": "Свет вокруг",
    "kp": 7.7,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/78261/",
    "imdbId": "tt0404030"
  },
  "5492": {
    "id": "5492",
    "en": "Eternal Sunshine of the Spotless Mind",
    "ru": "Вечное сияние чистого разума",
    "kp": 8.0,
    "im": 8.3,
    "url": "https://www.kinopoisk.ru/film/5492/",
    "imdbId": "tt0338013"
  },
  "515": {
    "id": "515",
    "en": "Trainspotting",
    "ru": "На игле",
    "kp": 8.0,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/515/",
    "imdbId": "tt0117951"
  },
  "558": {
    "id": "558",
    "en": "Moulin Rouge!",
    "ru": "Мулен Руж",
    "kp": 7.9,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/558/",
    "imdbId": "tt0203009"
  },
  "9617": {
    "id": "9617",
    "en": "Big Fish",
    "ru": "Крупная рыба",
    "kp": 8.0,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/9617/",
    "imdbId": "tt0319061"
  },
  "5619": {
    "id": "5619",
    "en": "Star Wars: Episode III - Revenge of the Sith",
    "ru": "Звёздные войны: Эпизод 3 – Месть ситхов",
    "kp": 8.1,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/5619/",
    "imdbId": "tt0121766"
  },
  "844": {
    "id": "844",
    "en": "Star Wars: Episode II - Attack of the Clones",
    "ru": "Звёздные войны: Эпизод 2 – Атака клонов",
    "kp": 8.0,
    "im": 6.6,
    "url": "https://www.kinopoisk.ru/film/844/",
    "imdbId": "tt0121765"
  },
  "81924": {
    "id": "81924",
    "en": "300",
    "ru": "300 спартанцев",
    "kp": 7.6,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/81924/",
    "imdbId": "tt0416449"
  },
  "406408": {
    "id": "406408",
    "en": "Law Abiding Citizen",
    "ru": "Законопослушный гражданин",
    "kp": 8.0,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/406408/",
    "imdbId": "tt1197624"
  },
  "4851": {
    "id": "4851",
    "en": "The Phantom of the Opera",
    "ru": "Призрак оперы",
    "kp": 7.8,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/4851/",
    "imdbId": "tt0293508"
  },
  "378140": {
    "id": "378140",
    "en": "RocknRolla",
    "ru": "Рок-н-рольщик",
    "kp": 7.8,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/378140/",
    "imdbId": "tt1032755"
  },
  "916105": {
    "id": "916105",
    "en": "Den of Thieves",
    "ru": "Охота на воров",
    "kp": 7.3,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/916105/",
    "imdbId": "tt1259528"
  },
  "77647": {
    "id": "77647",
    "en": "Brokeback Mountain",
    "ru": "Горбатая гора",
    "kp": 7.6,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/77647/",
    "imdbId": "tt0388795"
  },
  "729": {
    "id": "729",
    "en": "A Knight's Tale",
    "ru": "История рыцаря",
    "kp": 7.8,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/729/",
    "imdbId": "tt0183790"
  },
  "11130": {
    "id": "11130",
    "en": "10 Things I Hate About You",
    "ru": "10 причин моей ненависти",
    "kp": 7.8,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/11130/",
    "imdbId": "tt0147800"
  },
  "781": {
    "id": "781",
    "en": "The Patriot",
    "ru": "Патриот",
    "kp": 8.0,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/781/",
    "imdbId": "tt0187393"
  },
  "252667": {
    "id": "252667",
    "en": "Man of Steel",
    "ru": "Человек из стали",
    "kp": 6.9,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/252667/",
    "imdbId": "tt0770828"
  },
  "518042": {
    "id": "518042",
    "en": "The Man from U.N.C.L.E.",
    "ru": "Агенты А.Н.К.Л.",
    "kp": 7.6,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/518042/",
    "imdbId": "tt1638355"
  },
  "1044004": {
    "id": "1044004",
    "en": "The Witcher",
    "ru": "Ведьмак",
    "kp": 7.1,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/series/1044004/",
    "imdbId": "tt5180504"
  },
  "926540": {
    "id": "926540",
    "en": "Mission: Impossible - Fallout",
    "ru": "Миссия невыполнима: Последствия",
    "kp": 7.3,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/926540/",
    "imdbId": "tt4912910"
  },
  "643": {
    "id": "643",
    "en": "The Count of Monte Cristo",
    "ru": "Граф Монте-Кристо",
    "kp": 6.7,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/643/",
    "imdbId": "tt0245844"
  },
  "6146": {
    "id": "6146",
    "en": "Notting Hill",
    "ru": "Ноттинг Хилл",
    "kp": 7.3,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/6146/",
    "imdbId": "tt0125439"
  },
  "906042": {
    "id": "906042",
    "en": "Paddington 2",
    "ru": "Приключения Паддингтона 2",
    "kp": 8.2,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/906042/",
    "imdbId": "tt4468740"
  },
  "582": {
    "id": "582",
    "en": "About a Boy",
    "ru": "Мой мальчик",
    "kp": 7.3,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/582/",
    "imdbId": "tt0276751"
  },
  "197488": {
    "id": "197488",
    "en": "Juno",
    "ru": "Джуно",
    "kp": 7.2,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/197488/",
    "imdbId": "tt0467406"
  },
  "838": {
    "id": "838",
    "en": "Spider-Man",
    "ru": "Человек-паук",
    "kp": 7.8,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/838/",
    "imdbId": "tt0145487"
  },
  "1245524": {
    "id": "1245524",
    "en": "Palm Springs",
    "ru": "Зависнуть в Палм-Спрингс",
    "kp": 7.3,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/1245524/",
    "imdbId": "tt9484998"
  },
  "2898": {
    "id": "2898",
    "en": "Spider-Man 2",
    "ru": "Человек-паук 2",
    "kp": 7.4,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/2898/",
    "imdbId": "tt0316654"
  },
  "336": {
    "id": "336",
    "en": "One Flew Over the Cuckoo's Nest",
    "ru": "Пролетая над гнездом кукушки",
    "kp": 8.5,
    "im": 8.7,
    "url": "https://www.kinopoisk.ru/film/336/",
    "imdbId": "tt0073486"
  },
  "409": {
    "id": "409",
    "en": "The Shining",
    "ru": "Сияние",
    "kp": 7.8,
    "im": 8.4,
    "url": "https://www.kinopoisk.ru/film/409/",
    "imdbId": "tt0081505"
  },
  "4199": {
    "id": "4199",
    "en": "As Good as It Gets",
    "ru": "Лучше не бывает",
    "kp": 7.9,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/4199/",
    "imdbId": "tt0119822"
  },
  "365": {
    "id": "365",
    "en": "Chinatown",
    "ru": "Китайский квартал",
    "kp": 7.7,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/365/",
    "imdbId": "tt0071315"
  },
  "410": {
    "id": "410",
    "en": "Donnie Darko",
    "ru": "Донни Дарко",
    "kp": 7.6,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/410/",
    "imdbId": "tt0246578"
  },
  "409295": {
    "id": "409295",
    "en": "Source Code",
    "ru": "Исходный код",
    "kp": 7.8,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/409295/",
    "imdbId": "tt0945513"
  },
  "1008445": {
    "id": "1008445",
    "en": "Spider-Man: Far from Home",
    "ru": "Человек-паук: Вдали от дома",
    "kp": 7.4,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/1008445/",
    "imdbId": "tt6320628"
  },
  "886": {
    "id": "886",
    "en": "X-Men",
    "ru": "Люди Икс",
    "kp": 7.7,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/886/",
    "imdbId": "tt0120903"
  },
  "1016160": {
    "id": "1016160",
    "en": "Sonic the Hedgehog",
    "ru": "Соник в кино",
    "kp": 6.7,
    "im": 6.5,
    "url": "https://www.kinopoisk.ru/film/1016160/",
    "imdbId": "tt3794354"
  },
  "3563": {
    "id": "3563",
    "en": "Interstate 60",
    "ru": "Трасса 60",
    "kp": 8.1,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/3563/",
    "imdbId": "tt0165832"
  },
  "930534": {
    "id": "930534",
    "en": "Split",
    "ru": "Сплит",
    "kp": 7.0,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/930534/",
    "imdbId": "tt4972582"
  },
  "255611": {
    "id": "255611",
    "en": "Atonement",
    "ru": "Искупление",
    "kp": 8.1,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/255611/",
    "imdbId": "tt0783233"
  },
  "462358": {
    "id": "462358",
    "en": "X-Men: First Class",
    "ru": "Люди Икс: Первый класс",
    "kp": 7.7,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/462358/",
    "imdbId": "tt1270798"
  },
  "156002": {
    "id": "156002",
    "en": "The Last King of Scotland",
    "ru": "Последний король Шотландии",
    "kp": 7.7,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/156002/",
    "imdbId": "tt0455590"
  },
  "259876": {
    "id": "259876",
    "en": "Wanted",
    "ru": "Особо опасен",
    "kp": 6.8,
    "im": 6.7,
    "url": "https://www.kinopoisk.ru/film/259876/",
    "imdbId": "tt0493464"
  },
  "5319": {
    "id": "5319",
    "en": "Ray",
    "ru": "Рэй",
    "kp": 8.1,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/5319/",
    "imdbId": "tt0350258"
  },
  "61325": {
    "id": "61325",
    "en": "Collateral",
    "ru": "Соучастник",
    "kp": 7.5,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/61325/",
    "imdbId": "tt0369339"
  },
  "902939": {
    "id": "902939",
    "en": "Baby Driver",
    "ru": "Малыш на драйве",
    "kp": 7.2,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/902939/",
    "imdbId": "tt3890160"
  },
  "470178": {
    "id": "470178",
    "en": "Aquaman",
    "ru": "Аквамен",
    "kp": 6.8,
    "im": 6.8,
    "url": "https://www.kinopoisk.ru/film/470178/",
    "imdbId": "tt1477834"
  },
  "409424": {
    "id": "409424",
    "en": "Dune",
    "ru": "Дюна",
    "kp": 7.7,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/409424/",
    "imdbId": "tt1160419"
  },
  "1171911": {
    "id": "1171911",
    "en": "See",
    "ru": "Видеть",
    "kp": 7.3,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/series/1171911/",
    "imdbId": "tt7949218"
  },
  "252106": {
    "id": "252106",
    "en": "Stargate: Atlantis",
    "ru": "Звездные врата: Атлантида",
    "kp": 8.2,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/series/252106/",
    "imdbId": "tt0374455"
  },
  "1387021": {
    "id": "1387021",
    "en": "Zack Snyder's Justice League",
    "ru": "Лига справедливости Зака Снайдера",
    "kp": 7.8,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/film/1387021/",
    "imdbId": "tt12361974"
  },
  "526": {
    "id": "526",
    "en": "Snatch",
    "ru": "Большой куш",
    "kp": 8.6,
    "im": 8.2,
    "url": "https://www.kinopoisk.ru/film/526/",
    "imdbId": "tt0208092"
  },
  "6206": {
    "id": "6206",
    "en": "The Transporter",
    "ru": "Перевозчик",
    "kp": 7.4,
    "im": 6.8,
    "url": "https://www.kinopoisk.ru/film/6206/",
    "imdbId": "tt0293662"
  },
  "522": {
    "id": "522",
    "en": "Lock, Stock and Two Smoking Barrels",
    "ru": "Карты, деньги, два ствола",
    "kp": 8.6,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/522/",
    "imdbId": "tt0120735"
  },
  "1318972": {
    "id": "1318972",
    "en": "Wrath of Man",
    "ru": "Гнев человеческий",
    "kp": 7.7,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/1318972/",
    "imdbId": "tt11083552"
  },
  "77649": {
    "id": "77649",
    "en": "The Bank Job",
    "ru": "Ограбление на Бейкер-Стрит",
    "kp": 7.4,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/77649/",
    "imdbId": "tt0200465"
  },
  "195434": {
    "id": "195434",
    "en": "No Country for Old Men",
    "ru": "Старикам тут не место",
    "kp": 7.8,
    "im": 8.2,
    "url": "https://www.kinopoisk.ru/film/195434/",
    "imdbId": "tt0477348"
  },
  "41830": {
    "id": "41830",
    "en": "The Sea Inside",
    "ru": "Море внутри",
    "kp": 7.8,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/41830/",
    "imdbId": "tt0369702"
  },
  "4540126": {
    "id": "4540126",
    "en": "Dune: Part Two",
    "ru": "Дюна: Часть вторая",
    "kp": 8.2,
    "im": 8.5,
    "url": "https://www.kinopoisk.ru/film/4540126/",
    "imdbId": "tt15239678"
  },
  "14297": {
    "id": "14297",
    "en": "The Visitors",
    "ru": "Пришельцы",
    "kp": 7.6,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/14297/",
    "imdbId": "tt0108500"
  },
  "9579": {
    "id": "9579",
    "en": "The Big Blue",
    "ru": "Голубая бездна",
    "kp": 7.8,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/9579/",
    "imdbId": "tt0095250"
  },
  "5221": {
    "id": "5221",
    "en": "Ronin",
    "ru": "Ронин",
    "kp": 7.2,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/5221/",
    "imdbId": "tt0122690"
  },
  "14288": {
    "id": "14288",
    "en": "Wasabi",
    "ru": "Васаби",
    "kp": 7.8,
    "im": 6.6,
    "url": "https://www.kinopoisk.ru/film/14288/",
    "imdbId": "tt0281364"
  },
  "281040": {
    "id": "281040",
    "en": "The Hurt Locker",
    "ru": "Повелитель бури",
    "kp": 7.3,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/281040/",
    "imdbId": "tt0887912"
  },
  "718811": {
    "id": "718811",
    "en": "Arrival",
    "ru": "Прибытие",
    "kp": 7.6,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/film/718811/",
    "imdbId": "tt2543164"
  },
  "472362": {
    "id": "472362",
    "en": "Mission: Impossible - Ghost Protocol",
    "ru": "Миссия невыполнима: Протокол Фантом",
    "kp": 7.3,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/472362/",
    "imdbId": "tt1229238"
  },
  "6039": {
    "id": "6039",
    "en": "The Mask",
    "ru": "Маска",
    "kp": 8.0,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/6039/",
    "imdbId": "tt0110475"
  },
  "39577": {
    "id": "39577",
    "en": "Bruce Almighty",
    "ru": "Брюс Всемогущий",
    "kp": 7.7,
    "im": 6.8,
    "url": "https://www.kinopoisk.ru/film/39577/",
    "imdbId": "tt0315327"
  },
  "1721": {
    "id": "1721",
    "en": "Liar Liar",
    "ru": "Лжец, лжец",
    "kp": 7.8,
    "im": 6.9,
    "url": "https://www.kinopoisk.ru/film/1721/",
    "imdbId": "tt0119528"
  },
  "4606": {
    "id": "4606",
    "en": "Face/Off",
    "ru": "Без лица",
    "kp": 7.8,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/4606/",
    "imdbId": "tt0119094"
  },
  "2349": {
    "id": "2349",
    "en": "Grease",
    "ru": "Бриолин",
    "kp": 7.6,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/2349/",
    "imdbId": "tt0077631"
  },
  "8132": {
    "id": "8132",
    "en": "Saturday Night Fever",
    "ru": "Лихорадка субботнего вечера",
    "kp": 7.2,
    "im": 6.8,
    "url": "https://www.kinopoisk.ru/film/8132/",
    "imdbId": "tt0076666"
  },
  "7287": {
    "id": "7287",
    "en": "Get Shorty",
    "ru": "Достать коротышку",
    "kp": 7.0,
    "im": 6.9,
    "url": "https://www.kinopoisk.ru/film/7287/",
    "imdbId": "tt0113161"
  },
  "1338480": {
    "id": "1338480",
    "en": "Don't Look Up",
    "ru": "Не смотрите наверх",
    "kp": 7.5,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/1338480/",
    "imdbId": "tt11286314"
  },
  "261363": {
    "id": "261363",
    "en": "Superbad",
    "ru": "SuperПерцы",
    "kp": 6.9,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/261363/",
    "imdbId": "tt0829482"
  },
  "672899": {
    "id": "672899",
    "en": "22 Jump Street",
    "ru": "Мачо и ботан 2",
    "kp": 6.7,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/672899/",
    "imdbId": "tt2294449"
  },
  "409372": {
    "id": "409372",
    "en": "(500) Days of Summer",
    "ru": "500 дней лета",
    "kp": 7.6,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/409372/",
    "imdbId": "tt1022603"
  },
  "463354": {
    "id": "463354",
    "en": "Looper",
    "ru": "Петля времени",
    "kp": 7.0,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/463354/",
    "imdbId": "tt1276104"
  },
  "462515": {
    "id": "462515",
    "en": "50/50",
    "ru": "Жизнь прекрасна",
    "kp": 7.5,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/462515/",
    "imdbId": "tt1306980"
  },
  "829368": {
    "id": "829368",
    "en": "The Walk",
    "ru": "Прогулка",
    "kp": 7.3,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/829368/",
    "imdbId": "tt3488710"
  },
  "817324": {
    "id": "817324",
    "en": "Sicario",
    "ru": "Убийца",
    "kp": 7.2,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/817324/",
    "imdbId": "tt3397884"
  },
  "843649": {
    "id": "843649",
    "en": "Avengers: Infinity War",
    "ru": "Мстители: Война бесконечности",
    "kp": 8.1,
    "im": 8.4,
    "url": "https://www.kinopoisk.ru/film/843649/",
    "imdbId": "tt4154756"
  },
  "462553": {
    "id": "462553",
    "en": "True Grit",
    "ru": "Железная хватка",
    "kp": 7.6,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/462553/",
    "imdbId": "tt1403865"
  },
  "468581": {
    "id": "468581",
    "en": "The Hunger Games",
    "ru": "Голодные игры",
    "kp": 7.3,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/468581/",
    "imdbId": "tt1392170"
  },
  "78753": {
    "id": "78753",
    "en": "Bridge to Terabithia",
    "ru": "Мост в Терабитию",
    "kp": 7.8,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/78753/",
    "imdbId": "tt0398808"
  },
  "602373": {
    "id": "602373",
    "en": "The Hunger Games: Catching Fire",
    "ru": "Голодные игры: И вспыхнет пламя",
    "kp": 7.5,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/602373/",
    "imdbId": "tt1951264"
  },
  "81951": {
    "id": "81951",
    "en": "Little Manhattan",
    "ru": "Маленький Манхэттен",
    "kp": 7.6,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/81951/",
    "imdbId": "tt0412922"
  },
  "4626783": {
    "id": "4626783",
    "en": "The Beekeeper",
    "ru": "Пчеловод",
    "kp": 7.2,
    "im": 6.3,
    "url": "https://www.kinopoisk.ru/film/4626783/",
    "imdbId": "tt15314262"
  },
  "5558": {
    "id": "5558",
    "en": "The Talented Mr. Ripley",
    "ru": "Талантливый мистер Рипли",
    "kp": 7.7,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/5558/",
    "imdbId": "tt0134119"
  },
  "659": {
    "id": "659",
    "en": "Enemy at the Gates",
    "ru": "Враг у ворот",
    "kp": 7.0,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/659/",
    "imdbId": "tt0215750"
  },
  "6764": {
    "id": "6764",
    "en": "The Last Samurai",
    "ru": "Последний самурай",
    "kp": 8.1,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/6764/",
    "imdbId": "tt0325710"
  },
  "252260": {
    "id": "252260",
    "en": "Letters from Iwo Jima",
    "ru": "Письма с Иводзимы",
    "kp": 7.6,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/252260/",
    "imdbId": "tt0498380"
  },
  "1231013": {
    "id": "1231013",
    "en": "Fatherhood",
    "ru": "Отцовство",
    "kp": 6.8,
    "im": 6.6,
    "url": "https://www.kinopoisk.ru/film/1231013/",
    "imdbId": "tt4733624"
  },
  "472105": {
    "id": "472105",
    "en": "Central Intelligence",
    "ru": "Полтора шпиона",
    "kp": 6.4,
    "im": 6.3,
    "url": "https://www.kinopoisk.ru/film/472105/",
    "imdbId": "tt1489889"
  },
  "1112539": {
    "id": "1112539",
    "en": "Jumanji: The Next Level",
    "ru": "Джуманджи: Новый уровень",
    "kp": 6.7,
    "im": 6.6,
    "url": "https://www.kinopoisk.ru/film/1112539/",
    "imdbId": "tt7975244"
  },
  "464281": {
    "id": "464281",
    "en": "The Wedding Ringer",
    "ru": "Шафер напрокат",
    "kp": 6.8,
    "im": 6.6,
    "url": "https://www.kinopoisk.ru/film/464281/",
    "imdbId": "tt0884732"
  },
  "647671": {
    "id": "647671",
    "en": "The Hunt",
    "ru": "Охота",
    "kp": 7.9,
    "im": 8.3,
    "url": "https://www.kinopoisk.ru/film/647671/",
    "imdbId": "tt2106476"
  },
  "1263705": {
    "id": "1263705",
    "en": "Another Round",
    "ru": "Еще по одной",
    "kp": 7.6,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/1263705/",
    "imdbId": "tt10288566"
  },
  "840152": {
    "id": "840152",
    "en": "Rogue One",
    "ru": "Изгой-один: Звёздные войны. Истории",
    "kp": 7.3,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/840152/",
    "imdbId": "tt3748528"
  },
  "278522": {
    "id": "278522",
    "en": "The Hobbit: An Unexpected Journey",
    "ru": "Хоббит: Нежданное путешествие",
    "kp": 8.1,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/278522/",
    "imdbId": "tt0903624"
  },
  "767379": {
    "id": "767379",
    "en": "Fargo",
    "ru": "Фарго",
    "kp": 8.3,
    "im": 8.8,
    "url": "https://www.kinopoisk.ru/series/767379/",
    "imdbId": "tt2802850"
  },
  "79834": {
    "id": "79834",
    "en": "The Hitchhiker's Guide to the Galaxy",
    "ru": "Автостопом по галактике",
    "kp": 7.1,
    "im": 6.7,
    "url": "https://www.kinopoisk.ru/film/79834/",
    "imdbId": "tt0371724"
  },
  "623250": {
    "id": "623250",
    "en": "Black Panther",
    "ru": "Чёрная Пантера",
    "kp": 6.6,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/623250/",
    "imdbId": "tt1825683"
  },
  "834394": {
    "id": "834394",
    "en": "Spotlight",
    "ru": "В центре внимания",
    "kp": 7.7,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/834394/",
    "imdbId": "tt1895587"
  },
  "1228069": {
    "id": "1228069",
    "en": "Dark Waters",
    "ru": "Темные воды",
    "kp": 7.9,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/1228069/",
    "imdbId": "tt9071322"
  },
  "398": {
    "id": "398",
    "en": "On the Waterfront",
    "ru": "В порту",
    "kp": 7.7,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/398/",
    "imdbId": "tt0047296"
  },
  "486": {
    "id": "486",
    "en": "A Streetcar Named Desire",
    "ru": "Трамвай «Желание»",
    "kp": 7.9,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/film/486/",
    "imdbId": "tt0044081"
  },
  "7164": {
    "id": "7164",
    "en": "The Wild One",
    "ru": "Дикарь",
    "kp": 7.0,
    "im": 6.7,
    "url": "https://www.kinopoisk.ru/film/7164/",
    "imdbId": "tt0047677"
  },
  "220054": {
    "id": "220054",
    "en": "The Godfather Trilogy: 1901-1980",
    "ru": "Крестный отец: Трилогия 1901-1980",
    "kp": 8.9,
    "im": 9.3,
    "url": "https://www.kinopoisk.ru/film/220054/",
    "imdbId": "tt0150742"
  },
  "258687": {
    "id": "258687",
    "en": "Interstellar",
    "ru": "Интерстеллар",
    "kp": 8.7,
    "im": 8.7,
    "url": "https://www.kinopoisk.ru/film/258687/",
    "imdbId": "tt0816692"
  },
  "681831": {
    "id": "681831",
    "en": "True Detective",
    "ru": "Настоящий детектив",
    "kp": 8.5,
    "im": 8.9,
    "url": "https://www.kinopoisk.ru/series/681831/",
    "imdbId": "tt2356777"
  },
  "260162": {
    "id": "260162",
    "en": "Dallas Buyers Club",
    "ru": "Далласский клуб покупателей",
    "kp": 7.9,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/film/260162/",
    "imdbId": "tt0790636"
  },
  "461939": {
    "id": "461939",
    "en": "The Lincoln Lawyer",
    "ru": "Линкольн для адвоката",
    "kp": 7.9,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/461939/",
    "imdbId": "tt1189340"
  },
  "782932": {
    "id": "782932",
    "en": "Creed",
    "ru": "Крид: Наследие Рокки",
    "kp": 7.1,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/782932/",
    "imdbId": "tt3076658"
  },
  "675570": {
    "id": "675570",
    "en": "Fruitvale Station",
    "ru": "Станция «Фрутвейл»",
    "kp": 7.0,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/675570/",
    "imdbId": "tt2334649"
  },
  "1108556": {
    "id": "1108556",
    "en": "Just Mercy",
    "ru": "Просто помиловать",
    "kp": 7.5,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/1108556/",
    "imdbId": "tt4916630"
  },
  "1043955": {
    "id": "1043955",
    "en": "Creed II",
    "ru": "Крид 2",
    "kp": 6.7,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/1043955/",
    "imdbId": "tt6343314"
  },
  "6180": {
    "id": "6180",
    "en": "The Cider House Rules",
    "ru": "Правила виноделов",
    "kp": 7.7,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/6180/",
    "imdbId": "tt0124315"
  },
  "9208": {
    "id": "9208",
    "en": "Dirty Rotten Scoundrels",
    "ru": "Отпетые мошенники",
    "kp": 8.0,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/9208/",
    "imdbId": "tt0095031"
  },
  "21074": {
    "id": "21074",
    "en": "The Italian Job",
    "ru": "Итальянская работа",
    "kp": 7.2,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/21074/",
    "imdbId": "tt0064505"
  },
  "2742": {
    "id": "2742",
    "en": "Wall Street",
    "ru": "Уолл-стрит",
    "kp": 7.6,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/2742/",
    "imdbId": "tt0094291"
  },
  "12198": {
    "id": "12198",
    "en": "The Game",
    "ru": "Игра",
    "kp": 8.3,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/12198/",
    "imdbId": "tt0119174"
  },
  "4853": {
    "id": "4853",
    "en": "Falling Down",
    "ru": "С меня хватит!",
    "kp": 7.6,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/4853/",
    "imdbId": "tt0106856"
  },
  "12285": {
    "id": "12285",
    "en": "Romancing the Stone",
    "ru": "Роман с камнем",
    "kp": 7.7,
    "im": 6.9,
    "url": "https://www.kinopoisk.ru/film/12285/",
    "imdbId": "tt0088011"
  },
  "1586": {
    "id": "1586",
    "en": "The American President",
    "ru": "Американский президент",
    "kp": 6.8,
    "im": 6.8,
    "url": "https://www.kinopoisk.ru/film/1586/",
    "imdbId": "tt0112346"
  },
  "634679": {
    "id": "634679",
    "en": "Steve Jobs",
    "ru": "Стив Джобс",
    "kp": 6.7,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/634679/",
    "imdbId": "tt2080374"
  },
  "606646": {
    "id": "606646",
    "en": "12 Years a Slave",
    "ru": "12 лет рабства",
    "kp": 7.9,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/606646/",
    "imdbId": "tt2024544"
  },
  "722995": {
    "id": "722995",
    "en": "The Light Between Oceans",
    "ru": "Свет в океане",
    "kp": 7.4,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/722995/",
    "imdbId": "tt2547584"
  },
  "4205": {
    "id": "4205",
    "en": "Batman",
    "ru": "Бэтмен",
    "kp": 7.5,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/4205/",
    "imdbId": "tt0096895"
  },
  "2389": {
    "id": "2389",
    "en": "Beetlejuice",
    "ru": "Битлджюс",
    "kp": 7.4,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/2389/",
    "imdbId": "tt0094721"
  },
  "893245": {
    "id": "893245",
    "en": "The Founder",
    "ru": "Основатель",
    "kp": 7.6,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/893245/",
    "imdbId": "tt4276820"
  },
  "965754": {
    "id": "965754",
    "en": "Only the Brave",
    "ru": "Дело храбрых",
    "kp": 8.3,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/965754/",
    "imdbId": "tt3829920"
  },
  "502723": {
    "id": "502723",
    "en": "Bleed for This",
    "ru": "Пазманский дьявол",
    "kp": 7.2,
    "im": 6.8,
    "url": "https://www.kinopoisk.ru/film/502723/",
    "imdbId": "tt1620935"
  },
  "602749": {
    "id": "602749",
    "en": "War Dogs",
    "ru": "Парни со стволами",
    "kp": 6.9,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/602749/",
    "imdbId": "tt2005151"
  },
  "582101": {
    "id": "582101",
    "en": "Divergent",
    "ru": "Дивергент",
    "kp": 6.8,
    "im": 6.6,
    "url": "https://www.kinopoisk.ru/film/582101/",
    "imdbId": "tt1840309"
  },
  "61333": {
    "id": "61333",
    "en": "National Treasure",
    "ru": "Сокровище нации",
    "kp": 7.7,
    "im": 6.9,
    "url": "https://www.kinopoisk.ru/film/61333/",
    "imdbId": "tt0368891"
  },
  "77439": {
    "id": "77439",
    "en": "Lord of War",
    "ru": "Оружейный барон",
    "kp": 7.7,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/77439/",
    "imdbId": "tt0399295"
  },
  "584": {
    "id": "584",
    "en": "Adaptation.",
    "ru": "Адаптация",
    "kp": 7.0,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/584/",
    "imdbId": "tt0268126"
  },
  "535341": {
    "id": "535341",
    "en": "The Intouchables",
    "ru": "1+1",
    "kp": 8.9,
    "im": 8.5,
    "url": "https://www.kinopoisk.ru/film/535341/",
    "imdbId": "tt1675434"
  },
  "719762": {
    "id": "719762",
    "en": "Lupin",
    "ru": "Люпен",
    "kp": 7.5,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/series/719762/",
    "imdbId": "tt2531336"
  },
  "934130": {
    "id": "934130",
    "en": "Two Is a Family",
    "ru": "2+1",
    "kp": 7.4,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/934130/",
    "imdbId": "tt5078204"
  },
  "817580": {
    "id": "817580",
    "en": "Samba",
    "ru": "Самба",
    "kp": 6.7,
    "im": 6.7,
    "url": "https://www.kinopoisk.ru/film/817580/",
    "imdbId": "tt3399024"
  },
  "1060511": {
    "id": "1060511",
    "en": "The Call of the Wild",
    "ru": "Зов предков",
    "kp": 7.7,
    "im": 6.7,
    "url": "https://www.kinopoisk.ru/film/1060511/",
    "imdbId": "tt7504726"
  },
  "2602": {
    "id": "2602",
    "en": "Kingdom of Heaven",
    "ru": "Царство небесное",
    "kp": 7.7,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/2602/",
    "imdbId": "tt0320661"
  },
  "612": {
    "id": "612",
    "en": "Black Hawk Down",
    "ru": "Чёрный ястреб",
    "kp": 7.8,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/612/",
    "imdbId": "tt0265086"
  },
  "197532": {
    "id": "197532",
    "en": "Ex Machina",
    "ru": "Из машины",
    "kp": 7.1,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/197532/",
    "imdbId": "tt0470752"
  },
  "1320559": {
    "id": "1320559",
    "en": "Moon Knight",
    "ru": "Лунный рыцарь",
    "kp": 7.1,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/series/1320559/",
    "imdbId": "tt10234724"
  },
  "714888": {
    "id": "714888",
    "en": "Star Wars: Episode VII - The Force Awakens",
    "ru": "Звёздные войны: Пробуждение силы",
    "kp": 7.1,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/714888/",
    "imdbId": "tt2488496"
  },
  "279850": {
    "id": "279850",
    "en": "Marley & Me",
    "ru": "Марли и я",
    "kp": 7.8,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/279850/",
    "imdbId": "tt0822832"
  },
  "722951": {
    "id": "722951",
    "en": "Wonder",
    "ru": "Чудо",
    "kp": 8.2,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/film/722951/",
    "imdbId": "tt2543472"
  },
  "1203039": {
    "id": "1203039",
    "en": "Loki",
    "ru": "Локи",
    "kp": 7.8,
    "im": 8.2,
    "url": "https://www.kinopoisk.ru/series/1203039/",
    "imdbId": "tt9140554"
  },
  "195496": {
    "id": "195496",
    "en": "Ant-Man",
    "ru": "Человек-муравей",
    "kp": 7.1,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/195496/",
    "imdbId": "tt0478970"
  },
  "523248": {
    "id": "523248",
    "en": "The Perks of Being a Wallflower",
    "ru": "Хорошо быть тихоней",
    "kp": 7.5,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/film/523248/",
    "imdbId": "tt1659337"
  },
  "9411": {
    "id": "9411",
    "en": "Clueless",
    "ru": "Бестолковые",
    "kp": 7.1,
    "im": 6.9,
    "url": "https://www.kinopoisk.ru/film/9411/",
    "imdbId": "tt0112697"
  },
  "719608": {
    "id": "719608",
    "en": "The Fundamentals of Caring",
    "ru": "Основные принципы добра",
    "kp": 7.0,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/719608/",
    "imdbId": "tt2452386"
  },
  "666": {
    "id": "666",
    "en": "The Fast and the Furious",
    "ru": "Форсаж",
    "kp": 7.8,
    "im": 6.8,
    "url": "https://www.kinopoisk.ru/film/666/",
    "imdbId": "tt0232500"
  },
  "79204": {
    "id": "79204",
    "en": "Eight Below",
    "ru": "Белый плен",
    "kp": 8.1,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/79204/",
    "imdbId": "tt0397313"
  },
  "2987": {
    "id": "2987",
    "en": "Pleasantville",
    "ru": "Плезантвиль",
    "kp": 7.8,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/2987/",
    "imdbId": "tt0120789"
  },
  "754481": {
    "id": "754481",
    "en": "Fast & Furious 7",
    "ru": "Форсаж 7",
    "kp": 7.0,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/754481/",
    "imdbId": "tt2820852"
  },
  "7636": {
    "id": "7636",
    "en": "The English Patient",
    "ru": "Английский пациент",
    "kp": 7.9,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/7636/",
    "imdbId": "tt0116209"
  },
  "8408": {
    "id": "8408",
    "en": "Harry Potter and the Goblet of Fire",
    "ru": "Гарри Поттер и Кубок огня",
    "kp": 8.0,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/8408/",
    "imdbId": "tt0330373"
  },
  "568289": {
    "id": "568289",
    "en": "Bohemian Rhapsody",
    "ru": "Богемская рапсодия",
    "kp": 8.0,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/film/568289/",
    "imdbId": "tt1727824"
  },
  "859908": {
    "id": "859908",
    "en": "Mr. Robot",
    "ru": "Мистер Робот",
    "kp": 7.8,
    "im": 8.5,
    "url": "https://www.kinopoisk.ru/series/859908/",
    "imdbId": "tt4158110"
  },
  "707485": {
    "id": "707485",
    "en": "Short Term 12",
    "ru": "Короткий срок 12",
    "kp": 7.2,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/film/707485/",
    "imdbId": "tt2370248"
  },
  "8125": {
    "id": "8125",
    "en": "Pretty Woman",
    "ru": "Красотка",
    "kp": 8.0,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/8125/",
    "imdbId": "tt0100405"
  },
  "634": {
    "id": "634",
    "en": "Chicago",
    "ru": "Чикаго",
    "kp": 7.7,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/634/",
    "imdbId": "tt0299658"
  },
  "4699": {
    "id": "4699",
    "en": "An Officer and a Gentleman",
    "ru": "Офицер и джентльмен",
    "kp": 7.2,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/4699/",
    "imdbId": "tt0084434"
  },
  "869": {
    "id": "869",
    "en": "Unfaithful",
    "ru": "Неверная",
    "kp": 7.4,
    "im": 6.7,
    "url": "https://www.kinopoisk.ru/film/869/",
    "imdbId": "tt0250797"
  },
  "1114927": {
    "id": "1114927",
    "en": "The Lighthouse",
    "ru": "Маяк",
    "kp": 7.2,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/1114927/",
    "imdbId": "tt7984734"
  },
  "928796": {
    "id": "928796",
    "en": "Good Time",
    "ru": "Хорошее время",
    "kp": 6.9,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/928796/",
    "imdbId": "tt4846232"
  },
  "1236063": {
    "id": "1236063",
    "en": "Tenet",
    "ru": "Довод",
    "kp": 7.5,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/1236063/",
    "imdbId": "tt6723592"
  },
  "401177": {
    "id": "401177",
    "en": "Twilight",
    "ru": "Сумерки",
    "kp": 6.7,
    "im": 5.3,
    "url": "https://www.kinopoisk.ru/film/401177/",
    "imdbId": "tt1099212"
  },
  "383": {
    "id": "383",
    "en": "The Sting",
    "ru": "Афера",
    "kp": 8.1,
    "im": 8.2,
    "url": "https://www.kinopoisk.ru/film/383/",
    "imdbId": "tt0070735"
  },
  "421": {
    "id": "421",
    "en": "Butch Cassidy and the Sundance Kid",
    "ru": "Буч Кэссиди и Сандэнс Кид",
    "kp": 8.0,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/421/",
    "imdbId": "tt0064115"
  },
  "493": {
    "id": "493",
    "en": "All the President's Men",
    "ru": "Вся президентская рать",
    "kp": 7.5,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/film/493/",
    "imdbId": "tt0074119"
  },
  "4077": {
    "id": "4077",
    "en": "The Natural",
    "ru": "Самородок",
    "kp": 7.0,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/4077/",
    "imdbId": "tt0087781"
  },
  "12829": {
    "id": "12829",
    "en": "Three Days of the Condor",
    "ru": "Три дня Кондора",
    "kp": 7.6,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/12829/",
    "imdbId": "tt0073802"
  },
  "5939": {
    "id": "5939",
    "en": "Mrs. Doubtfire",
    "ru": "Миссис Даутфайр",
    "kp": 7.7,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/5939/",
    "imdbId": "tt0107614"
  },
  "8161": {
    "id": "8161",
    "en": "Jumanji",
    "ru": "Джуманджи",
    "kp": 7.9,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/8161/",
    "imdbId": "tt0113497"
  },
  "2950": {
    "id": "2950",
    "en": "Awakenings",
    "ru": "Пробуждение",
    "kp": 8.4,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/2950/",
    "imdbId": "tt0099077"
  },
  "462360": {
    "id": "462360",
    "en": "Deadpool",
    "ru": "Дэдпул",
    "kp": 7.6,
    "im": 8,
    "url": "https://www.kinopoisk.ru/film/462360/",
    "imdbId": "tt1431045"
  },
  "1199100": {
    "id": "1199100",
    "en": "Free Guy",
    "ru": "Главный герой",
    "kp": 7.4,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/1199100/",
    "imdbId": "tt6264654"
  },
  "321842": {
    "id": "321842",
    "en": "The Proposal",
    "ru": "Предложение",
    "kp": 7.7,
    "im": 6.8,
    "url": "https://www.kinopoisk.ru/film/321842/",
    "imdbId": "tt1041829"
  },
  "470656": {
    "id": "470656",
    "en": "Buried",
    "ru": "Погребенный заживо",
    "kp": 7.5,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/470656/",
    "imdbId": "tt1462758"
  },
  "714185": {
    "id": "714185",
    "en": "The Adam Project",
    "ru": "Проект «Адам»",
    "kp": 6.6,
    "im": 6.7,
    "url": "https://www.kinopoisk.ru/film/714185/",
    "imdbId": "tt2463208"
  },
  "251733": {
    "id": "251733",
    "en": "Avatar",
    "ru": "Аватар",
    "kp": 8.0,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/film/251733/",
    "imdbId": "tt0499549"
  },
  "505898": {
    "id": "505898",
    "en": "Avatar: The Way of Water",
    "ru": "Аватар: Путь воды",
    "kp": 7.7,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/505898/",
    "imdbId": "tt1630029"
  },
  "739642": {
    "id": "739642",
    "en": "Everest",
    "ru": "Эверест",
    "kp": 7.2,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/739642/",
    "imdbId": "tt2719848"
  },
  "493222": {
    "id": "493222",
    "en": "Man on a Ledge",
    "ru": "На грани",
    "kp": 7.1,
    "im": 6.6,
    "url": "https://www.kinopoisk.ru/film/493222/",
    "imdbId": "tt1568338"
  },
  "1008385": {
    "id": "1008385",
    "en": "I, Tonya",
    "ru": "Тоня против всех",
    "kp": 7.3,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/1008385/",
    "imdbId": "tt5580036"
  },
  "1209203": {
    "id": "1209203",
    "en": "The Falcon and the Winter Soldier",
    "ru": "Сокол и Зимний Солдат",
    "kp": 6.2,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/series/1209203/",
    "imdbId": "tt9208876"
  },
  "822708": {
    "id": "822708",
    "en": "Captain America: Civil War",
    "ru": "Первый мститель: Противостояние",
    "kp": 7.4,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/822708/",
    "imdbId": "tt3498820"
  },
  "64021": {
    "id": "64021",
    "en": "Shaun of the Dead",
    "ru": "Зомби по имени Шон",
    "kp": 7.3,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/film/64021/",
    "imdbId": "tt0365748"
  },
  "93377": {
    "id": "93377",
    "en": "Hot Fuzz",
    "ru": "Типа крутые легавые",
    "kp": 7.7,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/93377/",
    "imdbId": "tt0425112"
  },
  "255129": {
    "id": "255129",
    "en": "Star Trek",
    "ru": "Звездный путь",
    "kp": 7.8,
    "im": 7.9,
    "url": "https://www.kinopoisk.ru/film/255129/",
    "imdbId": "tt0796366"
  },
  "410299": {
    "id": "410299",
    "en": "The World's End",
    "ru": "Армагеддец",
    "kp": 6.7,
    "im": 6.9,
    "url": "https://www.kinopoisk.ru/film/410299/",
    "imdbId": "tt1213663"
  },
  "253245": {
    "id": "253245",
    "en": "The Office",
    "ru": "Офис",
    "kp": 8.7,
    "im": 9,
    "url": "https://www.kinopoisk.ru/series/253245/",
    "imdbId": "tt0386676"
  },
  "501333": {
    "id": "501333",
    "en": "The Big Short",
    "ru": "Игра на понижение",
    "kp": 7.4,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/501333/",
    "imdbId": "tt1596363"
  },
  "164089": {
    "id": "164089",
    "en": "Little Miss Sunshine",
    "ru": "Маленькая мисс Счастье",
    "kp": 7.5,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/164089/",
    "imdbId": "tt0449059"
  },
  "493992": {
    "id": "493992",
    "en": "Crazy, Stupid, Love.",
    "ru": "Эта дурацкая любовь",
    "kp": 7.6,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/493992/",
    "imdbId": "tt1570728"
  },
  "6462": {
    "id": "6462",
    "en": "Rocky",
    "ru": "Рокки",
    "kp": 8.0,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/6462/",
    "imdbId": "tt0075148"
  },
  "4087": {
    "id": "4087",
    "en": "First Blood",
    "ru": "Рэмбо: Первая кровь",
    "kp": 7.9,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/4087/",
    "imdbId": "tt0083944"
  },
  "4827": {
    "id": "4827",
    "en": "Demolition Man",
    "ru": "Разрушитель",
    "kp": 7.5,
    "im": 6.7,
    "url": "https://www.kinopoisk.ru/film/4827/",
    "imdbId": "tt0106697"
  },
  "7465": {
    "id": "7465",
    "en": "Cop Land",
    "ru": "Полицейские",
    "kp": 6.9,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/7465/",
    "imdbId": "tt0118887"
  },
  "1013343": {
    "id": "1013343",
    "en": "Wonka",
    "ru": "Вонка",
    "kp": 7.2,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/1013343/",
    "imdbId": "tt6166392"
  },
  "807339": {
    "id": "807339",
    "en": "Little Women",
    "ru": "Маленькие женщины",
    "kp": 7.8,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/807339/",
    "imdbId": "tt3281548"
  },
  "1114570": {
    "id": "1114570",
    "en": "The King",
    "ru": "Король Англии",
    "kp": 7.1,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/1114570/",
    "imdbId": "tt7984766"
  },
  "463724": {
    "id": "463724",
    "en": "The Great Gatsby",
    "ru": "Великий Гэтсби",
    "kp": 7.9,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/463724/",
    "imdbId": "tt1343092"
  },
  "2976": {
    "id": "2976",
    "en": "Seabiscuit",
    "ru": "Фаворит",
    "kp": 7.8,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/2976/",
    "imdbId": "tt0329575"
  },
  "453406": {
    "id": "453406",
    "en": "Mad Max: Fury Road",
    "ru": "Безумный Макс: Дорога ярости",
    "kp": 7.8,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/453406/",
    "imdbId": "tt1392190"
  },
  "442568": {
    "id": "442568",
    "en": "Warrior",
    "ru": "Воин",
    "kp": 8.0,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/442568/",
    "imdbId": "tt1291584"
  },
  "437410": {
    "id": "437410",
    "en": "The Dark Knight Rises",
    "ru": "Темный рыцарь: Возрождение легенды",
    "kp": 8.2,
    "im": 8.4,
    "url": "https://www.kinopoisk.ru/film/437410/",
    "imdbId": "tt1345836"
  },
  "839954": {
    "id": "839954",
    "en": "Legend",
    "ru": "Легенда",
    "kp": 7.3,
    "im": 6.9,
    "url": "https://www.kinopoisk.ru/film/839954/",
    "imdbId": "tt3569230"
  },
  "736206": {
    "id": "736206",
    "en": "Locke",
    "ru": "Лок",
    "kp": 6.9,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/736206/",
    "imdbId": "tt2692904"
  },
  "462649": {
    "id": "462649",
    "en": "The Night Manager",
    "ru": "Ночной администратор",
    "kp": 7.5,
    "im": 8,
    "url": "https://www.kinopoisk.ru/series/462649/",
    "imdbId": "tt1399664"
  },
  "492174": {
    "id": "492174",
    "en": "War Horse",
    "ru": "Боевой конь",
    "kp": 7.7,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/492174/",
    "imdbId": "tt1568911"
  },
  "1309570": {
    "id": "1309570",
    "en": "Spider-Man: No Way Home",
    "ru": "Человек-паук: Нет пути домой",
    "kp": 7.9,
    "im": 8.2,
    "url": "https://www.kinopoisk.ru/film/1309570/",
    "imdbId": "tt10872600"
  },
  "690593": {
    "id": "690593",
    "en": "Spider-Man: Homecoming",
    "ru": "Человек-паук: Возвращение домой",
    "kp": 7.2,
    "im": 7.4,
    "url": "https://www.kinopoisk.ru/film/690593/",
    "imdbId": "tt2250912"
  },
  "1072788": {
    "id": "1072788",
    "en": "The Devil All the Time",
    "ru": "Дьявол всегда здесь",
    "kp": 7.1,
    "im": 7.1,
    "url": "https://www.kinopoisk.ru/film/1072788/",
    "imdbId": "tt7395114"
  },
  "3000": {
    "id": "3000",
    "en": "The Client",
    "ru": "Клиент",
    "kp": 7.3,
    "im": 6.7,
    "url": "https://www.kinopoisk.ru/film/3000/",
    "imdbId": "tt0109446"
  },
  "81519": {
    "id": "81519",
    "en": "The Three Burials of Melquiades Estrada",
    "ru": "Три могилы",
    "kp": 6.9,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/81519/",
    "imdbId": "tt0419294"
  },
  "3670": {
    "id": "3670",
    "en": "The Doors",
    "ru": "The Doors",
    "kp": 7.7,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/3670/",
    "imdbId": "tt0101761"
  },
  "2221": {
    "id": "2221",
    "en": "Tombstone",
    "ru": "Тумстоун: Легенда дикого запада",
    "kp": 7.2,
    "im": 7.8,
    "url": "https://www.kinopoisk.ru/film/2221/",
    "imdbId": "tt0108358"
  },
  "7360": {
    "id": "7360",
    "en": "Top Gun",
    "ru": "Лучший стрелок",
    "kp": 7.1,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/7360/",
    "imdbId": "tt0092099"
  },
  "51439": {
    "id": "51439",
    "en": "Kiss Kiss Bang Bang",
    "ru": "Поцелуй навылет",
    "kp": 7.2,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/51439/",
    "imdbId": "tt0373469"
  },
  "785": {
    "id": "785",
    "en": "Pitch Black",
    "ru": "Чёрная дыра",
    "kp": 7.6,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/785/",
    "imdbId": "tt0134847"
  },
  "666935": {
    "id": "666935",
    "en": "The Internship",
    "ru": "Кадры",
    "kp": 7.0,
    "im": 6.3,
    "url": "https://www.kinopoisk.ru/film/666935/",
    "imdbId": "tt2234155"
  },
  "1060": {
    "id": "1060",
    "en": "The Lost World: Jurassic Park",
    "ru": "Парк Юрского периода 2: Затерянный мир",
    "kp": 7.0,
    "im": 6.6,
    "url": "https://www.kinopoisk.ru/film/1060/",
    "imdbId": "tt0119567"
  },
  "1020699": {
    "id": "1020699",
    "en": "Fighting with My Family",
    "ru": "Борьба с моей семьей",
    "kp": 6.6,
    "im": 7,
    "url": "https://www.kinopoisk.ru/film/1020699/",
    "imdbId": "tt6513120"
  },
  "468": {
    "id": "468",
    "en": "Platoon",
    "ru": "Взвод",
    "kp": 8.0,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/468/",
    "imdbId": "tt0091763"
  },
  "998317": {
    "id": "998317",
    "en": "The Florida Project",
    "ru": "Проект Флорида",
    "kp": 7.0,
    "im": 7.6,
    "url": "https://www.kinopoisk.ru/film/998317/",
    "imdbId": "tt5649144"
  },
  "1054990": {
    "id": "1054990",
    "en": "At Eternity's Gate",
    "ru": "Ван Гог. На пороге вечности",
    "kp": 7.2,
    "im": 6.9,
    "url": "https://www.kinopoisk.ru/film/1054990/",
    "imdbId": "tt6938828"
  },
  "944098": {
    "id": "944098",
    "en": "Three Billboards Outside Ebbing, Missouri",
    "ru": "Три билборда на границе Эббинга, Миссури",
    "kp": 8.1,
    "im": 8.1,
    "url": "https://www.kinopoisk.ru/film/944098/",
    "imdbId": "tt5027774"
  },
  "427122": {
    "id": "427122",
    "en": "Zombieland",
    "ru": "Добро пожаловать в Zомбилэнд",
    "kp": 7.4,
    "im": 7.5,
    "url": "https://www.kinopoisk.ru/film/427122/",
    "imdbId": "tt1156398"
  },
  "4342": {
    "id": "4342",
    "en": "The People vs. Larry Flynt",
    "ru": "Народ против Ларри Флинта",
    "kp": 7.6,
    "im": 7.3,
    "url": "https://www.kinopoisk.ru/film/4342/",
    "imdbId": "tt0117318"
  },
  "522892": {
    "id": "522892",
    "en": "Now You See Me",
    "ru": "Иллюзия обмана",
    "kp": 7.7,
    "im": 7.2,
    "url": "https://www.kinopoisk.ru/film/522892/",
    "imdbId": "tt1670345"
  },
  "426004": {
    "id": "426004",
    "en": "The Hangover",
    "ru": "Мальчишник в Вегасе",
    "kp": 7.9,
    "im": 7.7,
    "url": "https://www.kinopoisk.ru/film/426004/",
    "imdbId": "tt1119646"
  },
  "464282": {
    "id": "464282",
    "en": "Due Date",
    "ru": "Впритык",
    "kp": 7.2,
    "im": 6.5,
    "url": "https://www.kinopoisk.ru/film/464282/",
    "imdbId": "tt1231583"
  },
  "575249": {
    "id": "575249",
    "en": "The Campaign",
    "ru": "Грязная кампания за честные выборы",
    "kp": 6.1,
    "im": 6.1,
    "url": "https://www.kinopoisk.ru/film/575249/",
    "imdbId": "tt1790886"
  },
  "455338": {
    "id": "455338",
    "en": "The Hangover Part II",
    "ru": "Мальчишник 2: Из Вегаса в Бангкок",
    "kp": 7.1,
    "im": 6.5,
    "url": "https://www.kinopoisk.ru/film/455338/",
    "imdbId": "tt1411697"
  },
  "725190": {
    "id": "725190",
    "en": "Whiplash",
    "ru": "Одержимость",
    "kp": 8.4,
    "im": 8.5,
    "imdbId": "tt2582802",
    "url": "https://www.kinopoisk.ru/film/725190/"
  },
  "354": {
    "id": "354",
    "en": "Apocalypse Now",
    "ru": "Апокалипсис сегодня",
    "kp": 8.1,
    "im": 8.4,
    "imdbId": "tt0078788",
    "url": "https://www.kinopoisk.ru/film/354/"
  },
  "760815": {
    "id": "760815",
    "en": "Nightcrawler",
    "ru": "Стрингер",
    "kp": 7.4,
    "im": 7.8,
    "imdbId": "tt2872718",
    "url": "https://www.kinopoisk.ru/film/760815/"
  },
  "387556": {
    "id": "387556",
    "en": "Hachi: A Dog's Tale",
    "ru": "Хатико: Самый верный друг",
    "kp": 8.4,
    "im": 8.1,
    "imdbId": "tt1028532",
    "url": "https://www.kinopoisk.ru/film/387556/"
  }
};
const WORKS = {
  "al-pacino": [
    "325",
    "4695",
    "571",
    "4871",
    "500"
  ],
  "andrew-garfield": [
    "649917",
    "427198",
    "1174293",
    "260898",
    "278217"
  ],
  "anthony-hopkins": [
    "345",
    "464",
    "195523",
    "1262160",
    "6154"
  ],
  "ben-affleck": [
    "539",
    "692861",
    "462487",
    "462732",
    "662359"
  ],
  "brad-pitt": [
    "361",
    "377",
    "9691",
    "3442",
    "1047883"
  ],
  "christian-bale": [
    "111543",
    "195334",
    "835086",
    "279580",
    "5206"
  ],
  "daniel-craig": [
    "1188529",
    "49844",
    "408871",
    "548",
    "706019"
  ],
  "denzel-washington": [
    "252156",
    "6889",
    "863",
    "1105",
    "196707"
  ],
  "edward-norton": [
    "361",
    "382",
    "2962",
    "102198",
    "722827"
  ],
  "ethan-hawke": [
    "4996",
    "18368",
    "5012",
    "863",
    "391729"
  ],
  "gary-oldman": [
    "111543",
    "389",
    "1331649",
    "1727",
    "972777"
  ],
  "george-clooney": [
    "79741",
    "770",
    "546",
    "464130",
    "104945"
  ],
  "harrison-ford": [
    "338",
    "333",
    "339",
    "403",
    "3915"
  ],
  "hugh-jackman": [
    "195334",
    "455194",
    "807682",
    "566055",
    "470173"
  ],
  "jackie-chan": [
    "22791",
    "24726",
    "24705",
    "6345",
    "24693"
  ],
  "joaquin-phoenix": [
    "474",
    "1048334",
    "77859",
    "21540",
    "1309501"
  ],
  "johnny-depp": [
    "4374",
    "8421",
    "3984",
    "5622",
    "38905"
  ],
  "keanu-reeves": [
    "301",
    "1990",
    "1968",
    "3793",
    "762738"
  ],
  "leonardo-dicaprio": [
    "447301",
    "397667",
    "324",
    "2213",
    "522941"
  ],
  "liam-neeson": [
    "329",
    "47237",
    "276376",
    "6695",
    "503853"
  ],
  "mark-wahlberg": [
    "81314",
    "279580",
    "257898",
    "462356",
    "318"
  ],
  "matt-damon": [
    "371",
    "539",
    "835086",
    "841700",
    "619"
  ],
  "morgan-freeman": [
    "326",
    "377",
    "81297",
    "47237",
    "6066"
  ],
  "robert-de-niro": [
    "327",
    "350",
    "358",
    "374",
    "462305"
  ],
  "robert-downey-jr": [
    "4664634",
    "61237",
    "420923",
    "2058",
    "102838"
  ],
  "russell-crowe": [
    "474",
    "530",
    "363",
    "467",
    "5565"
  ],
  "ryan-gosling": [
    "3561",
    "841081",
    "589290",
    "577673",
    "276598"
  ],
  "samuel-l-jackson": [
    "342",
    "586397",
    "263531",
    "819101",
    "4628"
  ],
  "sean-bean": [
    "464963",
    "328",
    "3442",
    "309",
    "3556"
  ],
  "tom-cruise": [
    "519",
    "572032",
    "505851",
    "3961",
    "4561"
  ],
  "tom-hanks": [
    "448",
    "435",
    "371",
    "627",
    "6403"
  ],
  "will-smith": [
    "104938",
    "1091",
    "277676",
    "195524",
    "1272469"
  ],
  "aaron-taylor-johnson": [
    "419200",
    "1392550",
    "909898",
    "679830",
    "260991"
  ],
  "adam-sandler": [
    "77576",
    "1794",
    "1076152",
    "1803",
    "1437989"
  ],
  "adriano-celentano": [
    "63912",
    "147969",
    "10179",
    "136947",
    "57738"
  ],
  "adrien-brody": [
    "355",
    "683999",
    "504465",
    "5908",
    "535337"
  ],
  "alain-delon": [
    "80253",
    "93412",
    "79507",
    "79427",
    "13540"
  ],
  "alan-rickman": [
    "471",
    "407636",
    "6148",
    "6144",
    "2544"
  ],
  "andy-serkis": [
    "312",
    "646674",
    "195334",
    "5908",
    "590286"
  ],
  "antonio-banderas": [
    "7096",
    "8826",
    "1138762",
    "10273",
    "8151"
  ],
  "arnold-schwarzenegger": [
    "444",
    "6303",
    "2443",
    "2219",
    "507"
  ],
  "ben-stiller": [
    "6034",
    "178580",
    "750",
    "809",
    "23576"
  ],
  "benedict-cumberbatch": [
    "502838",
    "635772",
    "409600",
    "1262931",
    "408876"
  ],
  "bill-murray": [
    "809",
    "527",
    "5930",
    "2467",
    "683999"
  ],
  "bradley-cooper": [
    "474935",
    "462938",
    "462606",
    "683919",
    "577673"
  ],
  "brendan-fraser": [
    "4484",
    "4321512",
    "2408",
    "760",
    "61297"
  ],
  "bruce-willis": [
    "471",
    "395",
    "2656",
    "502",
    "342"
  ],
  "channing-tatum": [
    "413080",
    "638053",
    "77531",
    "980011",
    "415687"
  ],
  "charlie-hunnam": [
    "417846",
    "1143242",
    "546915",
    "939411",
    "824437"
  ],
  "chris-evans": [
    "676266",
    "1188529",
    "843650",
    "566283",
    "929348"
  ],
  "chris-hemsworth": [
    "822709",
    "596125",
    "263531",
    "1190387",
    "1388409"
  ],
  "chris-pratt": [
    "689066",
    "594554",
    "432791",
    "470689",
    "841263"
  ],
  "christoph-waltz": [
    "9691",
    "586397",
    "557837",
    "573869",
    "88173"
  ],
  "cillian-murphy": [
    "4664634",
    "716587",
    "447301",
    "577",
    "931677"
  ],
  "colin-farrell": [
    "276295",
    "1354524",
    "1143242",
    "496",
    "590286"
  ],
  "daniel-radcliffe": [
    "322",
    "407636",
    "918087",
    "893843",
    "498707"
  ],
  "dev-patel": [
    "413362",
    "864138",
    "958519",
    "841613",
    "324657"
  ],
  "dwayne-johnson": [
    "695609",
    "496943",
    "5412",
    "84034",
    "594736"
  ],
  "ed-harris": [
    "4541",
    "2333",
    "2217",
    "2342",
    "530"
  ],
  "eddie-murphy": [
    "2318",
    "5285",
    "5281",
    "171888",
    "2316"
  ],
  "elijah-wood": [
    "328",
    "3498",
    "78261",
    "5492",
    "312"
  ],
  "ewan-mcgregor": [
    "515",
    "558",
    "9617",
    "5619",
    "844"
  ],
  "gerard-butler": [
    "81924",
    "406408",
    "4851",
    "378140",
    "916105"
  ],
  "heath-ledger": [
    "111543",
    "77647",
    "729",
    "11130",
    "781"
  ],
  "henry-cavill": [
    "252667",
    "518042",
    "1044004",
    "926540",
    "643"
  ],
  "hugh-grant": [
    "6146",
    "6144",
    "1143242",
    "906042",
    "582"
  ],
  "j-k-simmons": [
    "725190",
    "197488",
    "838",
    "1245524",
    "841081"
  ],
  "jack-nicholson": [
    "336",
    "409",
    "81314",
    "4199",
    "365"
  ],
  "jake-gyllenhaal": [
    "760815",
    "455194",
    "410",
    "409295",
    "102838"
  ],
  "james-marsden": [
    "886",
    "3561",
    "195523",
    "1016160",
    "3563"
  ],
  "james-mcavoy": [
    "930534",
    "255611",
    "462358",
    "156002",
    "259876"
  ],
  "jamie-foxx": [
    "586397",
    "5319",
    "61325",
    "902939",
    "406408"
  ],
  "jason-momoa": [
    "470178",
    "409424",
    "1171911",
    "252106",
    "1387021"
  ],
  "jason-statham": [
    "526",
    "6206",
    "522",
    "1318972",
    "77649"
  ],
  "javier-bardem": [
    "195434",
    "408871",
    "41830",
    "409424",
    "4540126"
  ],
  "jean-reno": [
    "389",
    "14297",
    "9579",
    "5221",
    "14288"
  ],
  "jeremy-renner": [
    "281040",
    "462732",
    "718811",
    "472362",
    "843650"
  ],
  "jim-carrey": [
    "4541",
    "5492",
    "6039",
    "39577",
    "1721"
  ],
  "john-travolta": [
    "342",
    "4606",
    "2349",
    "8132",
    "7287"
  ],
  "jonah-hill": [
    "602749",
    "432791",
    "413080",
    "1338480",
    "672899"
  ],
  "joseph-gordon-levitt": [
    "447301",
    "409372",
    "463354",
    "462515",
    "829368"
  ],
  "josh-brolin": [
    "195434",
    "817324",
    "843649",
    "462553",
    "409424"
  ],
  "josh-hutcherson": [
    "468581",
    "78753",
    "602373",
    "81951",
    "4626783"
  ],
  "jude-law": [
    "420923",
    "5558",
    "5012",
    "659",
    "683999"
  ],
  "ken-watanabe": [
    "6764",
    "252260",
    "447301",
    "47237",
    "260991"
  ],
  "kevin-hart": [
    "695609",
    "1231013",
    "472105",
    "1112539",
    "464281"
  ],
  "mads-mikkelsen": [
    "647671",
    "1263705",
    "49844",
    "840152",
    "409600"
  ],
  "martin-freeman": [
    "502838",
    "278522",
    "767379",
    "79834",
    "623250"
  ],
  "mark-ruffalo": [
    "397667",
    "834394",
    "102838",
    "263531",
    "1228069"
  ],
  "marlon-brando": [
    "354",
    "325",
    "398",
    "486",
    "7164"
  ],
  "matthew-mcconaughey": [
    "258687",
    "681831",
    "260162",
    "1143242",
    "461939"
  ],
  "michael-b-jordan": [
    "782932",
    "623250",
    "675570",
    "1108556",
    "1043955"
  ],
  "michael-caine": [
    "111543",
    "195334",
    "6180",
    "9208",
    "21074"
  ],
  "michael-douglas": [
    "2742",
    "12198",
    "4853",
    "12285",
    "1586"
  ],
  "michael-fassbender": [
    "462358",
    "634679",
    "606646",
    "9691",
    "722995"
  ],
  "michael-keaton": [
    "4205",
    "834394",
    "2389",
    "893245",
    "722827"
  ],
  "miles-teller": [
    "725190",
    "572032",
    "965754",
    "502723",
    "602749"
  ],
  "nicolas-cage": [
    "2333",
    "4606",
    "61333",
    "77439",
    "584"
  ],
  "omar-sy": [
    "535341",
    "719762",
    "934130",
    "817580",
    "1060511"
  ],
  "orlando-bloom": [
    "328",
    "4374",
    "2602",
    "3442",
    "612"
  ],
  "oscar-isaac": [
    "197532",
    "409424",
    "1320559",
    "714888",
    "276598"
  ],
  "owen-wilson": [
    "504465",
    "279850",
    "809",
    "722951",
    "1203039"
  ],
  "paul-rudd": [
    "195496",
    "843650",
    "523248",
    "9411",
    "719608"
  ],
  "paul-walker": [
    "666",
    "496943",
    "79204",
    "2987",
    "754481"
  ],
  "ralph-fiennes": [
    "329",
    "683999",
    "7636",
    "8408",
    "276295"
  ],
  "rami-malek": [
    "568289",
    "859908",
    "939411",
    "706019",
    "707485"
  ],
  "richard-gere": [
    "387556",
    "8125",
    "2962",
    "634",
    "4699"
  ],
  "robert-pattinson": [
    "590286",
    "1114927",
    "928796",
    "1236063",
    "401177"
  ],
  "robert-redford": [
    "383",
    "421",
    "493",
    "4077",
    "12829"
  ],
  "robin-williams": [
    "539",
    "4996",
    "5939",
    "8161",
    "2950"
  ],
  "ryan-reynolds": [
    "462360",
    "1199100",
    "321842",
    "470656",
    "714185"
  ],
  "sam-worthington": [
    "251733",
    "649917",
    "505898",
    "739642",
    "493222"
  ],
  "sebastian-stan": [
    "676266",
    "1008385",
    "841700",
    "1209203",
    "822708"
  ],
  "simon-pegg": [
    "64021",
    "93377",
    "255129",
    "472362",
    "410299"
  ],
  "steve-carell": [
    "253245",
    "501333",
    "164089",
    "638053",
    "493992"
  ],
  "sylvester-stallone": [
    "6462",
    "4087",
    "782932",
    "4827",
    "7465"
  ],
  "timothee-chalamet": [
    "409424",
    "1013343",
    "807339",
    "1114570",
    "4540126"
  ],
  "tobey-maguire": [
    "838",
    "2898",
    "463724",
    "2976",
    "2987"
  ],
  "tom-hardy": [
    "453406",
    "442568",
    "437410",
    "839954",
    "736206"
  ],
  "tom-hiddleston": [
    "1203039",
    "263531",
    "462649",
    "504465",
    "492174"
  ],
  "tom-holland": [
    "1309570",
    "690593",
    "1072788",
    "1008445",
    "843649"
  ],
  "tommy-lee-jones": [
    "3915",
    "1091",
    "195434",
    "3000",
    "81519"
  ],
  "val-kilmer": [
    "3670",
    "2221",
    "571",
    "7360",
    "51439"
  ],
  "vin-diesel": [
    "666",
    "785",
    "689066",
    "496943",
    "371"
  ],
  "vince-vaughn": [
    "23576",
    "649917",
    "666935",
    "1060",
    "1020699"
  ],
  "willem-dafoe": [
    "468",
    "1114927",
    "838",
    "998317",
    "1054990"
  ],
  "woody-harrelson": [
    "681831",
    "944098",
    "427122",
    "4342",
    "522892"
  ],
  "zach-galifianakis": [
    "426004",
    "464282",
    "575249",
    "722827",
    "455338"
  ]
};
