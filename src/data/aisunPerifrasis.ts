export type PerifrasisAccent =
  | 'blue'
  | 'teal'
  | 'amber'
  | 'rose'
  | 'indigo'
  | 'emerald'
  | 'violet'
  | 'cyan'
  | 'orange';

export interface PerifrasisConjugationRow {
  pronoun: string;
  form: string;
}

export interface PerifrasisCardData {
  id: string;
  title: string;
  meaningRu: string;
  formulaRu: string;
  accent: PerifrasisAccent;
  /** True for impersonal invariable structures like "hay que" and "(no) se puede". */
  impersonal?: boolean;
  impersonalForms?: Array<{ form: string; ru: string }>;
  impersonalNoteRu?: string;
  conjugations?: PerifrasisConjugationRow[];
  extraNoteRu?: string;
  exampleEs: string;
  exampleHighlight: string;
  exampleRu: string;
}

export interface PerifrasisChoiceItem {
  id: string;
  perifrasisId: string;
  promptRu: string;
  before: string;
  after: string;
  answer: string;
  options: string[];
  explanationRu: string;
}

export interface PerifrasisFlashcard {
  id: string;
  perifrasisId: string;
  formulaLabel: string;
  es: string;
  ru: string;
}

export const PERIFRASIS_CARDS: PerifrasisCardData[] = [
  {
    id: 'ir-a',
    title: 'ir a + infinitivo',
    meaningRu: 'планы · «собираюсь / буду…»',
    formulaRu: 'ir (наст.) + a + инфинитив',
    accent: 'blue',
    conjugations: [
      { pronoun: 'yo', form: 'voy a' },
      { pronoun: 'nosotros', form: 'vamos a' },
      { pronoun: 'tú', form: 'vas a' },
      { pronoun: 'vosotros', form: 'vais a' },
      { pronoun: 'él / ella / Ud.', form: 'va a' },
      { pronoun: 'ellos / Uds.', form: 'van a' },
    ],
    exampleEs: 'Mañana voy a hablar con el profesor.',
    exampleHighlight: 'voy a hablar',
    exampleRu: 'Завтра я собираюсь поговорить с преподавателем.',
  },
  {
    id: 'tener-que',
    title: 'tener que + infinitivo',
    meaningRu: 'личная обязанность · «должен / надо мне»',
    formulaRu: 'tener (наст.) + que + инфинитив',
    accent: 'teal',
    conjugations: [
      { pronoun: 'yo', form: 'tengo que' },
      { pronoun: 'nosotros', form: 'tenemos que' },
      { pronoun: 'tú', form: 'tienes que' },
      { pronoun: 'vosotros', form: 'tenéis que' },
      { pronoun: 'él / ella / Ud.', form: 'tiene que' },
      { pronoun: 'ellos / Uds.', form: 'tienen que' },
    ],
    exampleEs: 'Hoy tengo que estudiar para el examen.',
    exampleHighlight: 'tengo que estudiar',
    exampleRu: 'Сегодня мне нужно готовиться к экзамену.',
  },
  {
    id: 'hay-que',
    title: 'hay que + infinitivo',
    meaningRu: 'общее правило · «нужно / надо вообще»',
    formulaRu: 'hay que + инфинитив',
    accent: 'amber',
    impersonal: true,
    impersonalForms: [{ form: 'hay que', ru: 'нужно / надо (всем, вообще)' }],
    impersonalNoteRu: 'Не изменяется по лицам: всегда только «hay que».',
    exampleEs: 'Hay que beber agua todos los días.',
    exampleHighlight: 'Hay que beber',
    exampleRu: 'Нужно пить воду каждый день.',
  },
  {
    id: 'se-puede',
    title: '(no) se puede + infinitivo',
    meaningRu: 'можно / нельзя (вообще)',
    formulaRu: '(no) se puede + инфинитив',
    accent: 'rose',
    impersonal: true,
    impersonalForms: [
      { form: 'se puede', ru: 'можно' },
      { form: 'no se puede', ru: 'нельзя' },
    ],
    impersonalNoteRu: 'Не изменяется по лицам: для правил, вывесок и вопросов.',
    exampleEs: 'Aquí no se puede fumar, pero se puede tomar café.',
    exampleHighlight: 'no se puede fumar',
    exampleRu: 'Здесь нельзя курить, но можно выпить кофе.',
  },
  {
    id: 'poder',
    title: 'poder + infinitivo',
    meaningRu: 'возможность · «могу / умею»',
    formulaRu: 'poder (наст.) + инфинитив',
    accent: 'indigo',
    conjugations: [
      { pronoun: 'yo', form: 'puedo' },
      { pronoun: 'nosotros', form: 'podemos' },
      { pronoun: 'tú', form: 'puedes' },
      { pronoun: 'vosotros', form: 'podéis' },
      { pronoun: 'él / ella / Ud.', form: 'puede' },
      { pronoun: 'ellos / Uds.', form: 'pueden' },
    ],
    exampleEs: '¿Puedes repetir la pregunta, por favor?',
    exampleHighlight: 'Puedes repetir',
    exampleRu: 'Ты можешь повторить вопрос, пожалуйста?',
  },
  {
    id: 'querer',
    title: 'querer + infinitivo',
    meaningRu: 'желание · «хочу…»',
    formulaRu: 'querer (наст.) + инфинитив',
    accent: 'emerald',
    conjugations: [
      { pronoun: 'yo', form: 'quiero' },
      { pronoun: 'nosotros', form: 'queremos' },
      { pronoun: 'tú', form: 'quieres' },
      { pronoun: 'vosotros', form: 'queréis' },
      { pronoun: 'él / ella / Ud.', form: 'quiere' },
      { pronoun: 'ellos / Uds.', form: 'quieren' },
    ],
    exampleEs: 'Quiero viajar a España este verano.',
    exampleHighlight: 'Quiero viajar',
    exampleRu: 'Я хочу поехать в Испанию этим летом.',
  },
  {
    id: 'soler',
    title: 'soler + infinitivo',
    meaningRu: 'обычное действие · «обычно / как правило…»',
    formulaRu: 'soler (наст.) + инфинитив',
    accent: 'violet',
    conjugations: [
      { pronoun: 'yo', form: 'suelo' },
      { pronoun: 'nosotros', form: 'solemos' },
      { pronoun: 'tú', form: 'sueles' },
      { pronoun: 'vosotros', form: 'soléis' },
      { pronoun: 'él / ella / Ud.', form: 'suele' },
      { pronoun: 'ellos / Uds.', form: 'suelen' },
    ],
    exampleEs: 'En verano mucha gente suele viajar a la costa.',
    exampleHighlight: 'suele viajar',
    exampleRu: 'Летом многие люди обычно ездят на побережье.',
  },
  {
    id: 'importar',
    title: '(no) me importa / importar',
    meaningRu: 'важность · «мне важно / мне всё равно»',
    formulaRu: '(no) me/te/le/nos/os/les + importa(n) + инф. / сущ.',
    accent: 'cyan',
    conjugations: [
      { pronoun: 'a mí (мне)', form: 'me importa(n)' },
      { pronoun: 'a nosotros', form: 'nos importa(n)' },
      { pronoun: 'a ti (тебе)', form: 'te importa(n)' },
      { pronoun: 'a vosotros', form: 'os importa(n)' },
      { pronoun: 'a él / ella', form: 'le importa(n)' },
      { pronoun: 'a ellos / Uds.', form: 'les importa(n)' },
    ],
    extraNoteRu: 'Безлично: «no importa» = неважно · «no me importa» = мне всё равно / я не против.',
    exampleEs: 'Me importa aprender español y no me importa practicar cada día.',
    exampleHighlight: 'Me importa',
    exampleRu: 'Мне важно выучить испанский, и я не против практиковаться каждый день.',
  },
  {
    id: 'seguir-gerundio',
    title: 'seguir + gerundio',
    meaningRu: 'продолжение · «продолжаю / всё ещё делаю…»',
    formulaRu: 'seguir (наст.) + -ando (-ar) / -iendo (-er, -ir)',
    accent: 'orange',
    conjugations: [
      { pronoun: 'yo', form: 'sigo' },
      { pronoun: 'nosotros', form: 'seguimos' },
      { pronoun: 'tú', form: 'sigues' },
      { pronoun: 'vosotros', form: 'seguís' },
      { pronoun: 'él / ella / Ud.', form: 'sigue' },
      { pronoun: 'ellos / Uds.', form: 'siguen' },
    ],
    extraNoteRu: 'hablar → hablando · comer → comiendo · vivir → viviendo.',
    exampleEs: 'La cultura maya sigue viviendo en las tradiciones actuales.',
    exampleHighlight: 'sigue viviendo',
    exampleRu: 'Культура майя продолжает жить в современных традициях.',
  },
];

export const PERIFRASIS_CHOICE_DRILLS: PerifrasisChoiceItem[] = [
  {
    id: 'pf-c-1',
    perifrasisId: 'ir-a',
    promptRu: 'Сегодня вечером я собираюсь посмотреть фильм.',
    before: 'Esta noche ',
    after: ' ver una película.',
    answer: 'voy a',
    options: ['voy a', 'tengo que', 'suelo', 'hay que'],
    explanationRu: 'Планы на вечер (yo) → voy a + ver.',
  },
  {
    id: 'pf-c-2',
    perifrasisId: 'ir-a',
    promptRu: 'Мы собираемся купить билеты завтра.',
    before: 'Nosotros ',
    after: ' comprar los billetes mañana.',
    answer: 'vamos a',
    options: ['vamos a', 'va a', 'tenemos que', 'solemos'],
    explanationRu: 'Планы для nosotros → vamos a + comprar.',
  },
  {
    id: 'pf-c-3',
    perifrasisId: 'tener-que',
    promptRu: 'Мне нужно позвонить врачу сегодня.',
    before: 'Yo ',
    after: ' llamar al médico hoy.',
    answer: 'tengo que',
    options: ['tengo que', 'hay que', 'quiero', 'se puede'],
    explanationRu: 'Личная необходимость (yo) → tengo que + llamar.',
  },
  {
    id: 'pf-c-4',
    perifrasisId: 'tener-que',
    promptRu: 'Марии нужно встать рано завтра.',
    before: 'María ',
    after: ' levantarse temprano mañana.',
    answer: 'tiene que',
    options: ['tiene que', 'tienes que', 'va a', 'puede'],
    explanationRu: 'Личная обязанность (ella) → tiene que + levantarse.',
  },
  {
    id: 'pf-c-5',
    perifrasisId: 'hay-que',
    promptRu: 'Чтобы хорошо говорить по-испански, нужно практиковаться каждый день.',
    before: 'Para hablar bien español, ',
    after: ' practicar todos los días.',
    answer: 'hay que',
    options: ['hay que', 'tengo que', 'voy a', 'suelo'],
    explanationRu: 'Общее правило для всех (без лица) → hay que + practicar.',
  },
  {
    id: 'pf-c-6',
    perifrasisId: 'hay-que',
    promptRu: 'В библиотеке нужно соблюдать тишину.',
    before: 'En la biblioteca ',
    after: ' guardar silencio.',
    answer: 'hay que',
    options: ['hay que', 'quiero', 'suele', 'van a'],
    explanationRu: 'Общее правило → hay que + guardar.',
  },
  {
    id: 'pf-c-7',
    perifrasisId: 'se-puede',
    promptRu: 'Здесь можно оплатить картой?',
    before: '¿',
    after: ' pagar con tarjeta aquí?',
    answer: 'Se puede',
    options: ['Se puede', 'Hay que', 'Suelo', 'Tengo que'],
    explanationRu: 'Безличное «можно ли вообще?» → Se puede + pagar.',
  },
  {
    id: 'pf-c-8',
    perifrasisId: 'se-puede',
    promptRu: 'В музее нельзя делать фотографии.',
    before: 'En el museo ',
    after: ' hacer fotos.',
    answer: 'no se puede',
    options: ['no se puede', 'no quiero', 'no vamos a', 'no hay que'],
    explanationRu: 'Запрет («нельзя») → no se puede + hacer.',
  },
  {
    id: 'pf-c-9',
    perifrasisId: 'poder',
    promptRu: 'Ты можешь помочь мне с этим упражнением?',
    before: '¿',
    after: ' ayudarme con este ejercicio?',
    answer: 'Puedes',
    options: ['Puedes', 'Puedo', 'Tienes que', 'Sueles'],
    explanationRu: 'Вежливая просьба на «ты» → Puedes + ayudarme.',
  },
  {
    id: 'pf-c-10',
    perifrasisId: 'poder',
    promptRu: 'Мы можем встретиться в пять часов.',
    before: 'Nosotros ',
    after: ' quedar a las cinco.',
    answer: 'podemos',
    options: ['podemos', 'queremos', 'vamos a', 'tenemos que'],
    explanationRu: 'Возможность для nosotros → podemos + quedar.',
  },
  {
    id: 'pf-c-11',
    perifrasisId: 'querer',
    promptRu: 'Я хочу выпить стакан воды.',
    before: 'Yo ',
    after: ' beber un vaso de agua.',
    answer: 'quiero',
    options: ['quiero', 'puedo', 'voy a', 'tengo que'],
    explanationRu: 'Желание (yo) → quiero + beber.',
  },
  {
    id: 'pf-c-12',
    perifrasisId: 'querer',
    promptRu: 'Они хотят выучить испанский язык.',
    before: 'Ellos ',
    after: ' aprender español.',
    answer: 'quieren',
    options: ['quieren', 'pueden', 'suelen', 'tienen que'],
    explanationRu: 'Желание (ellos) → quieren + aprender.',
  },
  {
    id: 'pf-c-13',
    perifrasisId: 'soler',
    promptRu: 'В Испании люди обычно ужинают поздно.',
    before: 'En España la gente ',
    after: ' cenar tarde.',
    answer: 'suele',
    options: ['suele', 'va a', 'tiene que', 'quiere'],
    explanationRu: 'Обычное действие (la gente = 3-е лицо ед. ч.) → suele + cenar.',
  },
  {
    id: 'pf-c-14',
    perifrasisId: 'soler',
    promptRu: 'Многие туристы обычно посещают исторический центр.',
    before: 'Muchos turistas ',
    after: ' visitar el centro histórico.',
    answer: 'suelen',
    options: ['suelen', 'van a', 'tienen que', 'se puede'],
    explanationRu: 'Обычное действие для muchos turistas (ellos) → suelen + visitar.',
  },
  {
    id: 'pf-c-15',
    perifrasisId: 'importar',
    promptRu: 'Мне несложно (я не против) подождать пять минут.',
    before: 'A mí ',
    after: ' esperar cinco minutos.',
    answer: 'no me importa',
    options: ['no me importa', 'no tengo que', 'no puedo', 'no suelo'],
    explanationRu: '«Я не против / мне всё равно» (a mí) → no me importa + infinitivo.',
  },
  {
    id: 'pf-c-16',
    perifrasisId: 'importar',
    promptRu: 'Многим людям важно заботиться о здоровье.',
    before: 'A mucha gente ',
    after: ' cuidar su salud.',
    answer: 'le importa',
    options: ['le importa', 'sigue', 'va a', 'se puede'],
    explanationRu: '«Многим людям важно» (a mucha gente = 3-е л. ед. ч.) → le importa.',
  },
  {
    id: 'pf-c-17',
    perifrasisId: 'seguir-gerundio',
    promptRu: 'Я всё ещё (продолжаю) учу испанский.',
    before: 'Yo ',
    after: ' estudiando español.',
    answer: 'sigo',
    options: ['sigo', 'voy a', 'tengo que', 'quiero'],
    explanationRu: 'Продолжение действия (yo) → sigo + gerundio (estudiando).',
  },
  {
    id: 'pf-c-18',
    perifrasisId: 'seguir-gerundio',
    promptRu: 'Пирамиды майя продолжают удивлять весь мир.',
    before: 'Las pirámides mayas ',
    after: ' sorprendiendo al mundo.',
    answer: 'siguen',
    options: ['siguen', 'suelen', 'van a', 'pueden'],
    explanationRu: 'Продолжение действия во мн. ч. (las pirámides = ellas) → siguen + sorprendiendo.',
  },
];

export const PERIFRASIS_FLASHCARDS: PerifrasisFlashcard[] = [
  {
    id: 'pf-fc-1',
    perifrasisId: 'ir-a',
    formulaLabel: 'ir a + infinitivo',
    es: 'Voy a resumir las ideas principales del texto.',
    ru: 'Я собираюсь пересказать главные мысли текста.',
  },
  {
    id: 'pf-fc-2',
    perifrasisId: 'ir-a',
    formulaLabel: 'ir a + infinitivo',
    es: 'Mañana vamos a visitar el museo histórico.',
    ru: 'Завтра мы собираемся посетить исторический музей.',
  },
  {
    id: 'pf-fc-3',
    perifrasisId: 'tener-que',
    formulaLabel: 'tener que + infinitivo',
    es: 'Tenemos que encontrar un equilibrio entre trabajo y descanso.',
    ru: 'Нам нужно найти баланс между работой и отдыхом.',
  },
  {
    id: 'pf-fc-4',
    perifrasisId: 'tener-que',
    formulaLabel: 'tener que + infinitivo',
    es: 'Hoy tengo que preparar el examen de español.',
    ru: 'Сегодня мне нужно подготовиться к экзамену по испанскому.',
  },
  {
    id: 'pf-fc-5',
    perifrasisId: 'hay-que',
    formulaLabel: 'hay que + infinitivo',
    es: 'Hay que proteger las tradiciones y la cultura.',
    ru: 'Нужно защищать традиции и культуру.',
  },
  {
    id: 'pf-fc-6',
    perifrasisId: 'hay-que',
    formulaLabel: 'hay que + infinitivo',
    es: 'Para aprender un idioma, hay que practicar cada día.',
    ru: 'Чтобы выучить язык, нужно практиковаться каждый день.',
  },
  {
    id: 'pf-fc-7',
    perifrasisId: 'se-puede',
    formulaLabel: '(no) se puede + infinitivo',
    es: 'En el museo no se puede hacer fotos.',
    ru: 'В музее нельзя делать фотографии.',
  },
  {
    id: 'pf-fc-8',
    perifrasisId: 'se-puede',
    formulaLabel: '(no) se puede + infinitivo',
    es: 'Hoy en día se puede aprender mucho por internet.',
    ru: 'В наши дни можно многому научиться через интернет.',
  },
  {
    id: 'pf-fc-9',
    perifrasisId: 'poder',
    formulaLabel: 'poder + infinitivo',
    es: 'Los dispositivos electrónicos pueden ayudar en los estudios.',
    ru: 'Электронные устройства могут помогать в учёбе.',
  },
  {
    id: 'pf-fc-10',
    perifrasisId: 'poder',
    formulaLabel: 'poder + infinitivo',
    es: '¿Puedes hablar un poco más despacio, por favor?',
    ru: 'Ты можешь говорить немного медленнее, пожалуйста?',
  },
  {
    id: 'pf-fc-11',
    perifrasisId: 'querer',
    formulaLabel: 'querer + infinitivo',
    es: 'El autor quiere explicar las ventajas y los problemas.',
    ru: 'Автор хочет объяснить преимущества и проблемы.',
  },
  {
    id: 'pf-fc-12',
    perifrasisId: 'querer',
    formulaLabel: 'querer + infinitivo',
    es: 'Quiero ver series en español en versión original.',
    ru: 'Я хочу смотреть сериалы на испанском в оригинале.',
  },
  {
    id: 'pf-fc-13',
    perifrasisId: 'soler',
    formulaLabel: 'soler + infinitivo',
    es: 'Mucha gente suele usar el móvil antes de dormir.',
    ru: 'Многие люди обычно пользуются телефоном перед сном.',
  },
  {
    id: 'pf-fc-14',
    perifrasisId: 'soler',
    formulaLabel: 'soler + infinitivo',
    es: 'Los estudiantes suelen ver series con subtítulos.',
    ru: 'Студенты обычно смотрят сериалы с субтитрами.',
  },
  {
    id: 'pf-fc-15',
    perifrasisId: 'importar',
    formulaLabel: '(no) me importa / importar',
    es: 'Me importa mucho cuidar mi salud y dormir bien.',
    ru: 'Мне очень важно заботиться о своём здоровье и хорошо спать.',
  },
  {
    id: 'pf-fc-16',
    perifrasisId: 'importar',
    formulaLabel: '(no) me importa / importar',
    es: 'No me importa trabajar desde casa o en la oficina.',
    ru: 'Мне всё равно (я не против) работать из дома или в офисе.',
  },
  {
    id: 'pf-fc-17',
    perifrasisId: 'seguir-gerundio',
    formulaLabel: 'seguir + gerundio',
    es: 'La cultura maya sigue viviendo hoy en día.',
    ru: 'Культура майя продолжает жить в наши дни.',
  },
  {
    id: 'pf-fc-18',
    perifrasisId: 'seguir-gerundio',
    formulaLabel: 'seguir + gerundio',
    es: 'Sigo estudiando español porque me gusta mucho.',
    ru: 'Я продолжаю учить испанский, потому что он мне очень нравится.',
  },
];
