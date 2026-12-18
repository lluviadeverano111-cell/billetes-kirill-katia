export interface ReferirovanieVocabItem {
  id: string;
  phrase: string;
  ru: string;
  noteRu: string;
}

export interface ReferirovanieParagraph {
  id: number;
  es: string;
  ru: string;
}

export interface ReferirovaniePlanStep {
  step: string;
  promptEs: string;
  hintRu: string;
}

export interface ReferirovanieText {
  id: string;
  number: number;
  titleEs: string;
  titleRu: string;
  topicLabel: string;
  levelLabel: string;
  paragraphs: ReferirovanieParagraph[];
  vocabulary: ReferirovanieVocabItem[];
  plan: ReferirovaniePlanStep[];
  modelSummaryEs: string;
  modelSummaryRu: string;
}

export interface ReferirovanieClicheGroup {
  stage: string;
  items: Array<{
    es: string;
    ru: string;
  }>;
}

export const REFERIROVANIE_CLICHES: ReferirovanieClicheGroup[] = [
  {
    stage: '1. Вступление (о чём текст)',
    items: [
      { es: 'El texto trata sobre...', ru: 'Текст рассказывает о...' },
      { es: 'El artículo aborda el tema de...', ru: 'В статье затрагивается тема...' },
      { es: 'El tema principal del texto es...', ru: 'Главная тема текста — это...' },
      { es: 'Hoy en día este asunto resulta muy actual.', ru: 'Сегодня этот вопрос очень актуален.' },
    ],
  },
  {
    stage: '2. Основная мысль и аргументы',
    items: [
      { es: 'En primer lugar, el autor señala que...', ru: 'Во-первых, автор отмечает, что...' },
      { es: 'Por un lado, ... / Por otro lado, ...', ru: 'С одной стороны, ... / С другой стороны, ...' },
      { es: 'Además, cabe destacar que...', ru: 'Кроме того, стоит подчеркнуть, что...' },
      { es: 'Según el texto, ...', ru: 'Согласно тексту, ...' },
    ],
  },
  {
    stage: '3. Противопоставление, причины и следствия',
    items: [
      { es: 'Sin embargo, ... / No obstante, ...', ru: 'Однако, ... / Тем не менее, ...' },
      { es: 'Aunque ..., es importante tener en cuenta que...', ru: 'Хотя ..., важно учитывать, что...' },
      { es: 'Debido a esto / Por consiguiente, ...', ru: 'Из-за этого / Следовательно, ...' },
      { es: 'Como consecuencia, ...', ru: 'В результате / Как следствие, ...' },
    ],
  },
  {
    stage: '4. Вывод и собственное мнение',
    items: [
      { es: 'En conclusión / En definitiva, ...', ru: 'В заключение / В конечном счёте, ...' },
      { es: 'Para resumir, el autor propone que...', ru: 'Подводя итог, автор предлагает, чтобы...' },
      { es: 'En mi opinión / Desde mi punto de vista, ...', ru: 'По моему мнению / С моей точки зрения, ...' },
      { es: 'Estoy de acuerdo con el texto porque...', ru: 'Я согласна с текстом, потому что...' },
    ],
  },
];

export const REFERIROVANIE_TEXTS: ReferirovanieText[] = [
  {
    id: 'ref-cultura-maya',
    number: 1,
    titleEs: 'La cultura maya: ciencia, arquitectura y legado vivo',
    titleRu: 'Культура майя: наука, архитектура и живое наследие',
    topicLabel: 'Культура и история стран испанского языка',
    levelLabel: 'Уровень B1 · Текст 1 для реферирования',
    paragraphs: [
      {
        id: 1,
        es: 'La civilización maya fue una de las culturas más avanzadas de América Latina y se desarrolló durante siglos en el sur de México, Guatemala y otros países de Centroamérica. Sus habitantes construyeron grandes ciudades rodeadas de selva y crearon una sociedad muy organizada, basada en la agricultura, el comercio y la religión.',
        ru: 'Цивилизация майя была одной из самых развитых культур Латинской Америки и развивалась на протяжении веков на юге Мексики, в Гватемале и других странах Центральной Америки. Её жители построили большие города, окружённые джунглями, и создали высокоорганизованное общество, основанное на сельском хозяйстве, торговле и религии.',
      },
      {
        id: 2,
        es: 'Cabe destacar que los mayas lograron avances extraordinarios en la ciencia. Fueron excelentes astrónomos, inventaron un calendario muy preciso y utilizaron el número cero mucho antes que otras culturas. Además, desarrollaron un sistema de escritura propio con símbolos grabados en piedra y en libros antiguos llamados códices.',
        ru: 'Стоит подчеркнуть, что майя добились выдающихся успехов в науке. Они были превосходными астрономами, создали очень точный календарь и использовали число ноль гораздо раньше других культур. Кроме того, они разработали собственную письменность с символами, вырезанными на камне и в древних книгах, называемых кодексами.',
      },
      {
        id: 3,
        es: 'Su arquitectura también sigue sorprendiendo al mundo entero. Templos y pirámides como Chichén Itzá o Tikal atraen cada año a millones de visitantes interesados en el patrimonio histórico. A través de sus murales, cerámicas y esculturas, podemos conocer cómo vivían y qué papel tenía la naturaleza en sus creencias.',
        ru: 'Их архитектура также продолжает удивлять весь мир. Храмы и пирамиды, такие как Чичен-Ица или Тикаль, каждый год привлекают миллионы посетителей, интересующихся историческим наследием. Благодаря их фрескам, керамике и скульптурам мы можем узнать, как они жили и какую роль играла природа в их верованиях.',
      },
      {
        id: 4,
        es: 'Sin embargo, la cultura maya no pertenece solo al pasado. Hoy en día millones de personas conservan sus lenguas indígenas, sus tejidos artesanales, su gastronomía y sus tradiciones familiares. Por consiguiente, proteger este legado vivo es fundamental para mantener la diversidad cultural del continente.',
        ru: 'Однако культура майя принадлежит не только прошлому. Сегодня миллионы людей сохраняют свои коренные языки, ручное ткачество, гастрономию и семейные традиции. Следовательно, защищать это живое наследие крайне важно для сохранения культурного разнообразия континента.',
      },
    ],
    vocabulary: [
      {
        id: 'rm-avanzadas',
        phrase: 'más avanzadas',
        ru: 'самых развитых (передовых)',
        noteRu: 'cultura avanzada / país avanzado — частая связка уровня B1.',
      },
      {
        id: 'rm-desarrollo',
        phrase: 'se desarrolló',
        ru: 'развивалась',
        noteRu: 'desarrollarse — развиваться (ключевой глагол для текстов об истории и обществе).',
      },
      {
        id: 'rm-selva',
        phrase: 'rodeadas de selva',
        ru: 'окружённые джунглями',
        noteRu: 'rodeado/a de + сущ. — окружённый чем-то; la selva — джунгли.',
      },
      {
        id: 'rm-basada',
        phrase: 'basada en',
        ru: 'основанная на',
        noteRu: 'estar basado/a en — очень удобный оборот для пересказа.',
      },
      {
        id: 'rm-comercio',
        phrase: 'el comercio',
        ru: 'торговля',
        noteRu: 'Базовое слово B1 для тем об экономике и истории.',
      },
      {
        id: 'rm-destacar',
        phrase: 'Cabe destacar que',
        ru: 'стоит подчеркнуть, что',
        noteRu: 'Готовое экзаменационное клише, которое сразу украшает реферирование.',
      },
      {
        id: 'rm-avances',
        phrase: 'lograron avances',
        ru: 'добились успехов / прогресса',
        noteRu: 'lograr — достигать, добиваться; un avance — достижение, прорыв.',
      },
      {
        id: 'rm-preciso',
        phrase: 'muy preciso',
        ru: 'очень точный',
        noteRu: 'preciso / exacto — точный (о календаре, данных, расчётах).',
      },
      {
        id: 'rm-escritura',
        phrase: 'sistema de escritura',
        ru: 'система письменности',
        noteRu: 'desarrollar un sistema propio — разработать собственную систему.',
      },
      {
        id: 'rm-sorprendiendo',
        phrase: 'sigue sorprendiendo',
        ru: 'продолжает удивлять',
        noteRu: 'Перифраза seguir + gerundio («продолжать делать что-то»).',
      },
      {
        id: 'rm-patrimonio',
        phrase: 'patrimonio histórico',
        ru: 'историческое наследие',
        noteRu: 'Обязательный термин B1 для любых тем о культуре и туризме.',
      },
      {
        id: 'rm-traves',
        phrase: 'A través de',
        ru: 'через, посредством, благодаря',
        noteRu: 'Удобная связка: a través del arte / a través de los libros.',
      },
      {
        id: 'rm-creencias',
        phrase: 'sus creencias',
        ru: 'их верования, убеждения',
        noteRu: 'la creencia (от глагола creer — верить).',
      },
      {
        id: 'rm-pertenece',
        phrase: 'no pertenece solo al pasado',
        ru: 'принадлежит не только прошлому',
        noteRu: 'pertenecer a — принадлежать к чему-либо.',
      },
      {
        id: 'rm-conservan',
        phrase: 'conservan',
        ru: 'сохраняют (традиции, язык)',
        noteRu: 'conservar las tradiciones — сохранять традиции.',
      },
      {
        id: 'rm-legado',
        phrase: 'legado vivo',
        ru: 'живое наследие',
        noteRu: 'el legado — культурное наследие, переданное потомкам.',
      },
      {
        id: 'rm-diversidad',
        phrase: 'diversidad cultural',
        ru: 'культурное разнообразие',
        noteRu: 'Отличное выражение для вывода в устном ответе B1.',
      },
    ],
    plan: [
      {
        step: '1. Тема и география',
        promptEs: 'El texto trata sobre la civilización maya, que se desarrolló en México y Centroamérica.',
        hintRu: 'Назовите тему и укажите, где и как жили майя.',
      },
      {
        step: '2. Наука и архитектура',
        promptEs: 'Por un lado, el autor destaca sus avances en astronomía, matemáticas, escritura y sus pirámides famosas.',
        hintRu: 'Перечислите главные достижения: календарь, ноль, письменность, Чичен-Ица.',
      },
      {
        step: '3. Наследие сегодня',
        promptEs: 'Sin embargo, la cultura maya sigue viva hoy gracias a sus lenguas, gastronomía y tradiciones.',
        hintRu: 'Подчеркните, что это не только прошлое, но и современность.',
      },
      {
        step: '4. Вывод',
        promptEs: 'En conclusión, es fundamental proteger este legado para conservar la diversidad cultural.',
        hintRu: 'Сформулируйте итоговую мысль текста.',
      },
    ],
    modelSummaryEs:
      'El texto trata sobre la cultura maya y su importancia histórica y actual. En primer lugar, el autor señala que los mayas crearon una sociedad muy avanzada en México y Centroamérica, y lograron grandes avances en astronomía, matemáticas, escritura y arquitectura, con monumentos famosos como Chichén Itzá. Sin embargo, esta cultura no pertenece solo al pasado, ya que hoy en día millones de personas conservan sus lenguas, su artesanía y sus tradiciones. En conclusión, el texto destaca que debemos proteger este legado vivo para mantener la diversidad cultural.',
    modelSummaryRu:
      'Текст рассказывает о культуре майя и её историческом и современном значении. Во-первых, автор отмечает, что майя создали высокоразвитое общество в Мексике и Центральной Америке и добились больших успехов в астрономии, математике, письменности и архитектуре, оставив такие знаменитые памятники, как Чичен-Ица. Однако эта культура принадлежит не только прошлому, так как сегодня миллионы людей сохраняют свои языки, ремёсла и традиции. В заключение текст подчёркивает, что мы должны защищать это живое наследие, чтобы сохранить культурное разнообразие.',
  },
  {
    id: 'ref-gadgets',
    number: 2,
    titleEs: 'Los dispositivos electrónicos en nuestra vida diaria',
    titleRu: 'Гаджеты и электронные устройства в нашей повседневной жизни',
    topicLabel: 'Гаджеты, технологии и привычки',
    levelLabel: 'Уровень B1 · Текст 2 для реферирования',
    paragraphs: [
      {
        id: 1,
        es: 'Hoy en día resulta casi imposible imaginar la vida cotidiana sin dispositivos electrónicos. Teléfonos inteligentes, tabletas, portátiles y relojes inteligentes nos acompañan desde que nos levantamos hasta que nos acostamos. Estos aparatos han cambiado por completo la manera de comunicarnos, estudiar y trabajar.',
        ru: 'Сегодня почти невозможно представить повседневную жизнь без электронных устройств. Смартфоны, планшеты, ноутбуки и умные часы сопровождают нас с момента пробуждения и до самого сна. Эти приборы полностью изменили то, как мы общаемся, учимся и работаем.',
      },
      {
        id: 2,
        es: 'Por un lado, los dispositivos móviles ofrecen grandes ventajas. Nos permiten acceder a la información al instante, orientarnos en una ciudad desconocida, pagar compras y mantener el contacto con familiares que viven lejos. Además, existen aplicaciones muy útiles para organizar la agenda, hacer deporte o aprender idiomas.',
        ru: 'С одной стороны, мобильные устройства дают огромные преимущества. Они позволяют мгновенно получать доступ к информации, ориентироваться в незнакомом городе, оплачивать покупки и поддерживать связь с близкими, которые живут далеко. Кроме того, есть очень полезные приложения для планирования дел, спорта или изучения языков.',
      },
      {
        id: 3,
        es: 'No obstante, el uso excesivo de las pantallas también provoca problemas preocupantes. Muchas personas pasan demasiadas horas mirando el móvil, lo que puede causar cansancio visual, falta de sueño y dificultad para concentrarse. Asimismo, algunos expertos advierten de que los dispositivos reducen las conversaciones cara a cara, sobre todo entre los jóvenes.',
        ru: 'Тем не менее чрезмерное использование экранов также вызывает тревожные проблемы. Многие люди проводят слишком много часов, глядя в телефон, что может вызывать усталость глаз, нехватку сна и трудности с концентрацией. Кроме того, некоторые эксперты предупреждают, что гаджеты сокращают живое общение лицом к лицу, особенно среди молодёжи.',
      },
      {
        id: 4,
        es: 'En definitiva, la tecnología no es buena ni mala por sí misma: todo depende de cómo la utilicemos. Para lograr un equilibrio saludable, se recomienda desactivar notificaciones innecesarias, dejar el teléfono antes de dormir y dedicar más tiempo libre a actividades sin pantalla.',
        ru: 'В конечном счёте технологии сами по себе не хороши и не плохи: всё зависит от того, как мы ими пользуемся. Чтобы достичь здорового баланса, рекомендуется отключать ненужные уведомления, откладывать телефон перед сном и посвящать больше свободного времени занятиям без экрана.',
      },
    ],
    vocabulary: [
      {
        id: 'rg-cotidiana',
        phrase: 'vida cotidiana',
        ru: 'повседневная жизнь',
        noteRu: 'Очень частое выражение B1, синоним vida diaria.',
      },
      {
        id: 'rg-dispositivos',
        phrase: 'dispositivos electrónicos',
        ru: 'электронные устройства (гаджеты)',
        noteRu: 'По-испански слово «гаджеты» в текстах B1 обычно передаётся как dispositivos electrónicos / aparatos.',
      },
      {
        id: 'rg-inteligentes',
        phrase: 'Teléfonos inteligentes',
        ru: 'смартфоны',
        noteRu: 'В живой речи также часто говорят el móvil (Испания) или el celular (Лат. Америка).',
      },
      {
        id: 'rg-portatiles',
        phrase: 'portátiles',
        ru: 'ноутбуки',
        noteRu: 'ordenador portátil — ноутбук; reloj inteligente — умные часы.',
      },
      {
        id: 'rg-por-completo',
        phrase: 'por completo',
        ru: 'полностью, целиком',
        noteRu: 'cambiar por completo — полностью изменить.',
      },
      {
        id: 'rg-acceder',
        phrase: 'acceder a la información',
        ru: 'получать доступ к информации',
        noteRu: 'acceder a + сущ. — ключевой глагол для тем об интернете и технологиях.',
      },
      {
        id: 'rg-instante',
        phrase: 'al instante',
        ru: 'мгновенно, моментально',
        noteRu: 'Синоним inmediatamente, часто встречается в статьях о технологиях.',
      },
      {
        id: 'rg-contacto',
        phrase: 'mantener el contacto',
        ru: 'поддерживать связь',
        noteRu: 'mantener el contacto con alguien — поддерживать общение с кем-то.',
      },
      {
        id: 'rg-aplicaciones',
        phrase: 'aplicaciones muy útiles',
        ru: 'очень полезные приложения',
        noteRu: 'la aplicación (app) — мобильное приложение.',
      },
      {
        id: 'rg-excesivo',
        phrase: 'uso excesivo',
        ru: 'чрезмерное использование',
        noteRu: 'Идеальное сочетание для обсуждения минусов телефонов и интернета.',
      },
      {
        id: 'rg-pantallas',
        phrase: 'las pantallas',
        ru: 'экраны (телефонов, компьютеров)',
        noteRu: 'actividades sin pantalla — занятия без экрана.',
      },
      {
        id: 'rg-cansancio',
        phrase: 'cansancio visual',
        ru: 'усталость глаз',
        noteRu: 'el cansancio — усталость; falta de sueño — нехватка сна.',
      },
      {
        id: 'rg-concentrarse',
        phrase: 'concentrarse',
        ru: 'сосредоточиться, сконцентрироваться',
        noteRu: 'dificultad para concentrarse — трудность с концентрацией.',
      },
      {
        id: 'rg-advierten',
        phrase: 'advierten de que',
        ru: 'предупреждают, что',
        noteRu: 'advertir de que — полезный глагол для пересказа мнения экспертов.',
      },
      {
        id: 'rg-cara',
        phrase: 'cara a cara',
        ru: 'лицом к лицу, вживую',
        noteRu: 'conversaciones cara a cara — живое общение.',
      },
      {
        id: 'rg-equilibrio',
        phrase: 'equilibrio saludable',
        ru: 'здоровый баланс',
        noteRu: 'lograr un equilibrio — достичь равновесия.',
      },
      {
        id: 'rg-notificaciones',
        phrase: 'desactivar notificaciones',
        ru: 'отключать уведомления',
        noteRu: 'desactivar — отключать, выключать (функцию, звук).',
      },
    ],
    plan: [
      {
        step: '1. Тема текста',
        promptEs: 'El artículo aborda el papel de los dispositivos electrónicos en nuestra vida cotidiana.',
        hintRu: 'Назовите гаджеты и скажите, что они стали частью каждого дня.',
      },
      {
        step: '2. Плюсы гаджетов',
        promptEs: 'Por un lado, facilitan el acceso a la información, la comunicación y el aprendizaje con aplicaciones útiles.',
        hintRu: 'Упомяните информацию, связь с близкими, оплату и полезные приложения.',
      },
      {
        step: '3. Минусы и риски',
        promptEs: 'Sin embargo, el uso excesivo de las pantallas provoca cansancio, falta de sueño y menos contacto cara a cara.',
        hintRu: 'Перечислите вред для здоровья, сна, концентрации и живого общения.',
      },
      {
        step: '4. Вывод и советы',
        promptEs: 'En definitiva, debemos buscar un equilibrio saludable y reservar tiempo sin pantalla.',
        hintRu: 'Перескажите советы: отключать уведомления и откладывать телефон перед сном.',
      },
    ],
    modelSummaryEs:
      'El texto trata sobre el papel de los dispositivos electrónicos en la vida diaria. Por un lado, el autor señala que los teléfonos inteligentes, las tabletas y los portátiles ofrecen muchas ventajas, como acceder a la información al instante, mantener el contacto con la familia y usar aplicaciones útiles para estudiar o hacer deporte. Sin embargo, el uso excesivo de las pantallas puede provocar cansancio visual, falta de sueño y reducir las conversaciones cara a cara. En definitiva, el texto concluye que debemos usar la tecnología con equilibrio, desactivar notificaciones innecesarias y dedicar más tiempo a actividades sin pantalla.',
    modelSummaryRu:
      'Текст рассказывает о роли электронных устройств в повседневной жизни. С одной стороны, автор отмечает, что смартфоны, планшеты и ноутбуки дают много преимуществ, например мгновенный доступ к информации, связь с семьёй и полезные приложения для учёбы или спорта. Однако чрезмерное использование экранов может вызывать усталость глаз, нехватку сна и сокращать живое общение. В конечном счёте текст делает вывод, что нужно пользоваться технологиями сбалансированно, отключать лишние уведомления и уделять больше времени занятиям без экрана.',
  },
  {
    id: 'ref-series-streaming',
    number: 3,
    titleEs: 'El fenómeno de las series y las plataformas de streaming',
    titleRu: 'Феномен сериалов и стриминговых платформ',
    topicLabel: 'Популярная культура, досуг и кино',
    levelLabel: 'Уровень B1 · Текст 3 для реферирования',
    paragraphs: [
      {
        id: 1,
        es: 'En la actualidad, ver series en plataformas de streaming se ha convertido en una de las formas de entretenimiento más populares del mundo. Antes el público tenía que esperar una semana entera para ver el siguiente episodio en televisión, pero hoy cada espectador decide qué ver, cuándo y a qué ritmo.',
        ru: 'В настоящее время просмотр сериалов на стриминговых платформах стал одним из самых популярных видов развлечения в мире. Раньше зрителям приходилось ждать целую неделю, чтобы увидеть следующую серию по телевизору, а сегодня каждый зритель сам решает, что смотреть, когда и в каком темпе.',
      },
      {
        id: 2,
        es: 'Este cambio ha impulsado también el éxito internacional de producciones de muchos países, incluidas numerosas series en español. Gracias a las recomendaciones y a las redes sociales, una historia grabada en Madrid, Buenos Aires o Ciudad de México puede hacerse famosa en pocos días y generar conversaciones en todo el planeta.',
        ru: 'Это изменение также дало толчок международному успеху проектов из многих стран, включая многочисленные сериалы на испанском языке. Благодаря рекомендациям и социальным сетям история, снятая в Мадриде, Буэнос-Айресе или Мехико, может стать знаменитой за несколько дней и вызвать обсуждения по всей планете.',
      },
      {
        id: 3,
        es: 'Además, las series actuales no sirven solo para pasar el rato. Muchos estudiantes suelen ver capítulos en versión original con subtítulos para mejorar su comprensión auditiva, aprender vocabulario cotidiano y conocer costumbres de otros países. Así, el ocio digital puede transformarse en una herramienta educativa muy motivadora.',
        ru: 'Кроме того, современные сериалы служат не только для того, чтобы скоротать время. Многие студенты обычно смотрят серии в оригинале с субтитрами, чтобы улучшить восприятие на слух, выучить повседневную лексику и узнать обычаи других стран. Таким образом, цифровой досуг может превратиться в очень мотивирующий инструмент обучения.',
      },
      {
        id: 4,
        es: 'Sin embargo, los psicólogos recuerdan que hacer maratones de episodios hasta muy tarde puede afectar al descanso y restar tiempo a otras aficiones, como leer o salir con amigos. Por lo tanto, disfrutar de las series es una gran opción de ocio siempre que mantengamos cierta moderación.',
        ru: 'Однако психологи напоминают, что смотреть серии марафоном допоздна может вредить отдыху и отнимать время у других хобби, например чтения или прогулок с друзьями. Поэтому смотреть сериалы — отличный вариант досуга, если соблюдать умеренность.',
      },
    ],
    vocabulary: [
      {
        id: 'rs-actualidad',
        phrase: 'En la actualidad',
        ru: 'в настоящее время',
        noteRu: 'Отличный синоним hoy en día для начала устного пересказа.',
      },
      {
        id: 'rs-entretenimiento',
        phrase: 'entretenimiento',
        ru: 'развлечение, досуг',
        noteRu: 'formas de entretenimiento — виды развлечений.',
      },
      {
        id: 'rs-espectador',
        phrase: 'espectador',
        ru: 'зритель',
        noteRu: 'el espectador / la espectadora — зритель (кино, театра, сериалов).',
      },
      {
        id: 'rs-ritmo',
        phrase: 'a qué ritmo',
        ru: 'в каком темпе',
        noteRu: 'a tu propio ritmo — в своём собственном темпе.',
      },
      {
        id: 'rs-impulsado',
        phrase: 'ha impulsado',
        ru: 'подтолкнуло, дало импульс',
        noteRu: 'impulsar el éxito / el desarrollo — способствовать успеху / развитию.',
      },
      {
        id: 'rs-exito',
        phrase: 'éxito internacional',
        ru: 'международный успех',
        noteRu: 'tener éxito — иметь успех, пользоваться популярностью.',
      },
      {
        id: 'rs-redes',
        phrase: 'redes sociales',
        ru: 'социальные сети',
        noteRu: 'Базовое выражение для всех современных тем B1.',
      },
      {
        id: 'rs-famosa',
        phrase: 'hacerse famosa',
        ru: 'стать знаменитой (популярной)',
        noteRu: 'hacerse famoso/a — прославиться, стать популярным.',
      },
      {
        id: 'rs-pasar-rato',
        phrase: 'pasar el rato',
        ru: 'скоротать время, развлечься',
        noteRu: 'Очень естественное разговорное выражение уровня B1.',
      },
      {
        id: 'rs-suelen',
        phrase: 'suelen ver',
        ru: 'обычно смотрят',
        noteRu: 'Глагольная перифраза soler + infinitivo («обычно делать что-то»).',
      },
      {
        id: 'rs-version',
        phrase: 'versión original',
        ru: 'оригинальная озвучка (версия в оригинале)',
        noteRu: 'ver películas en versión original con subtítulos.',
      },
      {
        id: 'rs-comprension',
        phrase: 'comprensión auditiva',
        ru: 'восприятие на слух (аудирование)',
        noteRu: 'Полезное словосочетание для тем об изучении языков.',
      },
      {
        id: 'rs-ocio',
        phrase: 'ocio digital',
        ru: 'цифровой досуг',
        noteRu: 'el ocio — свободное время, досуг (синоним tiempo libre).',
      },
      {
        id: 'rs-herramienta',
        phrase: 'herramienta educativa',
        ru: 'инструмент обучения',
        noteRu: 'una herramienta útil / motivadora — полезный / мотивирующий инструмент.',
      },
      {
        id: 'rs-maratones',
        phrase: 'hacer maratones',
        ru: 'смотреть марафоном (много серий подряд)',
        noteRu: 'Разговорное выражение для binge-watching по-испански.',
      },
      {
        id: 'rs-aficiones',
        phrase: 'otras aficiones',
        ru: 'другие хобби, увлечения',
        noteRu: 'la afición — увлечение, хобби.',
      },
      {
        id: 'rs-moderacion',
        phrase: 'cierta moderación',
        ru: 'определённая умеренность, мера',
        noteRu: 'con moderación — в меру (универсальное слово для выводов B1).',
      },
    ],
    plan: [
      {
        step: '1. Популярность стриминга',
        promptEs: 'El texto aborda el fenómeno de las series y cómo las plataformas de streaming han cambiado el ocio.',
        hintRu: 'Объясните, что раньше серии ждали неделю, а теперь зритель сам выбирает время и темп.',
      },
      {
        step: '2. Международный успех',
        promptEs: 'Además, el autor explica que muchas series en español tienen éxito internacional gracias a las redes sociales.',
        hintRu: 'Упомяните популярность сериалов из разных стран и их обсуждение в соцсетях.',
      },
      {
        step: '3. Польза для учёбы',
        promptEs: 'Por otro lado, ver series en versión original ayuda a practicar idiomas y conocer otras culturas.',
        hintRu: 'Отметьте субтитры, аудирование и повседневную лексику.',
      },
      {
        step: '4. Ограничения и вывод',
        promptEs: 'Sin embargo, no conviene ver demasiados episodios por la noche: hay que disfrutar con moderación.',
        hintRu: 'Напомните про сон, другие хобби и чувство меры.',
      },
    ],
    modelSummaryEs:
      'El texto trata sobre la gran popularidad de las series y las plataformas de streaming en la actualidad. En primer lugar, el autor señala que hoy los espectadores eligen qué ver y a qué ritmo, y que gracias a las redes sociales muchas series en español alcanzan un gran éxito internacional. Además, ver capítulos en versión original con subtítulos sirve para aprender idiomas y conocer otras culturas. Sin embargo, hacer maratones hasta tarde puede perjudicar el descanso y quitar tiempo a otras aficiones. En conclusión, las series son una buena forma de ocio si se disfrutan con moderación.',
    modelSummaryRu:
      'Текст рассказывает об огромной популярности сериалов и стриминговых платформ в настоящее время. Во-первых, автор отмечает, что сегодня зрители сами выбирают, что и в каком темпе смотреть, и что благодаря соцсетям многие испаноязычные сериалы добиваются большого международного успеха. Кроме того, просмотр серий в оригинале с субтитрами помогает учить языки и узнавать другие культуры. Однако ночные марафоны серий могут мешать отдыху и отнимать время у других увлечений. В заключение автор говорит, что сериалы — отличный вид досуга, если смотреть их в меру.',
  },
];
