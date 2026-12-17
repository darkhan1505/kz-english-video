import { Lesson } from "../lessonTypes";

// Урок 7. Отбасы: my / your. My name is Aidos. She's my mother.
// История: Айдос с мамой Сауле встречает на улице туриста Тома и знакомит их.
// Новое: my, your, my name is, mother, father, sister, brother.
// Знакомое: Who is she? She's ... What's your name? Goodbye.
// Новый персонаж: мама (mom). Казахский текст проверить носителем языка. Озвучка: lesson07.voice.json.

const street = {
  bg: "street" as const,
  actors: [
    { id: "tom" as const, x: 1250, facing: -1 as const },
    { id: "aidos" as const, x: -150, facing: 1 as const },
    { id: "mom" as const, x: -420, facing: 1 as const },
  ],
  beats: [
    { at: 0.3, actor: "aidos" as const, walkTo: 850, dur: 3.2 },
    { at: 0.5, actor: "mom" as const, walkTo: 560, dur: 3.2 },
    { at: 3.8, actor: "tom" as const, say: "Hello, Aidos!", kz: "Сәлем, Айдос!", wave: true },
    { at: 5.4, actor: "aidos" as const, say: "Hello, Tom!", kz: "Сәлем, Том!", wave: true },
    { at: 7.0, actor: "tom" as const, say: "Who is she?", kz: "Ол кім?" },
    { at: 8.6, actor: "aidos" as const, say: "She's my mother.", kz: "Ол менің анам." },
    { at: 10.4, actor: "mom" as const, say: "Hello! What's your name?", kz: "Сәлем! Атың кім?", wave: true },
    { at: 12.8, actor: "tom" as const, say: "My name is Tom.", kz: "Менің атым Том." },
    { at: 14.6, actor: "mom" as const, say: "My name is Saule.", kz: "Менің атым Сәуле." },
    { at: 16.4, actor: "tom" as const, say: "Goodbye!", kz: "Сау болыңыз!", wave: true },
    { at: 17.8, actor: "mom" as const, say: "Goodbye, Tom!", kz: "Сау бол, Том!", wave: true },
    { at: 19.4, actor: "aidos" as const, walkTo: -250, dur: 3 },
    { at: 19.6, actor: "mom" as const, walkTo: -450, dur: 3 },
  ],
};

export const lesson07: Lesson = {
  id: "Lesson07",
  label: "7-сабақ",
  scenes: [
    { type: "intro", seconds: 6, lessonNo: 7, titleKz: "Отбасы", titleEn: "my / your", greet: "My name is Aidos." },

    { type: "story", seconds: 23, ...street },

    {
      type: "pair",
      seconds: 10,
      cards: [
        { en: "my", kz: "менің", pron: "май", tag: "өзім туралы" },
        { en: "your", kz: "сенің, сіздің", pron: "ё", tag: "сен туралы" },
      ],
    },

    {
      type: "focus",
      seconds: 10,
      bg: "street",
      actor: "tom",
      say: "My name is Tom.",
      kz: "Менің атым Том.",
      pron: "май нейм из том",
      parts: [
        { en: "my name", kz: "менің атым" },
        { en: "is", kz: "-ым (етістік)" },
      ],
    },
    {
      type: "focus",
      seconds: 9,
      bg: "street",
      actor: "mom",
      say: "What's your name?",
      kz: "Атың кім? Сіздің атыңыз кім?",
      pron: "уотс ё нейм",
      note: "your name - сенің атың",
    },

    {
      type: "pair",
      seconds: 10,
      cards: [
        { en: "mother", kz: "ана", pron: "мазэ", tag: "отбасы" },
        { en: "father", kz: "әке", pron: "фазэ", tag: "отбасы" },
      ],
    },
    {
      type: "pair",
      seconds: 10,
      cards: [
        { en: "sister", kz: "апа, қарындас, сіңлі", pron: "систэ", tag: "отбасы" },
        { en: "brother", kz: "аға, іні", pron: "бразэ", tag: "отбасы" },
      ],
    },

    {
      type: "focus",
      seconds: 10,
      bg: "street",
      actor: "aidos",
      say: "She's my mother.",
      kz: "Ол менің анам.",
      pron: "шиз май мазэ",
      parts: [
        { en: "she's", kz: "ол (әйел)" },
        { en: "my mother", kz: "менің анам" },
      ],
    },

    {
      type: "practice",
      seconds: 32,
      items: [
        { en: "My name is Aidos.", pron: "май нейм из айдос", kz: "Менің атым Айдос." },
        { en: "She's my mother.", pron: "шиз май мазэ", kz: "Ол менің анам." },
        { en: "He's my father.", pron: "хиз май фазэ", kz: "Ол менің әкем." },
        { en: "She's my sister.", pron: "шиз май систэ", kz: "Ол менің апам (қарындасым)." },
        { en: "He's my brother.", pron: "хиз май бразэ", kz: "Ол менің ағам (інім)." },
        { en: "What's your name?", pron: "уотс ё нейм", kz: "Сіздің атыңыз кім?" },
      ],
    },

    { type: "story", seconds: 23, ...street },

    {
      type: "recap",
      seconds: 8,
      center: "my / your",
      items: ["My name is Aidos.", "What's your name?", "She's my mother.", "He's my father."],
    },
    {
      type: "outro",
      seconds: 6,
      nextKz: "Келесі сабақта",
      nextEn: "This is my sister.",
      nextMark: "This",
      bye: "Сау болыңыз!",
    },
  ],
};
