import type { IllustrationId } from '../components/VocabIllustration';

export interface VocabItem {
  id: string;
  es: string;
  ru: string;
  note: string;
  example: string;
  illustration: IllustrationId;
  imageAlt: string;
}

export interface TextParagraph {
  id: number;
  es: string;
  ru: string;
  highlights: Array<{ phrase: string; vocabId: string }>;
}

export interface FillBlankItem {
  id: string;
  before: string;
  after: string;
  answer: string;
  acceptedAnswers?: string[];
  translation: string;
  hint: string;
  options: string[];
}

export interface SentenceBuildItem {
  id: string;
  target: string;
  chunks: string[];
  translation: string;
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
  audioText: string;
}

export interface MatchingRound {
  id: string;
  title: string;
  subtitle: string;
  leftLabel: string;
  rightLabel: string;
  pairs: MatchingPair[];
}

export interface SentenceHalfPair {
  id: string;
  start: string;
  end: string;
  translation: string;
}

export interface SentenceHalvesRound {
  id: string;
  pairs: SentenceHalfPair[];
}

export interface MultipleChoiceQuestion {
  id: string;
  type: 'choice';
  questionEs: string;
  questionRu: string;
  options: string[];
  correctIndex: number;
  sourceQuote: string;
  explanationRu: string;
}

export interface TrueFalseQuestion {
  id: string;
  type: 'true_false';
  statementEs: string;
  statementRu: string;
  isTrue: boolean;
  sourceQuote: string;
  explanationRu: string;
}

export type ComprehensionQuestion =
  | MultipleChoiceQuestion
  | TrueFalseQuestion;

export interface VisualShowcaseItem {
  vocabId: string;
  es: string;
  ru: string;
  illustration: IllustrationId;
}

export interface WordGlossaryEntry {
  ru: string;
  note?: string;
}

export interface PhotoGalleryItem {
  src: string;
  title: string;
  subtitle: string;
  alt: string;
}

export interface BilleteData {
  id: string;
  number: number;
  tabLabel: string;
  titleEs: string;
  subtitleRu: string;
  heroIllustration?: IllustrationId;
  heroImage?: string;
  audioUrl?: string;
  paragraphAudioUrls?: Record<number, string>;
  photoGallery?: PhotoGalleryItem[];
  visualShowcase?: VisualShowcaseItem[];
  paragraphs: TextParagraph[];
  vocabulary: VocabItem[];
  wordGlossary?: Record<string, WordGlossaryEntry>;
  fillBlanks: FillBlankItem[];
  sentenceBuilders: SentenceBuildItem[];
  matchingRounds: MatchingRound[];
  sentenceHalvesRounds: SentenceHalvesRound[];
  questions: ComprehensionQuestion[];
  isCustom?: boolean;
}

export const VISUAL_VOCAB_SHOWCASE: VisualShowcaseItem[] = [
  {
    vocabId: 'b1-tarjeta',
    es: 'la tarjeta sanitaria',
    ru: 'медицинская карта',
    illustration: 'tarjeta-sanitaria',
  },
  {
    vocabId: 'b1-cabecera',
    es: 'el médico de cabecera',
    ru: 'общий врач · derivación',
    illustration: 'medico-cabecera',
  },
  {
    vocabId: 'b1-urgencias',
    es: 'el hospital · urgencias',
    ru: 'больница · скорая помощь',
    illustration: 'hospital-urgencias',
  },
  {
    vocabId: 'b1-descuento',
    es: 'medicinas con descuento',
    ru: 'лекарства со скидкой',
    illustration: 'medicinas-descuento',
  },
  {
    vocabId: 'b1-listas',
    es: 'las listas de espera',
    ru: 'очереди · mucha gente',
    illustration: 'listas-espera',
  },
];

export const SPANISH_ACCENTS = ['á', 'é', 'í', 'ó', 'ú', 'ñ', '¿', '¡'];

export const BILLETE_1: BilleteData = {
  id: 'billete-1',
  number: 1,
  tabLabel: 'Билет 1 · Sistema de salud',
  titleEs: 'Billete 1. Sistema de salud en España',
  subtitleRu:
    'Государственная и частная медицина, права пациентов, центр здоровья, общий врач, медицинская карта, направление и проблемы системы',
  heroIllustration: 'centro-salud',
  visualShowcase: VISUAL_VOCAB_SHOWCASE,
  paragraphs: [
    {
      id: 1,
      es: 'En España hay un sistema de salud público. Se llama Sistema Nacional de Salud. Cada comunidad autónoma lo organiza en su región.',
      ru: 'В Испании есть государственная система здравоохранения. Она называется Национальная система здравоохранения. Каждое автономное сообщество организует её в своём регионе.',
      highlights: [
        { phrase: 'sistema de salud público', vocabId: 'b1-sistema' },
        { phrase: 'comunidad autónoma', vocabId: 'b1-comunidad' },
      ],
    },
    {
      id: 2,
      es: 'La sanidad pública es gratis o casi gratis. El Estado la paga con los impuestos. La sanidad privada es de empresas. Allí la gente paga un seguro o paga cada visita.',
      ru: 'Государственная медицина бесплатная или почти бесплатная. Государство оплачивает её за счёт налогов. Частная медицина принадлежит компаниям. Там люди платят за страховку или оплачивают каждый визит.',
      highlights: [
        { phrase: 'sanidad pública', vocabId: 'b1-publica' },
        { phrase: 'gratis', vocabId: 'b1-gratis' },
        { phrase: 'casi', vocabId: 'b1-casi' },
        { phrase: 'El Estado', vocabId: 'b1-estado' },
        { phrase: 'los impuestos', vocabId: 'b1-impuestos' },
        { phrase: 'sanidad privada', vocabId: 'b1-privada' },
        { phrase: 'empresas', vocabId: 'b1-empresas' },
        { phrase: 'un seguro', vocabId: 'b1-seguro' },
        { phrase: 'cada visita', vocabId: 'b1-visita' },
      ],
    },
    {
      id: 3,
      es: 'Las personas que viven en España tienen derecho a la sanidad pública. Los extranjeros también reciben ayuda en urgencias.',
      ru: 'Люди, которые живут в Испании, имеют право на государственную медицину. Иностранцы также получают помощь в скорой помощи.',
      highlights: [
        { phrase: 'tienen derecho a', vocabId: 'b1-derecho' },
        { phrase: 'Los extranjeros', vocabId: 'b1-extranjeros' },
        { phrase: 'reciben ayuda', vocabId: 'b1-ayuda' },
        { phrase: 'urgencias', vocabId: 'b1-urgencias' },
      ],
    },
    {
      id: 4,
      es: 'La sanidad pública ofrece consultas, operaciones, urgencias y medicinas con descuento.',
      ru: 'Государственная медицина предоставляет консультации, операции, скорую помощь и лекарства со скидкой.',
      highlights: [
        { phrase: 'consultas', vocabId: 'b1-consultas' },
        { phrase: 'operaciones', vocabId: 'b1-operaciones' },
        { phrase: 'urgencias', vocabId: 'b1-urgencias' },
        { phrase: 'medicinas con descuento', vocabId: 'b1-descuento' },
      ],
    },
    {
      id: 5,
      es: 'Primero vas al centro de salud. Allí trabaja tu médico de cabecera. Esto es la atención primaria. Para ir al médico usas la tarjeta sanitaria. Es tu documento de paciente.',
      ru: 'Сначала ты идёшь в поликлинику (центр здоровья). Там работает твой общий врач. Это первичная медицинская помощь. Чтобы пойти к врачу, ты используешь медицинскую карту. Это твой документ пациента.',
      highlights: [
        { phrase: 'centro de salud', vocabId: 'b1-centro' },
        { phrase: 'médico de cabecera', vocabId: 'b1-cabecera' },
        { phrase: 'atención primaria', vocabId: 'b1-primaria' },
        { phrase: 'tarjeta sanitaria', vocabId: 'b1-tarjeta' },
        { phrase: 'documento de paciente', vocabId: 'b1-documento' },
      ],
    },
    {
      id: 6,
      es: 'Para ver a un especialista, tu médico de cabecera te da una derivación. El hospital atiende los casos graves, las operaciones y las urgencias.',
      ru: 'Чтобы попасть к узкому специалисту, твой общий врач даёт тебе направление. Больница занимается тяжёлыми случаями, операциями и скорой помощью.',
      highlights: [
        { phrase: 'un especialista', vocabId: 'b1-especialista' },
        { phrase: 'una derivación', vocabId: 'b1-derivacion' },
        { phrase: 'casos graves', vocabId: 'b1-graves' },
      ],
    },
    {
      id: 7,
      es: 'Hay problemas: las listas de espera son largas, hay pocos médicos y hay mucha gente.',
      ru: 'Есть проблемы: очереди (листы ожидания) длинные, врачей мало и много людей.',
      highlights: [
        { phrase: 'listas de espera', vocabId: 'b1-listas' },
        { phrase: 'pocos médicos', vocabId: 'b1-pocos-medicos' },
        { phrase: 'mucha gente', vocabId: 'b1-mucha-gente' },
      ],
    },
  ],
  vocabulary: [
    {
      id: 'b1-sistema',
      es: 'el sistema de salud público',
      ru: 'государственная система здравоохранения',
      note: 'Официально называется Sistema Nacional de Salud',
      example: 'En España hay un sistema de salud público.',
      illustration: 'centro-salud',
      imageAlt: 'Здание государственного центра здоровья в Испании',
    },
    {
      id: 'b1-comunidad',
      es: 'la comunidad autónoma',
      ru: 'автономное сообщество (регион Испании)',
      note: 'Каждое сообщество организует систему в своём регионе',
      example: 'Cada comunidad autónoma lo organiza en su región.',
      illustration: 'comunidad',
      imageAlt: 'Регионы Испании — автономные сообщества',
    },
    {
      id: 'b1-publica',
      es: 'la sanidad pública',
      ru: 'государственное здравоохранение',
      note: 'Бесплатная или почти бесплатная медицина',
      example: 'La sanidad pública es gratis o casi gratis.',
      illustration: 'sanidad-publica',
      imageAlt: 'Государственное здравоохранение, финансируемое из налогов',
    },
    {
      id: 'b1-gratis',
      es: 'gratis',
      ru: 'бесплатная / бесплатно',
      note: 'Неизменяемое слово (не меняется по родам и числам)',
      example: 'La sanidad pública es gratis o casi gratis.',
      illustration: 'sanidad-publica',
      imageAlt: 'Государственное здравоохранение и защита здоровья',
    },
    {
      id: 'b1-casi',
      es: 'casi',
      ru: 'почти',
      note: 'casi gratis — почти бесплатная',
      example: 'La sanidad pública es gratis o casi gratis.',
      illustration: 'medicinas-descuento',
      imageAlt: 'Лекарства со скидкой в испанской аптеке',
    },
    {
      id: 'b1-estado',
      es: 'el Estado',
      ru: 'государство',
      note: 'В значении «государство» пишется с заглавной буквы',
      example: 'El Estado la paga con los impuestos.',
      illustration: 'sanidad-publica',
      imageAlt: 'Государство и финансирование здравоохранения',
    },
    {
      id: 'b1-impuestos',
      es: 'los impuestos',
      ru: 'налоги',
      note: 'Единственное число: el impuesto',
      example: 'El Estado la paga con los impuestos.',
      illustration: 'sanidad-publica',
      imageAlt: 'Налоги, из которых государство оплачивает медицину',
    },
    {
      id: 'b1-privada',
      es: 'la sanidad privada',
      ru: 'частное здравоохранение',
      note: 'Принадлежит частным компаниям (empresas)',
      example: 'La sanidad privada es de empresas.',
      illustration: 'sanidad-privada',
      imageAlt: 'Частная клиника и медицинская страховка',
    },
    {
      id: 'b1-empresas',
      es: 'las empresas',
      ru: 'компании, предприятия',
      note: 'Единственное число: la empresa',
      example: 'La sanidad privada es de empresas.',
      illustration: 'sanidad-privada',
      imageAlt: 'Частные компании и корпоративная клиника',
    },
    {
      id: 'b1-seguro',
      es: 'un seguro',
      ru: 'страховка',
      note: 'pagar un seguro — оплачивать страховку',
      example: 'Allí la gente paga un seguro o paga cada visita.',
      illustration: 'sanidad-privada',
      imageAlt: 'Медицинская страховка частной клиники',
    },
    {
      id: 'b1-visita',
      es: 'cada visita',
      ru: 'каждый визит, каждый приём',
      note: 'la visita — посещение врача',
      example: 'Allí la gente paga un seguro o paga cada visita.',
      illustration: 'sanidad-privada',
      imageAlt: 'Оплата визита в частной клинике',
    },
    {
      id: 'b1-derecho',
      es: 'tener derecho a',
      ru: 'иметь право на',
      note: 'Управляется предлогом «a»',
      example: 'Las personas que viven en España tienen derecho a la sanidad pública.',
      illustration: 'sanidad-publica',
      imageAlt: 'Право на государственную медицину',
    },
    {
      id: 'b1-extranjeros',
      es: 'los extranjeros',
      ru: 'иностранцы',
      note: 'el extranjero / la extranjera',
      example: 'Los extranjeros también reciben ayuda en urgencias.',
      illustration: 'hospital-urgencias',
      imageAlt: 'Помощь иностранцам в скорой помощи',
    },
    {
      id: 'b1-ayuda',
      es: 'recibir ayuda',
      ru: 'получать помощь',
      note: 'reciben — 3-е лицо мн. ч. от глагола recibir',
      example: 'Los extranjeros también reciben ayuda en urgencias.',
      illustration: 'hospital-urgencias',
      imageAlt: 'Скорая помощь у входа в больницу',
    },
    {
      id: 'b1-urgencias',
      es: 'las urgencias',
      ru: 'скорая помощь',
      note: 'Обычно используется во множественном числе',
      example: 'Los extranjeros también reciben ayuda en urgencias.',
      illustration: 'hospital-urgencias',
      imageAlt: 'Отделение скорой помощи и машина скорой у больницы',
    },
    {
      id: 'b1-consultas',
      es: 'las consultas',
      ru: 'консультации, приёмы у врача',
      note: 'Обратите внимание на ударение: consUltas [консУльтас]',
      example: 'La sanidad pública ofrece consultas, operaciones, urgencias y medicinas con descuento.',
      illustration: 'medico-cabecera',
      imageAlt: 'Приём и консультация у врача',
    },
    {
      id: 'b1-operaciones',
      es: 'las operaciones',
      ru: 'операции',
      note: 'Единственное число: la operación',
      example: 'El hospital atiende los casos graves, las operaciones y las urgencias.',
      illustration: 'hospital-urgencias',
      imageAlt: 'Больница, где проводятся операции',
    },
    {
      id: 'b1-descuento',
      es: 'medicinas con descuento',
      ru: 'лекарства со скидкой',
      note: 'el descuento — скидка',
      example: 'Ofrece consultas, operaciones, urgencias y medicinas con descuento.',
      illustration: 'medicinas-descuento',
      imageAlt: 'Аптека с лекарствами и ярлыком скидки',
    },
    {
      id: 'b1-centro',
      es: 'el centro de salud',
      ru: 'поликлиника, центр здоровья',
      note: 'Первое место обращения пациента',
      example: 'Primero vas al centro de salud.',
      illustration: 'centro-salud',
      imageAlt: 'Испанский центр здоровья на площади',
    },
    {
      id: 'b1-cabecera',
      es: 'el médico de cabecera',
      ru: 'общий врач (терапевт)',
      note: 'Работает в центре здоровья (atención primaria)',
      example: 'Allí trabaja tu médico de cabecera.',
      illustration: 'medico-cabecera',
      imageAlt: 'Стетоскоп и бланк общего врача',
    },
    {
      id: 'b1-primaria',
      es: 'la atención primaria',
      ru: 'первичная медицинская помощь',
      note: 'Оказывается в centro de salud',
      example: 'Esto es la atención primaria.',
      illustration: 'centro-salud',
      imageAlt: 'Первичная помощь в центре здоровья',
    },
    {
      id: 'b1-tarjeta',
      es: 'la tarjeta sanitaria',
      ru: 'медицинская карта (полис)',
      note: 'Личный документ пациента для посещения врача',
      example: 'Para ir al médico usas la tarjeta sanitaria.',
      illustration: 'tarjeta-sanitaria',
      imageAlt: 'Испанская медицинская карта пациента',
    },
    {
      id: 'b1-documento',
      es: 'el documento de paciente',
      ru: 'документ пациента',
      note: 'Объясняет функцию tarjeta sanitaria',
      example: 'Es tu documento de paciente.',
      illustration: 'tarjeta-sanitaria',
      imageAlt: 'Личный документ пациента — медицинская карта',
    },
    {
      id: 'b1-especialista',
      es: 'un especialista',
      ru: 'узкий специалист',
      note: 'Общего рода: el / la especialista',
      example: 'Para ver a un especialista, tu médico de cabecera te da una derivación.',
      illustration: 'medico-cabecera',
      imageAlt: 'Направление от общего врача к узкому специалисту',
    },
    {
      id: 'b1-derivacion',
      es: 'una derivación',
      ru: 'направление (к специалисту)',
      note: 'dar una derivación — выдать направление',
      example: 'Tu médico de cabecera te da una derivación.',
      illustration: 'medico-cabecera',
      imageAlt: 'Бланк направления к специалисту',
    },
    {
      id: 'b1-graves',
      es: 'los casos graves',
      ru: 'тяжёлые случаи',
      note: 'atender los casos graves — заниматься тяжёлыми случаями',
      example: 'El hospital atiende los casos graves, las operaciones y las urgencias.',
      illustration: 'hospital-urgencias',
      imageAlt: 'Больница и скорая помощь для тяжёлых случаев',
    },
    {
      id: 'b1-listas',
      es: 'las listas de espera',
      ru: 'листы ожидания (очереди)',
      note: 'listas de espera largas — длинные очереди ожидания',
      example: 'Hay problemas: las listas de espera son largas.',
      illustration: 'listas-espera',
      imageAlt: 'Часы, календарь и очередь ожидания на приём',
    },
    {
      id: 'b1-pocos-medicos',
      es: 'pocos médicos',
      ru: 'мало врачей',
      note: 'hay pocos médicos — врачей не хватает',
      example: 'Las listas de espera son largas, hay pocos médicos y hay mucha gente.',
      illustration: 'listas-espera',
      imageAlt: 'Один кабинет врача и длинная очередь пациентов',
    },
    {
      id: 'b1-mucha-gente',
      es: 'mucha gente',
      ru: 'много людей',
      note: 'Слово gente всегда в единственном числе: mucha gente',
      example: 'Hay pocos médicos y hay mucha gente.',
      illustration: 'listas-espera',
      imageAlt: 'Много людей в очереди к врачу',
    },
  ],
  fillBlanks: [
    {
      id: 'b1-fb-1',
      before: 'En España hay un ',
      after: '.',
      answer: 'sistema de salud público',
      acceptedAnswers: ['sistema de salud publico'],
      translation: 'В Испании есть государственная система здравоохранения.',
      hint: 'государственная система здравоохранения',
      options: ['sistema de salud público', 'centro de salud', 'documento de paciente', 'seguro privado'],
    },
    {
      id: 'b1-fb-2',
      before: 'Se llama ',
      after: '.',
      answer: 'Sistema Nacional de Salud',
      translation: 'Она называется Национальная система здравоохранения.',
      hint: 'Национальная система здравоохранения',
      options: ['Sistema Nacional de Salud', 'Atención Primaria', 'Tarjeta Sanitaria', 'Sanidad Privada'],
    },
    {
      id: 'b1-fb-3',
      before: 'Cada ',
      after: ' lo organiza en su región.',
      answer: 'comunidad autónoma',
      acceptedAnswers: ['comunidad autonoma'],
      translation: 'Каждое автономное сообщество организует её в своём регионе.',
      hint: 'автономное сообщество',
      options: ['comunidad autónoma', 'atención primaria', 'tarjeta sanitaria', 'lista de espera'],
    },
    {
      id: 'b1-fb-4',
      before: 'La sanidad pública es ',
      after: ' o casi gratis.',
      answer: 'gratis',
      translation: 'Государственная медицина бесплатная или почти бесплатная.',
      hint: 'бесплатная',
      options: ['gratis', 'privada', 'larga', 'grave'],
    },
    {
      id: 'b1-fb-5',
      before: 'El Estado la paga con los ',
      after: '.',
      answer: 'impuestos',
      translation: 'Государство оплачивает её за счёт налогов.',
      hint: 'налоги',
      options: ['impuestos', 'extranjeros', 'hospitales', 'descuentos'],
    },
    {
      id: 'b1-fb-6',
      before: 'La sanidad privada es de ',
      after: '.',
      answer: 'empresas',
      translation: 'Частная медицина принадлежит компаниям.',
      hint: 'компании',
      options: ['empresas', 'urgencias', 'consultas', 'regiones'],
    },
    {
      id: 'b1-fb-7',
      before: 'Allí la gente paga un ',
      after: ' o paga cada visita.',
      answer: 'seguro',
      translation: 'Там люди платят за страховку или оплачивают каждый визит.',
      hint: 'страховка',
      options: ['seguro', 'derecho', 'estado', 'documento'],
    },
    {
      id: 'b1-fb-8',
      before: 'Las personas que viven en España tienen ',
      after: ' a la sanidad pública.',
      answer: 'derecho',
      translation: 'Люди, которые живут в Испании, имеют право на государственную медицину.',
      hint: 'право',
      options: ['derecho', 'ayuda', 'seguro', 'descuento'],
    },
    {
      id: 'b1-fb-9',
      before: 'Los extranjeros también reciben ayuda en ',
      after: '.',
      answer: 'urgencias',
      translation: 'Иностранцы также получают помощь в скорой помощи.',
      hint: 'скорая помощь',
      options: ['urgencias', 'empresas', 'consultas', 'regiones'],
    },
    {
      id: 'b1-fb-10',
      before: 'La sanidad pública ofrece consultas, operaciones, urgencias y medicinas con ',
      after: '.',
      answer: 'descuento',
      translation: 'Государственная медицина предоставляет консультации, операции, скорую помощь и лекарства со скидкой.',
      hint: 'скидка',
      options: ['descuento', 'seguro', 'derivación', 'espera'],
    },
    {
      id: 'b1-fb-11',
      before: 'Primero vas al ',
      after: '. Allí trabaja tu médico de cabecera.',
      answer: 'centro de salud',
      translation: 'Сначала ты идёшь в поликлинику. Там работает твой общий врач.',
      hint: 'поликлиника / центр здоровья',
      options: ['centro de salud', 'hospital', 'especialista', 'seguro'],
    },
    {
      id: 'b1-fb-12',
      before: 'Esto es la ',
      after: '.',
      answer: 'atención primaria',
      acceptedAnswers: ['atencion primaria'],
      translation: 'Это первичная медицинская помощь.',
      hint: 'первичная медицинская помощь',
      options: ['atención primaria', 'tarjeta sanitaria', 'sanidad privada', 'lista de espera'],
    },
    {
      id: 'b1-fb-13',
      before: 'Para ir al médico usas la ',
      after: '. Es tu documento de paciente.',
      answer: 'tarjeta sanitaria',
      translation: 'Чтобы пойти к врачу, ты используешь медицинскую карту. Это твой документ пациента.',
      hint: 'медицинская карта',
      options: ['tarjeta sanitaria', 'sanidad privada', 'atención primaria', 'comunidad autónoma'],
    },
    {
      id: 'b1-fb-14',
      before: 'Para ver a un especialista, tu médico de cabecera te da una ',
      after: '.',
      answer: 'derivación',
      acceptedAnswers: ['derivacion'],
      translation: 'Чтобы попасть к узкому специалисту, твой общий врач даёт тебе направление.',
      hint: 'направление к специалисту',
      options: ['derivación', 'operación', 'visita', 'consulta'],
    },
    {
      id: 'b1-fb-15',
      before: 'El hospital atiende los ',
      after: ', las operaciones y las urgencias.',
      answer: 'casos graves',
      translation: 'Больница занимается тяжёлыми случаями, операциями и скорой помощью.',
      hint: 'тяжёлые случаи',
      options: ['casos graves', 'pocos médicos', 'impuestos', 'centros de salud'],
    },
    {
      id: 'b1-fb-16',
      before: 'Hay problemas: las ',
      after: ' son largas, hay pocos médicos y hay mucha gente.',
      answer: 'listas de espera',
      translation: 'Есть проблемы: очереди ожидания длинные, врачей мало и много людей.',
      hint: 'листы ожидания / очереди',
      options: ['listas de espera', 'casos graves', 'medicinas con descuento', 'atenciones primarias'],
    },
  ],
  sentenceBuilders: [
    {
      id: 'b1-sb-1',
      target: 'En España hay un sistema de salud público.',
      chunks: ['En', 'España', 'hay', 'un', 'sistema', 'de', 'salud', 'público.'],
      translation: 'В Испании есть государственная система здравоохранения.',
    },
    {
      id: 'b1-sb-2',
      target: 'Se llama Sistema Nacional de Salud.',
      chunks: ['Se', 'llama', 'Sistema', 'Nacional', 'de', 'Salud.'],
      translation: 'Она называется Национальная система здравоохранения.',
    },
    {
      id: 'b1-sb-3',
      target: 'Cada comunidad autónoma lo organiza en su región.',
      chunks: ['Cada', 'comunidad', 'autónoma', 'lo', 'organiza', 'en', 'su', 'región.'],
      translation: 'Каждое автономное сообщество организует её в своём регионе.',
    },
    {
      id: 'b1-sb-4',
      target: 'La sanidad pública es gratis o casi gratis.',
      chunks: ['La', 'sanidad', 'pública', 'es', 'gratis', 'o', 'casi', 'gratis.'],
      translation: 'Государственная медицина бесплатная или почти бесплатная.',
    },
    {
      id: 'b1-sb-5',
      target: 'El Estado la paga con los impuestos.',
      chunks: ['El', 'Estado', 'la', 'paga', 'con', 'los', 'impuestos.'],
      translation: 'Государство оплачивает её за счёт налогов.',
    },
    {
      id: 'b1-sb-6',
      target: 'Los extranjeros también reciben ayuda en urgencias.',
      chunks: ['Los', 'extranjeros', 'también', 'reciben', 'ayuda', 'en', 'urgencias.'],
      translation: 'Иностранцы также получают помощь в скорой помощи.',
    },
    {
      id: 'b1-sb-7',
      target: 'Primero vas al centro de salud.',
      chunks: ['Primero', 'vas', 'al', 'centro', 'de', 'salud.'],
      translation: 'Сначала ты идёшь в поликлинику.',
    },
    {
      id: 'b1-sb-8',
      target: 'Esto es la atención primaria.',
      chunks: ['Esto', 'es', 'la', 'atención', 'primaria.'],
      translation: 'Это первичная медицинская помощь.',
    },
    {
      id: 'b1-sb-9',
      target: 'Para ir al médico usas la tarjeta sanitaria.',
      chunks: ['Para', 'ir', 'al', 'médico', 'usas', 'la', 'tarjeta', 'sanitaria.'],
      translation: 'Чтобы пойти к врачу, ты используешь медицинскую карту.',
    },
    {
      id: 'b1-sb-10',
      target: 'Para ver a un especialista, tu médico de cabecera te da una derivación.',
      chunks: ['Para', 'ver', 'a', 'un', 'especialista,', 'tu', 'médico', 'de', 'cabecera', 'te', 'da', 'una', 'derivación.'],
      translation: 'Чтобы попасть к специалисту, твой общий врач даёт тебе направление.',
    },
    {
      id: 'b1-sb-11',
      target: 'El hospital atiende los casos graves, las operaciones y las urgencias.',
      chunks: ['El', 'hospital', 'atiende', 'los', 'casos', 'graves,', 'las', 'operaciones', 'y', 'las', 'urgencias.'],
      translation: 'Больница занимается тяжёлыми случаями, операциями и скорой помощью.',
    },
    {
      id: 'b1-sb-12',
      target: 'Hay problemas: las listas de espera son largas, hay pocos médicos y hay mucha gente.',
      chunks: ['Hay', 'problemas:', 'las', 'listas', 'de', 'espera', 'son', 'largas,', 'hay', 'pocos', 'médicos', 'y', 'hay', 'mucha', 'gente.'],
      translation: 'Есть проблемы: очереди длинные, мало врачей и много людей.',
    },
  ],
  matchingRounds: [
    {
      id: 'b1-mr-1',
      title: 'Первая часть текста',
      subtitle: 'Соедините испанский термин с переводом.',
      leftLabel: 'Español',
      rightLabel: 'Перевод',
      pairs: [
        { id: 'b1-m1-1', left: 'sistema de salud público', right: 'государственная система здравоохранения', audioText: 'sistema de salud público' },
        { id: 'b1-m1-2', left: 'comunidad autónoma', right: 'автономное сообщество', audioText: 'comunidad autónoma' },
        { id: 'b1-m1-3', left: 'los impuestos', right: 'налоги', audioText: 'los impuestos' },
        { id: 'b1-m1-4', left: 'un seguro', right: 'страховка', audioText: 'un seguro' },
        { id: 'b1-m1-5', left: 'tener derecho a', right: 'иметь право на', audioText: 'tener derecho a' },
        { id: 'b1-m1-6', left: 'las urgencias', right: 'скорая помощь', audioText: 'las urgencias' },
      ],
    },
    {
      id: 'b1-mr-2',
      title: 'Вторая часть текста',
      subtitle: 'Соедините выражения из второй части билета с переводом.',
      leftLabel: 'Español',
      rightLabel: 'Перевод',
      pairs: [
        { id: 'b1-m2-1', left: 'medicinas con descuento', right: 'лекарства со скидкой', audioText: 'medicinas con descuento' },
        { id: 'b1-m2-2', left: 'el centro de salud', right: 'поликлиника', audioText: 'el centro de salud' },
        { id: 'b1-m2-3', left: 'el médico de cabecera', right: 'общий врач', audioText: 'el médico de cabecera' },
        { id: 'b1-m2-4', left: 'la tarjeta sanitaria', right: 'медицинская карта', audioText: 'la tarjeta sanitaria' },
        { id: 'b1-m2-5', left: 'una derivación', right: 'направление к специалисту', audioText: 'una derivación' },
        { id: 'b1-m2-6', left: 'las listas de espera', right: 'очереди ожидания', audioText: 'las listas de espera' },
      ],
    },
    {
      id: 'b1-mr-3',
      title: 'Испанские словосочетания',
      subtitle: 'Соедините две части устойчивого выражения на испанском.',
      leftLabel: 'Первая часть',
      rightLabel: 'Вторая часть',
      pairs: [
        { id: 'b1-m3-1', left: 'comunidad', right: 'autónoma', audioText: 'comunidad autónoma' },
        { id: 'b1-m3-2', left: 'medicinas', right: 'con descuento', audioText: 'medicinas con descuento' },
        { id: 'b1-m3-3', left: 'médico', right: 'de cabecera', audioText: 'médico de cabecera' },
        { id: 'b1-m3-4', left: 'atención', right: 'primaria', audioText: 'atención primaria' },
        { id: 'b1-m3-5', left: 'tarjeta', right: 'sanitaria', audioText: 'tarjeta sanitaria' },
        { id: 'b1-m3-6', left: 'listas', right: 'de espera', audioText: 'listas de espera' },
      ],
    },
  ],
  sentenceHalvesRounds: [
    {
      id: 'b1-sh-1',
      pairs: [
        {
          id: 'b1-h1-1',
          start: 'En España hay',
          end: 'un sistema de salud público.',
          translation: 'В Испании есть государственная система здравоохранения.',
        },
        {
          id: 'b1-h1-2',
          start: 'Cada comunidad autónoma',
          end: 'lo organiza en su región.',
          translation: 'Каждое автономное сообщество организует её в своём регионе.',
        },
        {
          id: 'b1-h1-3',
          start: 'La sanidad pública es',
          end: 'gratis o casi gratis.',
          translation: 'Государственная медицина бесплатная или почти бесплатная.',
        },
        {
          id: 'b1-h1-4',
          start: 'El Estado la paga',
          end: 'con los impuestos.',
          translation: 'Государство оплачивает её за счёт налогов.',
        },
        {
          id: 'b1-h1-5',
          start: 'Allí la gente paga un seguro',
          end: 'o paga cada visita.',
          translation: 'Там люди платят за страховку или оплачивают каждый визит.',
        },
      ],
    },
    {
      id: 'b1-sh-2',
      pairs: [
        {
          id: 'b1-h2-1',
          start: 'Las personas que viven en España',
          end: 'tienen derecho a la sanidad pública.',
          translation: 'Люди, живущие в Испании, имеют право на государственную медицину.',
        },
        {
          id: 'b1-h2-2',
          start: 'Los extranjeros también',
          end: 'reciben ayuda en urgencias.',
          translation: 'Иностранцы также получают помощь в скорой помощи.',
        },
        {
          id: 'b1-h2-3',
          start: 'La sanidad pública ofrece consultas,',
          end: 'operaciones, urgencias y medicinas con descuento.',
          translation: 'Государственная медицина предлагает консультации, операции, скорую и лекарства со скидкой.',
        },
        {
          id: 'b1-h2-4',
          start: 'Primero vas al centro de salud.',
          end: 'Allí trabaja tu médico de cabecera.',
          translation: 'Сначала ты идёшь в поликлинику. Там работает твой общий врач.',
        },
        {
          id: 'b1-h2-5',
          start: 'Para ir al médico',
          end: 'usas la tarjeta sanitaria.',
          translation: 'Чтобы пойти к врачу, ты используешь медицинскую карту.',
        },
      ],
    },
    {
      id: 'b1-sh-3',
      pairs: [
        {
          id: 'b1-h3-1',
          start: 'Para ver a un especialista,',
          end: 'tu médico de cabecera te da una derivación.',
          translation: 'Чтобы попасть к специалисту, твой общий врач даёт тебе направление.',
        },
        {
          id: 'b1-h3-2',
          start: 'El hospital atiende los casos graves,',
          end: 'las operaciones y las urgencias.',
          translation: 'Больница занимается тяжёлыми случаями, операциями и скорой помощью.',
        },
        {
          id: 'b1-h3-3',
          start: 'Hay problemas: las listas de espera son largas,',
          end: 'hay pocos médicos y hay mucha gente.',
          translation: 'Есть проблемы: очереди длинные, мало врачей и много людей.',
        },
      ],
    },
  ],
  questions: [
    {
      id: 'b1-q-mc-1',
      type: 'choice',
      questionEs: '¿Cómo se llama el sistema de salud público en España y quién lo organiza en cada región?',
      questionRu: 'Как называется государственная система здравоохранения в Испании и кто организует её в каждом регионе?',
      options: [
        'Sistema Nacional de Salud; lo organiza cada comunidad autónoma',
        'Sanidad Privada Nacional; la organizan las empresas',
        'Atención Primaria de España; la organiza el hospital',
        'Seguro Sanitario Público; lo organiza el médico de cabecera',
      ],
      correctIndex: 0,
      sourceQuote: 'Se llama Sistema Nacional de Salud. Cada comunidad autónoma lo organiza en su región.',
      explanationRu: 'Система называется Sistema Nacional de Salud, а организует её в своём регионе каждое автономное сообщество.',
    },
    {
      id: 'b1-q-mc-2',
      type: 'choice',
      questionEs: '¿Cómo paga el Estado la sanidad pública?',
      questionRu: 'За счёт чего государство оплачивает государственную медицину?',
      options: [
        'Con un seguro privado obligatorio',
        'Con los impuestos',
        'Pagando cada visita',
        'Con dinero de empresas privadas',
      ],
      correctIndex: 1,
      sourceQuote: 'La sanidad pública es gratis o casi gratis. El Estado la paga con los impuestos.',
      explanationRu: 'Государство оплачивает государственную медицину за счёт налогов (los impuestos).',
    },
    {
      id: 'b1-q-mc-3',
      type: 'choice',
      questionEs: '¿De quién es la sanidad privada y cómo paga allí la gente?',
      questionRu: 'Кому принадлежит частная медицина и как там платят люди?',
      options: [
        'Es del Estado; la gente paga con impuestos',
        'Es de empresas; la gente paga un seguro o paga cada visita',
        'Es de los hospitales públicos; es gratis',
        'Es de las comunidades autónomas; es casi gratis',
      ],
      correctIndex: 1,
      sourceQuote: 'La sanidad privada es de empresas. Allí la gente paga un seguro o paga cada visita.',
      explanationRu: 'Частная медицина принадлежит компаниям (empresas), и люди платят за страховку (un seguro) или оплачивают каждый визит (cada visita).',
    },
    {
      id: 'b1-q-mc-4',
      type: 'choice',
      questionEs: '¿Cuándo reciben ayuda los extranjeros según el texto?',
      questionRu: 'Когда иностранцы получают помощь согласно тексту?',
      options: [
        'Solo si pagan un seguro privado',
        'Solo para consultas',
        'En urgencias',
        'Nunca tienen acceso a la sanidad',
      ],
      correctIndex: 2,
      sourceQuote: 'Los extranjeros también reciben ayuda en urgencias.',
      explanationRu: 'Право на государственную медицину имеют жители Испании, а иностранцы также получают помощь в скорой помощи (en urgencias).',
    },
    {
      id: 'b1-q-mc-5',
      type: 'choice',
      questionEs: '¿Qué documento usas para ir al médico?',
      questionRu: 'Какой документ ты используешь, чтобы пойти к врачу?',
      options: [
        'Los impuestos del Estado',
        'La tarjeta sanitaria; es tu documento de paciente',
        'Un seguro de empresa',
        'Una operación del hospital',
      ],
      correctIndex: 1,
      sourceQuote: 'Para ir al médico usas la tarjeta sanitaria. Es tu documento de paciente.',
      explanationRu: 'Чтобы пойти к врачу, нужна медицинская карта (la tarjeta sanitaria) — это твой документ пациента.',
    },
    {
      id: 'b1-q-mc-6',
      type: 'choice',
      questionEs: '¿Qué atiende el hospital?',
      questionRu: 'Чем занимается больница (el hospital)?',
      options: [
        'La atención primaria y las visitas al médico de cabecera',
        'Solo los descuentos de medicinas',
        'Los casos graves, las operaciones y las urgencias',
        'La organización de cada comunidad autónoma',
      ],
      correctIndex: 2,
      sourceQuote: 'El hospital atiende los casos graves, las operaciones y las urgencias.',
      explanationRu: 'Больница занимается тяжёлыми случаями (casos graves), операциями (operaciones) и скорой помощью (urgencias).',
    },
    {
      id: 'b1-q-tf-1',
      type: 'true_false',
      statementEs: 'Las personas que viven en España tienen derecho a la sanidad pública.',
      statementRu: 'Люди, которые живут в Испании, имеют право на государственную медицину.',
      isTrue: true,
      sourceQuote: 'Las personas que viven en España tienen derecho a la sanidad pública.',
      explanationRu: 'Верно (Verdadero). Именно это указано в 3-м абзаце билета.',
    },
    {
      id: 'b1-q-tf-2',
      type: 'true_false',
      statementEs: 'Primero vas directamente al especialista sin hablar con el médico de cabecera.',
      statementRu: 'Сначала ты идёшь напрямую к узкому специалисту, не обращаясь к общему врачу.',
      isTrue: false,
      sourceQuote: 'Primero vas al centro de salud. Allí trabaja tu médico de cabecera... Para ver a un especialista, tu médico de cabecera te da una derivación.',
      explanationRu: 'Неверно (Falso). Сначала ты идёшь в centro de salud к общему врачу (médico de cabecera), и он даёт направление (una derivación) к специалисту.',
    },
    {
      id: 'b1-q-tf-3',
      type: 'true_false',
      statementEs: 'La sanidad pública ofrece consultas, operaciones, urgencias y medicinas con descuento.',
      statementRu: 'Государственная медицина предоставляет консультации, операции, скорую помощь и лекарства со скидкой.',
      isTrue: true,
      sourceQuote: 'La sanidad pública ofrece consultas, operaciones, urgencias y medicinas con descuento.',
      explanationRu: 'Верно (Verdadero). Все четыре пункта точно совпадают с 4-м абзацем.',
    },
    {
      id: 'b1-q-tf-4',
      type: 'true_false',
      statementEs: 'Un problema del sistema público es que hay demasiados médicos y listas de espera muy cortas.',
      statementRu: 'Одна из проблем государственной системы — слишком много врачей и очень короткие очереди.',
      isTrue: false,
      sourceQuote: 'Hay problemas: las listas de espera son largas, hay pocos médicos y hay mucha gente.',
      explanationRu: 'Неверно (Falso). Очереди длинные (listas de espera largas), врачей мало (pocos médicos) и много людей (mucha gente).',
    },
  ],
};

export const DEFAULT_BILLETES: BilleteData[] = [BILLETE_1];
