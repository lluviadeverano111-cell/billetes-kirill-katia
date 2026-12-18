export type SubjuntivoStageId = 'presente' | 'pasado' | 'futuro' | 'mix';

export interface SubjuntivoTheoryRow {
  label: string;
  example1: string;
  example2: string;
  example3?: string;
}

export interface SubjuntivoTheoryBlock {
  id: SubjuntivoStageId;
  title: string;
  summary: string;
  quickRule: string;
  tables: Array<{
    title: string;
    columns: string[];
    rows: string[][];
  }>;
  irregularsTitle?: string;
  irregulars?: Array<{
    infinitive: string;
    form: string;
    note?: string;
  }>;
  triggers: string[];
  traps: Array<{
    notSubj: string;
    subj: string;
    why: string;
  }>;
}

export interface SubjuntivoTarget {
  /** Exact surface word or 2-word compound form as it appears in the paragraph */
  phrase: string;
  /** Optional 1-based occurrence index inside the paragraph if the word repeats */
  occurrence?: number;
  infinitive: string;
  tense: string;
  trigger: string;
  noteRu: string;
}

export interface SubjuntivoTrapHint {
  word: string;
  noteRu: string;
}

export interface SubjuntivoParagraph {
  id: number;
  es: string;
  ru: string;
  targets: SubjuntivoTarget[];
  trapHints?: SubjuntivoTrapHint[];
}

export interface SubjuntivoTextExercise {
  id: SubjuntivoStageId;
  stepNumber: number;
  title: string;
  subtitle: string;
  difficultyLabel: string;
  paragraphs: SubjuntivoParagraph[];
}

export interface VerbComparisonPair {
  id: string;
  subjuntivo: string;
  distractor: string;
  infinitive: string;
  subjTense: string;
  distractorTense: string;
  explanationRu: string;
  difficulty: 'Базовый' | 'Средний' | 'Сложный';
}

export interface VerbComparisonDeck {
  id: SubjuntivoStageId;
  levelNumber: number;
  title: string;
  subtitle: string;
  difficultyLabel: string;
  pairs: VerbComparisonPair[];
}

export const SUBJUNTIVO_THEORY: Record<SubjuntivoStageId, SubjuntivoTheoryBlock> = {
  presente: {
    id: 'presente',
    title: 'Теория · Presente de Subjuntivo (Настоящее время)',
    summary:
      'Главный секрет Presente de Subjuntivo — «гласные меняются местами»: глаголы на -AR получают окончания с буквой -E, а глаголы на -ER и -IR получают окончания с буквой -A.',
    quickRule:
      'Шаг 1: возьми форму «yo» в обычном настоящем (hablo, tengo, hago). Шаг 2: убери -o. Шаг 3: добавь «чужую» гласную (-e для -AR, -a для -ER/-IR).',
    tables: [
      {
        title: 'Модели окончаний правильных глаголов',
        columns: ['Лицо', '-AR (hablar → habl-)', '-ER (comer → com-)', '-IR (vivir → viv-)'],
        rows: [
          ['yo', 'hable', 'coma', 'viva'],
          ['tú', 'hables', 'comas', 'vivas'],
          ['él / ella / Ud.', 'hable', 'coma', 'viva'],
          ['nosotros', 'hablemos', 'comamos', 'vivamos'],
          ['vosotros', 'habléis', 'comáis', 'viváis'],
          ['ellos / Uds.', 'hablen', 'coman', 'vivan'],
        ],
      },
      {
        title: 'Секрет неправильных основ (от формы YO в Presente de Indicativo)',
        columns: ['Инфинитив', 'Форма yo (обычная)', 'Основа', 'Presente de Subjuntivo'],
        rows: [
          ['tener', 'tengo', 'teng-', 'tenga, tengas, tenga, tengamos, tengáis, tengan'],
          ['hacer', 'hago', 'hag-', 'haga, hagas, haga, hagamos, hagáis, hagan'],
          ['decir', 'digo', 'dig-', 'diga, digas, diga, digamos, digáis, digan'],
          ['poner / salir / venir', 'pongo / salgo / vengo', 'pong- / salg- / veng-', 'ponga / salga / venga'],
          ['conocer / parecer', 'conozco / parezco', 'conozc- / parezc-', 'conozca / parezca'],
          ['traer / oír', 'traigo / oigo', 'traig- / oig-', 'traiga / oiga'],
          ['poder / volver (o→ue)', 'puedo / vuelvo', 'pued- / vuelv-', 'pueda / vuelva (но: podamos / volvamos)'],
          ['llegar / buscar / empezar', 'llego / busco / empiezo', 'g→gu, c→qu, z→c', 'llegue / busque / empiece'],
        ],
      },
    ],
    irregularsTitle: '6 абсолютных исключений (правило DISHES — запомнить сразу!)',
    irregulars: [
      { infinitive: 'Dar', form: 'dé, des, dé, demos, deis, den', note: 'ударение на dé (1 и 3 л. ед.ч.)' },
      { infinitive: 'Ir', form: 'vaya, vayas, vaya, vayamos, vayáis, vayan' },
      { infinitive: 'Ser', form: 'sea, seas, sea, seamos, seáis, sean' },
      { infinitive: 'Haber', form: 'haya, hayas, haya, hayamos, hayáis, hayan', note: 'нужно и для прошедшего!' },
      { infinitive: 'Estar', form: 'esté, estés, esté, estemos, estéis, estén', note: 'ударения на конечном -é' },
      { infinitive: 'Saber', form: 'sepa, sepas, sepa, sepamos, sepáis, sepan' },
    ],
    triggers: [
      'espero que / quiero que / prefiero que',
      'recomiendo que / pido que / aconsejo que',
      'es importante que / es necesario que',
      'no creo que / dudo que / no pienso que',
      'para que / antes de que / sin que',
      'cuando + будущее действие',
      'ojalá + Subjuntivo',
    ],
    traps: [
      {
        notSubj: 'habla / revisa / viaja',
        subj: 'hable / revise / viaje',
        why: 'У глаголов на -AR окончание -a — это обычное Presente de Indicativo; Subjuntivo имеет -e.',
      },
      {
        notSubj: 'come / vive / vuelve',
        subj: 'coma / viva / vuelva',
        why: 'У глаголов на -ER/-IR окончание -e — это обычное Presente de Indicativo; Subjuntivo имеет -a.',
      },
      {
        notSubj: 'tiene / hace / sabe / es',
        subj: 'tenga / haga / sepa / sea',
        why: 'В Subjuntivo меняется основа или весь корень.',
      },
    ],
  },

  pasado: {
    id: 'pasado',
    title: 'Теория · Прошедшие времена Subjuntivo (Imperfecto, Perfecto, Pluscuamperfecto)',
    summary:
      'В прошедшем времени у Subjuntivo есть три формы. Самая частая на экзамене — Imperfecto de Subjuntivo с узнаваемыми «хвостами» -RA или -SE. Обе формы (-ra и -se) полностью равноправны!',
    quickRule:
      'Золотое правило Imperfecto de Subjuntivo: возьми форму ELLOS в Pretérito Indefinido (hablaron, tuvieron, fueron, hicieron), убери -ron и приклей -ra / -se.',
    tables: [
      {
        title: '1. Pretérito Imperfecto de Subjuntivo (-RA и -SE)',
        columns: ['Инфинитив', 'Ellos (Indefinido)', 'Основа (без -ron)', 'Формы на -RA / -SE'],
        rows: [
          ['hablar (-AR)', 'hablaron', 'habla-', 'hablara, hablaras, hablara, habláramos, hablarais, hablaran / hablase...'],
          ['comer (-ER)', 'comieron', 'comie-', 'comiera, comieras, comiera, comiéramos, comierais, comieran / comiese...'],
          ['vivir (-IR)', 'vivieron', 'vivie-', 'viviera, vivieras, viviera, viviéramos, vivierais, vivieran / viviese...'],
          ['tener', 'tuvieron', 'tuvie-', 'tuviera / tuviese, tuvieras / tuvieses...'],
          ['ser / ir', 'fueron', 'fue-', 'fuera / fuese, fueras / fueses, fuéramos / fuésemos...'],
          ['hacer', 'hicieron', 'hicie-', 'hiciera / hiciese...'],
          ['poder', 'pudieron', 'pudie-', 'pudiera / pudiese...'],
          ['saber', 'supieron', 'supie-', 'supiera / supiese...'],
          ['estar', 'estuvieron', 'estuvie-', 'estuviera / estuviese...'],
          ['dar / decir', 'dieron / dijeron', 'die- / dije-', 'diera / diese · dijera / dijese'],
        ],
      },
      {
        title: '2. Составные прошедшие времена Subjuntivo (глагол haber + participio)',
        columns: ['Время', 'Формула', 'Примеры'],
        rows: [
          [
            'Pretérito Perfecto de Subjuntivo',
            'haya / hayas / haya / hayamos / hayáis / hayan + -ado/-ido',
            'haya llegado, haya dejado, hayas visto, hayan hecho',
          ],
          [
            'Pretérito Pluscuamperfecto de Subjuntivo',
            'hubiera (hubiese) / hubieras / hubiéramos / hubieran + -ado/-ido',
            'hubiera sabido, hubiéramos llegado, hubiese dicho',
          ],
        ],
      },
    ],
    triggers: [
      'quería que / pidió que / esperaba que (главный глагол в прошлом)',
      'como si + Imperfecto / Pluscuamperfecto de Subjuntivo',
      'si + Imperfecto / Pluscuamperfecto (условные предложения 2 и 3 типа)',
      'me alegra que + haya + participio (результат к настоящему)',
      'ojalá + -ra/-se (мечта о маловероятном)',
    ],
    traps: [
      {
        notSubj: 'hablaba / trabajaba / estaba',
        subj: 'hablara / trabajara / estuviera',
        why: 'Окончание -aba — это Imperfecto de Indicativo, а НЕ Subjuntivo!',
      },
      {
        notSubj: 'hablaría / sería / tendría / habríamos',
        subj: 'hablara / fuera / tuviera / hubiéramos',
        why: 'Окончание -ría — это Condicional (условное наклонение), а НЕ Subjuntivo!',
      },
      {
        notSubj: 'ha llegado / había sabido',
        subj: 'haya llegado / hubiera sabido',
        why: 'В Indicativo вспомогательный глагол ha / había, а в Subjuntivo — haya / hubiera (hubiese).',
      },
      {
        notSubj: 'habló / tuvo / fue / entraron',
        subj: 'hablara / tuviera / fuera / entraran',
        why: 'Прошедшее Indefinido (-ó, -ieron) — это Indicativo; у Subjuntivo всегда -ra или -se.',
      },
    ],
  },

  futuro: {
    id: 'futuro',
    title: 'Теория · Futuro de Subjuntivo (Будущее время Subjuntivo)',
    summary:
      'Futuro de Subjuntivo редко звучит в бытовой речи, но регулярно попадается на экзаменах, в законах, официальных правилах, договорах и испанских пословицах («Adonde fueres, haz lo que vieres»).',
    quickRule:
      'То же самое золотое правило от ELLOS в Pretérito Indefinido! Убери -ron и добавь -re, -res, -re, -remos, -reis, -ren (обрати внимание: БЕЗ ударения на конце!).',
    tables: [
      {
        title: '1. Futuro Simple de Subjuntivo (-RE)',
        columns: ['Инфинитив', 'Ellos (Indefinido)', 'Основа', 'Futuro de Subjuntivo'],
        rows: [
          ['hablar (-AR)', 'hablaron', 'habla-', 'hablare, hablares, hablare, habláremos, hablareis, hablaren'],
          ['comer (-ER)', 'comieron', 'comie-', 'comiere, comieres, comiere, comiéremos, comiereis, comieren'],
          ['vivir (-IR)', 'vivieron', 'vivie-', 'viviere, vivieres, viviere, viviéremos, viviereis, vivieren'],
          ['ser / ir', 'fueron', 'fue-', 'fuere, fueres, fuere, fuéremos, fuereis, fueren'],
          ['tener', 'tuvieron', 'tuvie-', 'tuviere, tuvieres, tuviere, tuviéremos, tuviereis, tuvieren'],
          ['haber', 'hubieron', 'hubie-', 'hubiere, hubieres, hubiere, hubiéremos, hubiereis, hubieren'],
          ['hacer', 'hicieron', 'hicie-', 'hiciere, hicieres, hiciere, hiciéremos, hiciereis, hicieren'],
          ['poder / venir / decir', 'pudieron / vinieron / dijeron', 'pudie- / vinie- / dije-', 'pudiere · viniere · dijere'],
        ],
      },
      {
        title: '2. Futuro Perfecto de Subjuntivo',
        columns: ['Формула', 'Примеры'],
        rows: [
          [
            'hubiere / hubieres / hubiere / hubiéremos / hubiereis / hubieren + participio',
            'hubiere copiado, hubiere terminado, hubieren llegado',
          ],
        ],
      },
    ],
    triggers: [
      'si + Futuro de Subjuntivo (в правилах и законах: si hubiere dudas, si alguien no cumpliere)',
      'quien / el que / todo el que + -re (quien deseare participar)',
      'пословицы и устойчивые формулы: Adonde fueres, haz lo que vieres; sea lo que fuere',
    ],
    traps: [
      {
        notSubj: 'hablaré / comeré / viviré (с ударением!)',
        subj: 'hablare / comiere / viviere (без ударения!)',
        why: 'Ударение на -é — это обычное будущее Futuro de Indicativo (я поговорю). Без ударения -re — Futuro de Subjuntivo!',
      },
      {
        notSubj: 'será / tendrá / habrá / decidirá',
        subj: 'fuere / tuviere / hubiere / decidiere',
        why: 'Окончания -rá / -rán — это Futuro de Indicativo, НЕ Subjuntivo.',
      },
      {
        notSubj: 'hablar / tener / cumplir',
        subj: 'hablare / tuviere / cumpliere',
        why: 'Инфинитив оканчивается на -r, а Futuro de Subjuntivo — на -re / -res / -ren.',
      },
    ],
  },

  mix: {
    id: 'mix',
    title: 'Сводная шпаргалка · Все виды Subjuntivo на одном экране',
    summary:
      'Быстрая проверка перед экзаменом: сравни все 5 форм Subjuntivo на четырёх опорных глаголах и помни главные «ложные друзья» из Indicativo и Condicional.',
    quickRule:
      'Увидел «поменявшуюся гласную» (-e у -AR / -a у -ER,-IR), суффикс -ra/-se, -re без ударения или вспомогательные haya / hubiera / hubiere — это Subjuntivo!',
    tables: [
      {
        title: 'Все 5 форм Subjuntivo рядом',
        columns: ['Время Subjuntivo', 'hablar', 'comer', 'tener', 'ser / ir'],
        rows: [
          ['Presente', 'hable / hablen', 'coma / coman', 'tenga / tengan', 'sea · vaya'],
          ['Imperfecto (-ra / -se)', 'hablara / hablase', 'comiera / comiese', 'tuviera / tuviese', 'fuera / fuese'],
          ['Pretérito Perfecto', 'haya hablado', 'haya comido', 'haya tenido', 'haya sido / ido'],
          ['Pluscuamperfecto', 'hubiera hablado', 'hubiera comido', 'hubiera tenido', 'hubiera sido / ido'],
          ['Futuro (-re)', 'hablare / hablaren', 'comiere / comieren', 'tuviere / tuvieren', 'fuere / fueren'],
        ],
      },
    ],
    triggers: [
      'глагол желания/совета/сомнения + que',
      'para que / antes de que / sin que / aunque',
      'ojalá / como si / si + -ra,-se,-re',
      'haya / hubiera / hubiese / hubiere + participio',
    ],
    traps: [
      {
        notSubj: 'hablará (ударение на á)',
        subj: 'hablara (без ударения)',
        why: 'hablará = Futuro de Indicativo (он скажет); hablara = Imperfecto de Subjuntivo.',
      },
      {
        notSubj: 'hablaré (ударение на é)',
        subj: 'hablare (без ударения)',
        why: 'hablaré = Futuro de Indicativo (я скажу); hablare = Futuro de Subjuntivo.',
      },
      {
        notSubj: 'comería / tendría / sería',
        subj: 'comiera / tuviera / fuera',
        why: 'Все формы на -ría — это Condicional, а не Subjuntivo.',
      },
      {
        notSubj: 'era / iba / sabía / trabajaba',
        subj: 'sea, fuera / vaya / sepa, supiera / trabajara',
        why: 'Окончания -aba/-ía и формы era, iba — это Imperfecto de Indicativo.',
      },
    ],
  },
};

export const SUBJUNTIVO_TEXTS: Record<SubjuntivoStageId, SubjuntivoTextExercise> = {
  presente: {
    id: 'presente',
    stepNumber: 1,
    title: 'Текст 1 · Найди Presente de Subjuntivo',
    subtitle:
      'Нажимайте в тексте на все слова в Presente de Subjuntivo, чтобы подчеркнуть их, как на экзамене, затем нажмите «Проверить текст».',
    difficultyLabel: 'Этап 1 · Самый простой',
    paragraphs: [
      {
        id: 1,
        es: 'Mi amiga Clara viaja mañana a Madrid y espero que tenga un vuelo tranquilo. Ella siempre prepara la maleta con tiempo, pero yo prefiero que revise su pasaporte esta noche. Es muy importante que no olvide el cargador ni el mapa de la ciudad.',
        ru: 'Моя подруга Клара завтра едет в Мадрид, и я надеюсь, что у неё будет спокойный перелёт. Она всегда собирает чемодан заранее, но я предпочитаю, чтобы она проверила паспорт сегодня вечером. Очень важно, чтобы она не забыла зарядку и карту города.',
        targets: [
          {
            phrase: 'tenga',
            infinitive: 'tener',
            tense: 'Presente de Subjuntivo',
            trigger: 'espero que',
            noteRu: 'От формы yo «tengo» → основа teng- + окончание -a.',
          },
          {
            phrase: 'revise',
            infinitive: 'revisar',
            tense: 'Presente de Subjuntivo',
            trigger: 'prefiero que',
            noteRu: 'Глагол на -AR (revisar) меняет гласную на -e → revise.',
          },
          {
            phrase: 'olvide',
            infinitive: 'olvidar',
            tense: 'Presente de Subjuntivo',
            trigger: 'Es muy importante que',
            noteRu: 'Глагол на -AR (olvidar) в Subjuntivo получает -e → olvide.',
          },
        ],
        trapHints: [
          { word: 'viaja', noteRu: 'Presente de Indicativo (глагол на -AR с обычным -a; в Subjuntivo было бы viaje).' },
          { word: 'espero', noteRu: 'Presente de Indicativo — это главный глагол-триггер, а Subjuntivo идёт после «que».' },
          { word: 'prepara', noteRu: 'Presente de Indicativo (обычный факт; в Subjuntivo было бы prepare).' },
          { word: 'prefiero', noteRu: 'Presente de Indicativo — главный глагол желания перед «que».' },
          { word: 'Es', noteRu: 'Presente de Indicativo от ser (в Subjuntivo было бы sea).' },
        ],
      },
      {
        id: 2,
        es: 'Su hermano dice que Madrid es una ciudad increíble y le recomienda que visite el Museo del Prado. También quiere que ella pruebe los churros con chocolate y que conozca el Parque del Retiro. Cuando llegue al hotel, ella me escribirá un mensaje para que yo sepa que todo está bien.',
        ru: 'Её брат говорит, что Мадрид — невероятный город, и советует ей посетить музей Прадо. Он также хочет, чтобы она попробовала чуррос с шоколадом и познакомилась с парком Ретиро. Когда она приедет в отель, она напишет мне сообщение, чтобы я знала, что всё хорошо.',
        targets: [
          {
            phrase: 'visite',
            infinitive: 'visitar',
            tense: 'Presente de Subjuntivo',
            trigger: 'recomienda que',
            noteRu: 'Глагол на -AR (visitar) → гласная меняется на -e (visite).',
          },
          {
            phrase: 'pruebe',
            infinitive: 'probar',
            tense: 'Presente de Subjuntivo',
            trigger: 'quiere que',
            noteRu: 'Глагол probar (o→ue) в Subjuntivo имеет окончание -e → pruebe.',
          },
          {
            phrase: 'conozca',
            infinitive: 'conocer',
            tense: 'Presente de Subjuntivo',
            trigger: 'quiere que',
            noteRu: 'От yo «conozco» → основа conozc- + -a → conozca.',
          },
          {
            phrase: 'llegue',
            infinitive: 'llegar',
            tense: 'Presente de Subjuntivo',
            trigger: 'Cuando (+ будущее)',
            noteRu: 'Глагол на -gar меняет g→gu перед -e → llegue.',
          },
          {
            phrase: 'sepa',
            infinitive: 'saber',
            tense: 'Presente de Subjuntivo',
            trigger: 'para que',
            noteRu: 'Исключение (DISHES): saber → sepa.',
          },
        ],
        trapHints: [
          { word: 'dice', noteRu: 'Presente de Indicativo от decir (в Subjuntivo было бы diga).' },
          { word: 'es', noteRu: 'Presente de Indicativo от ser (в Subjuntivo было бы sea).' },
          { word: 'recomienda', noteRu: 'Presente de Indicativo — глагол-триггер, Subjuntivo идёт после него.' },
          { word: 'quiere', noteRu: 'Presente de Indicativo от querer (в Subjuntivo было бы quiera).' },
          { word: 'escribirá', noteRu: 'Futuro de Indicativo (ударение на -á), а не Subjuntivo.' },
          { word: 'está', noteRu: 'Presente de Indicativo (утверждение факта; в Subjuntivo было бы esté).' },
        ],
      },
      {
        id: 3,
        es: 'Ojalá haga buen tiempo durante toda la semana y los días sean soleados. No creo que Clara vuelva cansada; al contrario, seguro que regresa feliz.',
        ru: 'Хоть бы всю неделю стояла хорошая погода и дни были солнечными. Не думаю, что Клара вернётся уставшей; наоборот, наверняка она вернётся счастливой.',
        targets: [
          {
            phrase: 'haga',
            infinitive: 'hacer',
            tense: 'Presente de Subjuntivo',
            trigger: 'Ojalá',
            noteRu: 'От yo «hago» → основа hag- + -a → haga.',
          },
          {
            phrase: 'sean',
            infinitive: 'ser',
            tense: 'Presente de Subjuntivo',
            trigger: 'Ojalá',
            noteRu: 'Исключение (DISHES): ser → sean (3 л. мн.ч.).',
          },
          {
            phrase: 'vuelva',
            infinitive: 'volver',
            tense: 'Presente de Subjuntivo',
            trigger: 'No creo que',
            noteRu: 'Глагол на -ER (volver, o→ue) меняет гласную на -a → vuelva.',
          },
        ],
        trapHints: [
          { word: 'creo', noteRu: 'Presente de Indicativo («No creo que» запускает Subjuntivo для следующего глагола).' },
          { word: 'regresa', noteRu: 'Presente de Indicativo после «seguro que» (уверенность = Indicativo).' },
        ],
      },
    ],
  },

  pasado: {
    id: 'pasado',
    stepNumber: 2,
    title: 'Текст 2 · Найди прошедшие формы Subjuntivo',
    subtitle:
      'Найдите в тексте все формы Imperfecto de Subjuntivo (-ra / -se), Pretérito Perfecto (haya + причастие) и Pluscuamperfecto (hubiera + причастие). Не попадитесь на ловушки Imperfecto de Indicativo и Condicional!',
    difficultyLabel: 'Этап 2 · Средняя сложность',
    paragraphs: [
      {
        id: 1,
        es: 'El verano pasado yo trabajaba en una pequeña librería de Valencia. Mi jefa quería que yo hablara con todos los clientes y que aprendiera los nombres de los autores españoles. Aunque la tienda era antigua, parecía como si tuviera una magia especial.',
        ru: 'Прошлым летом я работала в маленьком книжном магазине в Валенсии. Моя начальница хотела, чтобы я разговаривала со всеми покупателями и выучила имена испанских авторов. Хотя магазин был старым, казалось, будто в нём была особая магия.',
        targets: [
          {
            phrase: 'hablara',
            infinitive: 'hablar',
            tense: 'Imperfecto de Subjuntivo (-ra)',
            trigger: 'quería que',
            noteRu: 'От hablaron → убираем -ron, добавляем -ra → hablara.',
          },
          {
            phrase: 'aprendiera',
            infinitive: 'aprender',
            tense: 'Imperfecto de Subjuntivo (-ra)',
            trigger: 'quería que',
            noteRu: 'От aprendieron → aprendie- + -ra → aprendiera.',
          },
          {
            phrase: 'tuviera',
            infinitive: 'tener',
            tense: 'Imperfecto de Subjuntivo (-ra)',
            trigger: 'como si',
            noteRu: 'После «como si» всегда прошедший Subjuntivo: tuvieron → tuviera.',
          },
        ],
        trapHints: [
          { word: 'trabajaba', noteRu: 'Ловушка! Окончание -aba — это Imperfecto de Indicativo, НЕ Subjuntivo.' },
          { word: 'quería', noteRu: 'Imperfecto de Indicativo (-ía) — главный глагол перед «que».' },
          { word: 'era', noteRu: 'Imperfecto de Indicativo от ser (в Subjuntivo было бы fuera / fuese).' },
          { word: 'parecía', noteRu: 'Imperfecto de Indicativo (-ía), а не Subjuntivo.' },
        ],
      },
      {
        id: 2,
        es: 'Un día entró un escritor famoso y nadie sabía quién era. Mi compañera me pidió que buscase su último libro y que le diese una silla cómoda. Si nosotros hubiéramos sabido que venía, habríamos preparado una presentación.',
        ru: 'Однажды зашёл известный писатель, и никто не знал, кто это. Коллега попросила меня найти его последнюю книгу и дать ему удобный стул. Если бы мы знали, что он придёт, мы бы подготовили презентацию.',
        targets: [
          {
            phrase: 'buscase',
            infinitive: 'buscar',
            tense: 'Imperfecto de Subjuntivo (-se)',
            trigger: 'pidió que',
            noteRu: 'Вариант на -se: buscaron → busca- + -se → buscase.',
          },
          {
            phrase: 'diese',
            infinitive: 'dar',
            tense: 'Imperfecto de Subjuntivo (-se)',
            trigger: 'pidió que',
            noteRu: 'От dieron → die- + -se → diese (равноправно с diera).',
          },
          {
            phrase: 'hubiéramos sabido',
            infinitive: 'saber',
            tense: 'Pluscuamperfecto de Subjuntivo',
            trigger: 'Si (+ нереальное условие в прошлом)',
            noteRu: 'Составная форма: hubiéramos + participio (sabido).',
          },
        ],
        trapHints: [
          { word: 'entró', noteRu: 'Pretérito Indefinido (Indicativo) — обычное завершённое действие.' },
          { word: 'sabía', noteRu: 'Imperfecto de Indicativo (-ía), НЕ Subjuntivo.' },
          { word: 'pidió', noteRu: 'Pretérito Indefinido (Indicativo) — глагол-триггер.' },
          { word: 'venía', noteRu: 'Imperfecto de Indicativo (-ía) от venir.' },
          { word: 'habríamos', noteRu: 'Ловушка! Окончание -ríamos — это Condicional Compuesto, НЕ Subjuntivo.' },
        ],
      },
      {
        id: 3,
        es: 'Ahora recuerdo ese verano con mucho cariño y me alegra que aquella experiencia haya dejado tan buenos amigos. Ojalá algún día pudiera volver allí, porque sería maravilloso ver a todos otra vez.',
        ru: 'Сейчас я вспоминаю то лето с большой теплотой и радуюсь, что тот опыт оставил таких хороших друзей. Хоть бы однажды я смогла туда вернуться, потому что было бы чудесно снова всех увидеть.',
        targets: [
          {
            phrase: 'haya dejado',
            infinitive: 'dejar',
            tense: 'Pretérito Perfecto de Subjuntivo',
            trigger: 'me alegra que',
            noteRu: 'Составная форма: haya (Subjuntivo от haber) + participio (dejado).',
          },
          {
            phrase: 'pudiera',
            infinitive: 'poder',
            tense: 'Imperfecto de Subjuntivo (-ra)',
            trigger: 'Ojalá',
            noteRu: 'От pudieron → pudie- + -ra → pudiera.',
          },
        ],
        trapHints: [
          { word: 'recuerdo', noteRu: 'Presente de Indicativo от recordar.' },
          { word: 'alegra', noteRu: 'Presente de Indicativo — глагол-триггер эмоции.' },
          { word: 'sería', noteRu: 'Ловушка! Окончание -ía (sería) — это Condicional Simple, НЕ Subjuntivo!' },
        ],
      },
    ],
  },

  futuro: {
    id: 'futuro',
    stepNumber: 3,
    title: 'Текст 3 · Найди Futuro de Subjuntivo',
    subtitle:
      'В официальных правилах и пословицах спрятаны формы Futuro de Subjuntivo (окончание -re без ударения и hubiere + причастие). Отличите их от Futuro de Indicativo (-rá / -ré)!',
    difficultyLabel: 'Этап 3 · Продвинутый уровень',
    paragraphs: [
      {
        id: 1,
        es: 'En el reglamento del concurso literario aparecen normas muy antiguas. El texto dice: «Quien deseare participar en el certamen deberá enviar su relato antes del lunes. Si algún autor tuviere dudas sobre las reglas, el jurado responderá por correo».',
        ru: 'В регламенте литературного конкурса встречаются очень старые нормы. В тексте говорится: «Тот, кто пожелает участвовать в конкурсе, должен будет отправить свой рассказ до понедельника. Если у какого-нибудь автора возникнут сомнения насчёт правил, жюри ответит по почте».',
        targets: [
          {
            phrase: 'deseare',
            infinitive: 'desear',
            tense: 'Futuro Simple de Subjuntivo',
            trigger: 'Quien (+ правило)',
            noteRu: 'От desearon → desea- + -re → deseare (без ударения!).',
          },
          {
            phrase: 'tuviere',
            infinitive: 'tener',
            tense: 'Futuro Simple de Subjuntivo',
            trigger: 'Si (+ официальное условие)',
            noteRu: 'От tuvieron → tuvie- + -re → tuviere.',
          },
        ],
        trapHints: [
          { word: 'aparecen', noteRu: 'Presente de Indicativo от aparecer.' },
          { word: 'participar', noteRu: 'Инфинитив (-ar), а не Futuro de Subjuntivo.' },
          { word: 'deberá', noteRu: 'Ловушка! Окончание -rá с ударением — это Futuro de Indicativo.' },
          { word: 'responderá', noteRu: 'Ловушка! Окончание -rá с ударением — это Futuro de Indicativo.' },
        ],
      },
      {
        id: 2,
        es: 'También se indica que todo participante que entregare un texto original recibirá un certificado oficial. Si alguien no cumpliere con el límite de páginas o hubiere copiado una obra ajena, su relato quedará fuera del concurso.',
        ru: 'Также указывается, что каждый участник, который сдаст оригинальный текст, получит официальный сертификат. Если кто-то не соблюдёт ограничение по страницам или скопирует чужое произведение, его рассказ окажется вне конкурса.',
        targets: [
          {
            phrase: 'entregare',
            infinitive: 'entregar',
            tense: 'Futuro Simple de Subjuntivo',
            trigger: 'todo participante que',
            noteRu: 'От entregaron → entrega- + -re → entregare.',
          },
          {
            phrase: 'cumpliere',
            infinitive: 'cumplir',
            tense: 'Futuro Simple de Subjuntivo',
            trigger: 'Si',
            noteRu: 'От cumplieron → cumplie- + -re → cumpliere.',
          },
          {
            phrase: 'hubiere copiado',
            infinitive: 'copiar',
            tense: 'Futuro Perfecto de Subjuntivo',
            trigger: 'Si',
            noteRu: 'Составная форма: hubiere (Futuro de Subjuntivo от haber) + participio (copiado).',
          },
        ],
        trapHints: [
          { word: 'indica', noteRu: 'Presente de Indicativo от indicar.' },
          { word: 'recibirá', noteRu: 'Futuro de Indicativo (окончание -rá с ударением), НЕ Subjuntivo.' },
          { word: 'quedará', noteRu: 'Futuro de Indicativo (окончание -rá с ударением), НЕ Subjuntivo.' },
        ],
      },
      {
        id: 3,
        es: 'En español también existen refranes famosos con este tiempo verbal: «Adonde fueres, haz lo que vieres». Además, en los contratos antiguos aparece la fórmula: «Si hubiere algún cambio, el tribunal decidirá lo que fuere necesario».',
        ru: 'В испанском также существуют известные пословицы с этим временем: «Куда бы ты ни пошёл, делай то, что увидишь» (в чужой монастырь со своим уставом не ходят). Кроме того, в старых договорах встречается формула: «Если произойдёт какое-либо изменение, суд решит то, что будет необходимо».',
        targets: [
          {
            phrase: 'fueres',
            infinitive: 'ir',
            tense: 'Futuro Simple de Subjuntivo',
            trigger: 'Adonde (пословица)',
            noteRu: 'От fueron → fue- + -res → fueres (2 л. ед.ч.).',
          },
          {
            phrase: 'vieres',
            infinitive: 'ver',
            tense: 'Futuro Simple de Subjuntivo',
            trigger: 'lo que (пословица)',
            noteRu: 'От vieron → vie- + -res → vieres (2 л. ед.ч.).',
          },
          {
            phrase: 'hubiere',
            infinitive: 'haber',
            tense: 'Futuro Simple de Subjuntivo',
            trigger: 'Si (юридическая формула)',
            noteRu: 'От hubieron → hubie- + -re → hubiere (безличная форма «если будет»).',
          },
          {
            phrase: 'fuere',
            infinitive: 'ser',
            tense: 'Futuro Simple de Subjuntivo',
            trigger: 'lo que',
            noteRu: 'От fueron → fue- + -re → fuere.',
          },
        ],
        trapHints: [
          { word: 'existen', noteRu: 'Presente de Indicativo от existir.' },
          { word: 'haz', noteRu: 'Ловушка! Это Imperativo afirmativo (повелительное наклонение от hacer), а не Subjuntivo.' },
          { word: 'decidirá', noteRu: 'Futuro de Indicativo (-rá с ударением), а не Subjuntivo.' },
        ],
      },
    ],
  },

  mix: {
    id: 'mix',
    stepNumber: 4,
    title: 'Текст 4 · Экзаменационный микс (все виды Subjuntivo)',
    subtitle:
      'Здесь перемешаны Presente, Imperfecto (-ra / -se), Pretérito Perfecto, Pluscuamperfecto и Futuro de Subjuntivo — прямо рядом с ловушками Indicativo и Condicional. Подчеркните все формы Subjuntivo!',
    difficultyLabel: 'Этап 4 · Экзаменационная проверка',
    paragraphs: [
      {
        id: 1,
        es: 'Cuando pienso en mi futuro, espero que la vida me traiga nuevos proyectos y que nunca me falte la curiosidad. Mi abuelo siempre decía que el mundo cambia muy rápido, pero quería que yo mantuviera la calma ante cualquier problema.',
        ru: 'Когда я думаю о своём будущем, я надеюсь, что жизнь принесёт мне новые проекты и что мне никогда не будет не хватать любопытства. Мой дедушка всегда говорил, что мир меняется очень быстро, но хотел, чтобы я сохраняла спокойствие перед любой проблемой.',
        targets: [
          {
            phrase: 'traiga',
            infinitive: 'traer',
            tense: 'Presente de Subjuntivo',
            trigger: 'espero que',
            noteRu: 'От yo «traigo» → traig- + -a → traiga.',
          },
          {
            phrase: 'falte',
            infinitive: 'faltar',
            tense: 'Presente de Subjuntivo',
            trigger: 'espero que',
            noteRu: 'Глагол на -AR (faltar) меняет гласную на -e → falte.',
          },
          {
            phrase: 'mantuviera',
            infinitive: 'mantener',
            tense: 'Imperfecto de Subjuntivo (-ra)',
            trigger: 'quería que',
            noteRu: 'От mantuvieron → mantuvie- + -ra → mantuviera.',
          },
        ],
        trapHints: [
          { word: 'pienso', noteRu: 'Presente de Indicativo («cuando» здесь означает регулярное действие в настоящем).' },
          { word: 'decía', noteRu: 'Imperfecto de Indicativo (-ía), НЕ Subjuntivo.' },
          { word: 'cambia', noteRu: 'Presente de Indicativo — обычный факт.' },
          { word: 'quería', noteRu: 'Imperfecto de Indicativo (-ía) — глагол-триггер.' },
        ],
      },
      {
        id: 2,
        es: 'El año pasado dudaba de mi nivel de español y no creía que pudiese aprobar el examen oral. Si hubiera dejado de estudiar en noviembre, hoy no hablaría con tanta seguridad. Me alegra muchísimo que mi esfuerzo haya valido la pena.',
        ru: 'В прошлом году я сомневалась в своём уровне испанского и не верила, что смогу сдать устный экзамен. Если бы я бросила учиться в ноябре, сегодня я бы не говорила с такой уверенностью. Я очень рада, что мои усилия стоили того.',
        targets: [
          {
            phrase: 'pudiese',
            infinitive: 'poder',
            tense: 'Imperfecto de Subjuntivo (-se)',
            trigger: 'no creía que',
            noteRu: 'От pudieron → pudie- + -se → pudiese.',
          },
          {
            phrase: 'hubiera dejado',
            infinitive: 'dejar',
            tense: 'Pluscuamperfecto de Subjuntivo',
            trigger: 'Si (+ нереальное прошлое)',
            noteRu: 'Составная форма: hubiera + participio (dejado).',
          },
          {
            phrase: 'haya valido',
            infinitive: 'valer',
            tense: 'Pretérito Perfecto de Subjuntivo',
            trigger: 'Me alegra que',
            noteRu: 'Составная форма: haya + participio (valido).',
          },
        ],
        trapHints: [
          { word: 'dudaba', noteRu: 'Imperfecto de Indicativo (-aba), НЕ Subjuntivo.' },
          { word: 'creía', noteRu: 'Imperfecto de Indicativo (-ía), НЕ Subjuntivo.' },
          { word: 'hablaría', noteRu: 'Ловушка! Окончание -ría — это Condicional Simple, НЕ Subjuntivo!' },
          { word: 'alegra', noteRu: 'Presente de Indicativo — главный глагол.' },
        ],
      },
      {
        id: 3,
        es: 'Ahora sé que el camino será largo y tendrá momentos difíciles. Sin embargo, si hubiere obstáculos nuevos o si viniere una prueba más dura, buscaré una solución. Solo pido que tengamos salud y que el próximo año sea aún mejor.',
        ru: 'Теперь я знаю, что путь будет долгим и в нём будут трудные моменты. Однако, если появятся новые препятствия или придёт более тяжёлое испытание, я найду решение. Я прошу лишь о том, чтобы у нас было здоровье и чтобы следующий год стал ещё лучше.',
        targets: [
          {
            phrase: 'hubiere',
            infinitive: 'haber',
            tense: 'Futuro Simple de Subjuntivo',
            trigger: 'si',
            noteRu: 'От hubieron → hubie- + -re → hubiere.',
          },
          {
            phrase: 'viniere',
            infinitive: 'venir',
            tense: 'Futuro Simple de Subjuntivo',
            trigger: 'si',
            noteRu: 'От vinieron → vinie- + -re → viniere.',
          },
          {
            phrase: 'tengamos',
            infinitive: 'tener',
            tense: 'Presente de Subjuntivo',
            trigger: 'pido que',
            noteRu: 'От yo «tengo» → teng- + -amos → tengamos.',
          },
          {
            phrase: 'sea',
            infinitive: 'ser',
            tense: 'Presente de Subjuntivo',
            trigger: 'pido que',
            noteRu: 'Исключение (DISHES): ser → sea.',
          },
        ],
        trapHints: [
          { word: 'sé', noteRu: 'Presente de Indicativo от saber (в Subjuntivo было бы sepa).' },
          { word: 'será', noteRu: 'Futuro de Indicativo (-rá с ударением), НЕ Subjuntivo.' },
          { word: 'tendrá', noteRu: 'Futuro de Indicativo (-rá с ударением), НЕ Subjuntivo.' },
          { word: 'buscaré', noteRu: 'Ловушка! Окончание -ré с ударением — Futuro de Indicativo, НЕ Futuro de Subjuntivo.' },
          { word: 'pido', noteRu: 'Presente de Indicativo — главный глагол просьбы.' },
        ],
      },
    ],
  },
};

export const SUBJUNTIVO_CARD_DECKS: Record<SubjuntivoStageId, VerbComparisonDeck> = {
  presente: {
    id: 'presente',
    levelNumber: 1,
    title: 'Карточки · Уровень 1: Presente de Subjuntivo или нет?',
    subtitle:
      'Сравните две похожие формы и выберите карточку с Subjuntivo. От простых правильных глаголов к неправильным основам.',
    difficultyLabel: 'Уровень 1 · Базовый',
    pairs: [
      {
        id: 'sp-1',
        subjuntivo: 'hable',
        distractor: 'habla',
        infinitive: 'hablar (-AR)',
        subjTense: 'Presente de Subjuntivo',
        distractorTense: 'Presente de Indicativo',
        explanationRu: 'Глагол на -AR меняет гласную на -e: hable — Subjuntivo, а habla — Indicativo.',
        difficulty: 'Базовый',
      },
      {
        id: 'sp-2',
        subjuntivo: 'coma',
        distractor: 'come',
        infinitive: 'comer (-ER)',
        subjTense: 'Presente de Subjuntivo',
        distractorTense: 'Presente de Indicativo',
        explanationRu: 'Глагол на -ER меняет гласную на -a: coma — Subjuntivo, а come — Indicativo.',
        difficulty: 'Базовый',
      },
      {
        id: 'sp-3',
        subjuntivo: 'vivan',
        distractor: 'viven',
        infinitive: 'vivir (-IR)',
        subjTense: 'Presente de Subjuntivo',
        distractorTense: 'Presente de Indicativo',
        explanationRu: 'У глаголов на -IR в Subjuntivo появляется -a: vivan, а viven — обычное настоящее.',
        difficulty: 'Базовый',
      },
      {
        id: 'sp-4',
        subjuntivo: 'trabajes',
        distractor: 'trabajas',
        infinitive: 'trabajar (-AR)',
        subjTense: 'Presente de Subjuntivo',
        distractorTense: 'Presente de Indicativo',
        explanationRu: 'Trabajar (-AR) в Subjuntivo получает -es (trabajes), а -as — это Indicativo.',
        difficulty: 'Базовый',
      },
      {
        id: 'sp-5',
        subjuntivo: 'piense',
        distractor: 'piensa',
        infinitive: 'pensar (e→ie)',
        subjTense: 'Presente de Subjuntivo',
        distractorTense: 'Presente de Indicativo',
        explanationRu: 'Pensar (-AR) сохраняет дифтонг ie и меняет окончание на -e → piense.',
        difficulty: 'Средний',
      },
      {
        id: 'sp-6',
        subjuntivo: 'pueda',
        distractor: 'puede',
        infinitive: 'poder (o→ue)',
        subjTense: 'Presente de Subjuntivo',
        distractorTense: 'Presente de Indicativo',
        explanationRu: 'Poder (-ER) в Subjuntivo получает -a → pueda; puede — это Indicativo.',
        difficulty: 'Средний',
      },
      {
        id: 'sp-7',
        subjuntivo: 'tenga',
        distractor: 'tiene',
        infinitive: 'tener',
        subjTense: 'Presente de Subjuntivo',
        distractorTense: 'Presente de Indicativo',
        explanationRu: 'Основа от yo «tengo» → tenga (Subjuntivo); tiene — Presente de Indicativo.',
        difficulty: 'Средний',
      },
      {
        id: 'sp-8',
        subjuntivo: 'haga',
        distractor: 'hace',
        infinitive: 'hacer',
        subjTense: 'Presente de Subjuntivo',
        distractorTense: 'Presente de Indicativo',
        explanationRu: 'Основа от yo «hago» → haga (Subjuntivo); hace — Presente de Indicativo.',
        difficulty: 'Средний',
      },
      {
        id: 'sp-9',
        subjuntivo: 'diga',
        distractor: 'dice',
        infinitive: 'decir',
        subjTense: 'Presente de Subjuntivo',
        distractorTense: 'Presente de Indicativo',
        explanationRu: 'Основа от yo «digo» → diga (Subjuntivo); dice — Presente de Indicativo.',
        difficulty: 'Сложный',
      },
      {
        id: 'sp-10',
        subjuntivo: 'sepa',
        distractor: 'sabe',
        infinitive: 'saber',
        subjTense: 'Presente de Subjuntivo',
        distractorTense: 'Presente de Indicativo',
        explanationRu: 'Исключение DISHES: saber → sepa (Subjuntivo); sabe — Presente de Indicativo.',
        difficulty: 'Сложный',
      },
      {
        id: 'sp-11',
        subjuntivo: 'vaya',
        distractor: 'va',
        infinitive: 'ir',
        subjTense: 'Presente de Subjuntivo',
        distractorTense: 'Presente de Indicativo',
        explanationRu: 'Исключение DISHES: ir → vaya (Subjuntivo); va — Presente de Indicativo.',
        difficulty: 'Сложный',
      },
      {
        id: 'sp-12',
        subjuntivo: 'sea',
        distractor: 'es',
        infinitive: 'ser',
        subjTense: 'Presente de Subjuntivo',
        distractorTense: 'Presente de Indicativo',
        explanationRu: 'Исключение DISHES: ser → sea (Subjuntivo); es — Presente de Indicativo.',
        difficulty: 'Сложный',
      },
    ],
  },

  pasado: {
    id: 'pasado',
    levelNumber: 2,
    title: 'Карточки · Уровень 2: Прошедший Subjuntivo или другое время?',
    subtitle:
      'Отличите формы прошедшего Subjuntivo (-ra, -se, haya +, hubiera +) от Imperfecto de Indicativo, Indefinido и Condicional.',
    difficultyLabel: 'Уровень 2 · Средний',
    pairs: [
      {
        id: 'spas-1',
        subjuntivo: 'hablara',
        distractor: 'hablaba',
        infinitive: 'hablar',
        subjTense: 'Imperfecto de Subjuntivo (-ra)',
        distractorTense: 'Imperfecto de Indicativo',
        explanationRu: 'hablara (-ra) — Imperfecto de Subjuntivo; hablaba (-aba) — Imperfecto de Indicativo.',
        difficulty: 'Базовый',
      },
      {
        id: 'spas-2',
        subjuntivo: 'comiera',
        distractor: 'comía',
        infinitive: 'comer',
        subjTense: 'Imperfecto de Subjuntivo (-ra)',
        distractorTense: 'Imperfecto de Indicativo',
        explanationRu: 'comiera (-ra) — Subjuntivo; comía (-ía) — Imperfecto de Indicativo.',
        difficulty: 'Базовый',
      },
      {
        id: 'spas-3',
        subjuntivo: 'vivieran',
        distractor: 'vivían',
        infinitive: 'vivir',
        subjTense: 'Imperfecto de Subjuntivo (-ra)',
        distractorTense: 'Imperfecto de Indicativo',
        explanationRu: 'vivieran (-ran) — Subjuntivo; vivían (-ían) — Imperfecto de Indicativo.',
        difficulty: 'Базовый',
      },
      {
        id: 'spas-4',
        subjuntivo: 'estuviera',
        distractor: 'estaba',
        infinitive: 'estar',
        subjTense: 'Imperfecto de Subjuntivo (-ra)',
        distractorTense: 'Imperfecto de Indicativo',
        explanationRu: 'От estuvieron → estuviera (Subjuntivo); estaba — Imperfecto de Indicativo.',
        difficulty: 'Базовый',
      },
      {
        id: 'spas-5',
        subjuntivo: 'hablase',
        distractor: 'hablaría',
        infinitive: 'hablar',
        subjTense: 'Imperfecto de Subjuntivo (-se)',
        distractorTense: 'Condicional Simple',
        explanationRu: 'hablase (-se) — Subjuntivo; hablaría (-ría) — это Condicional, а не Subjuntivo!',
        difficulty: 'Средний',
      },
      {
        id: 'spas-6',
        subjuntivo: 'fuera',
        distractor: 'sería',
        infinitive: 'ser',
        subjTense: 'Imperfecto de Subjuntivo (-ra)',
        distractorTense: 'Condicional Simple',
        explanationRu: 'fuera — Imperfecto de Subjuntivo; sería (-ría) — Condicional Simple.',
        difficulty: 'Средний',
      },
      {
        id: 'spas-7',
        subjuntivo: 'tuviese',
        distractor: 'tendría',
        infinitive: 'tener',
        subjTense: 'Imperfecto de Subjuntivo (-se)',
        distractorTense: 'Condicional Simple',
        explanationRu: 'От tuvieron → tuviese (Subjuntivo); tendría (-ría) — Condicional Simple.',
        difficulty: 'Средний',
      },
      {
        id: 'spas-8',
        subjuntivo: 'tuviera',
        distractor: 'tuvo',
        infinitive: 'tener',
        subjTense: 'Imperfecto de Subjuntivo (-ra)',
        distractorTense: 'Pretérito Indefinido',
        explanationRu: 'tuviera (-ra) — Imperfecto de Subjuntivo; tuvo — Pretérito Indefinido (Indicativo).',
        difficulty: 'Средний',
      },
      {
        id: 'spas-9',
        subjuntivo: 'fuesen',
        distractor: 'fueron',
        infinitive: 'ser / ir',
        subjTense: 'Imperfecto de Subjuntivo (-se)',
        distractorTense: 'Pretérito Indefinido',
        explanationRu: 'fueron — Indefinido; убираем -ron и добавляем -sen → fuesen (Subjuntivo).',
        difficulty: 'Сложный',
      },
      {
        id: 'spas-10',
        subjuntivo: 'haya llegado',
        distractor: 'ha llegado',
        infinitive: 'llegar',
        subjTense: 'Pretérito Perfecto de Subjuntivo',
        distractorTense: 'Pretérito Perfecto de Indicativo',
        explanationRu: 'haya + participio — Subjuntivo; ha + participio — обычный Indicativo.',
        difficulty: 'Сложный',
      },
      {
        id: 'spas-11',
        subjuntivo: 'hubiera visto',
        distractor: 'había visto',
        infinitive: 'ver',
        subjTense: 'Pluscuamperfecto de Subjuntivo',
        distractorTense: 'Pluscuamperfecto de Indicativo',
        explanationRu: 'hubiera + participio — Subjuntivo; había + participio — Indicativo.',
        difficulty: 'Сложный',
      },
      {
        id: 'spas-12',
        subjuntivo: 'dijera',
        distractor: 'diría',
        infinitive: 'decir',
        subjTense: 'Imperfecto de Subjuntivo (-ra)',
        distractorTense: 'Condicional Simple',
        explanationRu: 'От dijeron → dijera (Subjuntivo); diría (-ría) — Condicional Simple.',
        difficulty: 'Сложный',
      },
    ],
  },

  futuro: {
    id: 'futuro',
    levelNumber: 3,
    title: 'Карточки · Уровень 3: Futuro de Subjuntivo или ловушка?',
    subtitle:
      'Смотрите внимательно на ударения и окончания: -re без ударения — это Futuro de Subjuntivo, а -ré / -rá с ударением — Futuro de Indicativo.',
    difficultyLabel: 'Уровень 3 · Продвинутый',
    pairs: [
      {
        id: 'sfut-1',
        subjuntivo: 'hablare',
        distractor: 'hablaré',
        infinitive: 'hablar',
        subjTense: 'Futuro Simple de Subjuntivo',
        distractorTense: 'Futuro Simple de Indicativo',
        explanationRu: 'hablare (БЕЗ ударения) — Futuro de Subjuntivo; hablaré (с ударением на é) — обычное будущее «я скажу».',
        difficulty: 'Базовый',
      },
      {
        id: 'sfut-2',
        subjuntivo: 'fuere',
        distractor: 'será',
        infinitive: 'ser',
        subjTense: 'Futuro Simple de Subjuntivo',
        distractorTense: 'Futuro Simple de Indicativo',
        explanationRu: 'От fueron → fuere (Futuro de Subjuntivo); será — Futuro de Indicativo.',
        difficulty: 'Базовый',
      },
      {
        id: 'sfut-3',
        subjuntivo: 'tuviere',
        distractor: 'tendrá',
        infinitive: 'tener',
        subjTense: 'Futuro Simple de Subjuntivo',
        distractorTense: 'Futuro Simple de Indicativo',
        explanationRu: 'От tuvieron → tuviere (Futuro de Subjuntivo); tendrá — Futuro de Indicativo.',
        difficulty: 'Базовый',
      },
      {
        id: 'sfut-4',
        subjuntivo: 'hubiere',
        distractor: 'habrá',
        infinitive: 'haber',
        subjTense: 'Futuro Simple de Subjuntivo',
        distractorTense: 'Futuro Simple de Indicativo',
        explanationRu: 'От hubieron → hubiere (Futuro de Subjuntivo); habrá — Futuro de Indicativo.',
        difficulty: 'Базовый',
      },
      {
        id: 'sfut-5',
        subjuntivo: 'hiciere',
        distractor: 'hará',
        infinitive: 'hacer',
        subjTense: 'Futuro Simple de Subjuntivo',
        distractorTense: 'Futuro Simple de Indicativo',
        explanationRu: 'От hicieron → hiciere (Futuro de Subjuntivo); hará — Futuro de Indicativo.',
        difficulty: 'Средний',
      },
      {
        id: 'sfut-6',
        subjuntivo: 'comieren',
        distractor: 'comerán',
        infinitive: 'comer',
        subjTense: 'Futuro Simple de Subjuntivo',
        distractorTense: 'Futuro Simple de Indicativo',
        explanationRu: 'comieren (-ren без ударения) — Futuro de Subjuntivo; comerán (-rán) — Futuro de Indicativo.',
        difficulty: 'Средний',
      },
      {
        id: 'sfut-7',
        subjuntivo: 'dijeres',
        distractor: 'dirás',
        infinitive: 'decir',
        subjTense: 'Futuro Simple de Subjuntivo',
        distractorTense: 'Futuro Simple de Indicativo',
        explanationRu: 'От dijeron → dijeres (Futuro de Subjuntivo); dirás — Futuro de Indicativo.',
        difficulty: 'Средний',
      },
      {
        id: 'sfut-8',
        subjuntivo: 'viviéremos',
        distractor: 'viviremos',
        infinitive: 'vivir',
        subjTense: 'Futuro Simple de Subjuntivo',
        distractorTense: 'Futuro Simple de Indicativo',
        explanationRu: 'От vivieron → viviéremos (Futuro de Subjuntivo); viviremos — Futuro de Indicativo.',
        difficulty: 'Сложный',
      },
      {
        id: 'sfut-9',
        subjuntivo: 'pudiere',
        distractor: 'podría',
        infinitive: 'poder',
        subjTense: 'Futuro Simple de Subjuntivo',
        distractorTense: 'Condicional Simple',
        explanationRu: 'От pudieron → pudiere (Futuro de Subjuntivo); podría (-ría) — Condicional.',
        difficulty: 'Сложный',
      },
      {
        id: 'sfut-10',
        subjuntivo: 'estuvieren',
        distractor: 'estuvieron',
        infinitive: 'estar',
        subjTense: 'Futuro Simple de Subjuntivo',
        distractorTense: 'Pretérito Indefinido',
        explanationRu: 'estuvieron (-ron) — прошедшее Indefinido; меняем -ron на -ren → estuvieren (Futuro de Subjuntivo).',
        difficulty: 'Сложный',
      },
      {
        id: 'sfut-11',
        subjuntivo: 'hubiere hecho',
        distractor: 'habrá hecho',
        infinitive: 'hacer',
        subjTense: 'Futuro Perfecto de Subjuntivo',
        distractorTense: 'Futuro Perfecto de Indicativo',
        explanationRu: 'hubiere + participio — Futuro Perfecto de Subjuntivo; habrá + participio — Indicativo.',
        difficulty: 'Сложный',
      },
      {
        id: 'sfut-12',
        subjuntivo: 'viniere',
        distractor: 'vendrá',
        infinitive: 'venir',
        subjTense: 'Futuro Simple de Subjuntivo',
        distractorTense: 'Futuro Simple de Indicativo',
        explanationRu: 'От vinieron → viniere (Futuro de Subjuntivo); vendrá — Futuro de Indicativo.',
        difficulty: 'Сложный',
      },
    ],
  },

  mix: {
    id: 'mix',
    levelNumber: 4,
    title: 'Карточки · Уровень 4 (Сложный микс перед финальным текстом)',
    subtitle:
      'Самые коварные пары экзамена со всех времён вместе: ударения, почти одинаковые окончания и неправильные корни.',
    difficultyLabel: 'Уровень 4 · Максимальная сложность',
    pairs: [
      {
        id: 'smix-1',
        subjuntivo: 'hablara',
        distractor: 'hablará',
        infinitive: 'hablar',
        subjTense: 'Imperfecto de Subjuntivo',
        distractorTense: 'Futuro Simple de Indicativo',
        explanationRu: 'Классическая ловушка ударения! hablara (без ударения) — Imperfecto de Subjuntivo; hablará (с ударением на á) — Futuro de Indicativo.',
        difficulty: 'Сложный',
      },
      {
        id: 'smix-2',
        subjuntivo: 'hablare',
        distractor: 'hablaré',
        infinitive: 'hablar',
        subjTense: 'Futuro Simple de Subjuntivo',
        distractorTense: 'Futuro Simple de Indicativo',
        explanationRu: 'hablare (без ударения) — Futuro de Subjuntivo; hablaré (с ударением на é) — Futuro de Indicativo.',
        difficulty: 'Сложный',
      },
      {
        id: 'smix-3',
        subjuntivo: 'comiera',
        distractor: 'comería',
        infinitive: 'comer',
        subjTense: 'Imperfecto de Subjuntivo',
        distractorTense: 'Condicional Simple',
        explanationRu: 'comiera (-ra) — Subjuntivo; comería (-ría) — Condicional Simple.',
        difficulty: 'Сложный',
      },
      {
        id: 'smix-4',
        subjuntivo: 'sea',
        distractor: 'era',
        infinitive: 'ser',
        subjTense: 'Presente de Subjuntivo',
        distractorTense: 'Imperfecto de Indicativo',
        explanationRu: 'sea — Presente de Subjuntivo; era — Imperfecto de Indicativo (не путай с -ra!).',
        difficulty: 'Сложный',
      },
      {
        id: 'smix-5',
        subjuntivo: 'vaya',
        distractor: 'iba',
        infinitive: 'ir',
        subjTense: 'Presente de Subjuntivo',
        distractorTense: 'Imperfecto de Indicativo',
        explanationRu: 'vaya — Presente de Subjuntivo; iba — Imperfecto de Indicativo.',
        difficulty: 'Сложный',
      },
      {
        id: 'smix-6',
        subjuntivo: 'dé',
        distractor: 'da',
        infinitive: 'dar',
        subjTense: 'Presente de Subjuntivo',
        distractorTense: 'Presente de Indicativo',
        explanationRu: 'У dar в Presente de Subjuntivo пишется dé (с ударением, чтобы отличить от предлога de); da — Indicativo.',
        difficulty: 'Сложный',
      },
      {
        id: 'smix-7',
        subjuntivo: 'haya sido',
        distractor: 'ha sido',
        infinitive: 'ser',
        subjTense: 'Pretérito Perfecto de Subjuntivo',
        distractorTense: 'Pretérito Perfecto de Indicativo',
        explanationRu: 'haya sido — Subjuntivo; ha sido — обычный Indicativo.',
        difficulty: 'Сложный',
      },
      {
        id: 'smix-8',
        subjuntivo: 'hubiera dicho',
        distractor: 'había dicho',
        infinitive: 'decir',
        subjTense: 'Pluscuamperfecto de Subjuntivo',
        distractorTense: 'Pluscuamperfecto de Indicativo',
        explanationRu: 'hubiera dicho — Pluscuamperfecto de Subjuntivo; había dicho — Indicativo.',
        difficulty: 'Сложный',
      },
      {
        id: 'smix-9',
        subjuntivo: 'fuere',
        distractor: 'fue',
        infinitive: 'ser / ir',
        subjTense: 'Futuro Simple de Subjuntivo',
        distractorTense: 'Pretérito Indefinido',
        explanationRu: 'fuere (-re) — Futuro de Subjuntivo; fue — Pretérito Indefinido (Indicativo).',
        difficulty: 'Сложный',
      },
      {
        id: 'smix-10',
        subjuntivo: 'estuviese',
        distractor: 'estuvo',
        infinitive: 'estar',
        subjTense: 'Imperfecto de Subjuntivo (-se)',
        distractorTense: 'Pretérito Indefinido',
        explanationRu: 'estuviese (-se) — Imperfecto de Subjuntivo; estuvo — Indefinido (Indicativo).',
        difficulty: 'Сложный',
      },
      {
        id: 'smix-11',
        subjuntivo: 'sepa',
        distractor: 'sabía',
        infinitive: 'saber',
        subjTense: 'Presente de Subjuntivo',
        distractorTense: 'Imperfecto de Indicativo',
        explanationRu: 'sepa — Presente de Subjuntivo от saber; sabía — Imperfecto de Indicativo.',
        difficulty: 'Сложный',
      },
      {
        id: 'smix-12',
        subjuntivo: 'tuvieren',
        distractor: 'tuvieron',
        infinitive: 'tener',
        subjTense: 'Futuro Simple de Subjuntivo',
        distractorTense: 'Pretérito Indefinido',
        explanationRu: 'Отличие в одной букве! tuvieren (-ren) — Futuro de Subjuntivo; tuvieron (-ron) — Indefinido.',
        difficulty: 'Сложный',
      },
      {
        id: 'smix-13',
        subjuntivo: 'quisiere',
        distractor: 'querría',
        infinitive: 'querer',
        subjTense: 'Futuro Simple de Subjuntivo',
        distractorTense: 'Condicional Simple',
        explanationRu: 'От quisieron → quisiere (Futuro de Subjuntivo); querría (-ría) — Condicional.',
        difficulty: 'Сложный',
      },
      {
        id: 'smix-14',
        subjuntivo: 'pusiera',
        distractor: 'pondría',
        infinitive: 'poner',
        subjTense: 'Imperfecto de Subjuntivo (-ra)',
        distractorTense: 'Condicional Simple',
        explanationRu: 'От pusieron → pusiera (Imperfecto de Subjuntivo); pondría (-ría) — Condicional Simple.',
        difficulty: 'Сложный',
      },
    ],
  },
};
