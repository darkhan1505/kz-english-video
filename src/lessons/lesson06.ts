import { Lesson } from "../lessonTypes";

// Урок 6. Сұрақтар: What's your name? Where are you from?
// История: турист Том снова в магазине. В уроке 4 он не узнал имени продавца, теперь спрашивает сам.
// Ответы уже знакомы: I'm ..., I'm from ..., Yes, I am. Новое: what, where, your name.
// Казахский текст проверить носителем языка. Озвучка: lesson06.voice.json.

const shop = {
  bg: "shop" as const,
  actors: [
    { id: "tom" as const, x: -150, facing: 1 as const },
    { id: "seller" as const, x: 1400, facing: -1 as const },
  ],
  beats: [
    { at: 0.3, actor: "tom" as const, walkTo: 800, dur: 3 },
    { at: 3.5, actor: "tom" as const, say: "Hello!", kz: "Сәлеметсіз бе!", wave: true },
    { at: 4.9, actor: "seller" as const, say: "Hello, Tom!", kz: "Сәлеметсіз бе, Том!", wave: true },
    { at: 6.6, actor: "tom" as const, say: "What's your name?", kz: "Сіздің атыңыз кім?" },
    { at: 8.4, actor: "seller" as const, say: "I'm Bolat.", kz: "Мен Болатпын." },
    { at: 10.0, actor: "tom" as const, say: "Where are you from, Bolat?", kz: "Болат, сіз қайдансыз?" },
    { at: 12.2, actor: "seller" as const, say: "I'm from Kokshetau.", kz: "Мен Көкшетауданмын." },
    { at: 14.0, actor: "seller" as const, say: "Are you from London?", kz: "Сіз Лондоннансыз ба?" },
    { at: 15.8, actor: "tom" as const, say: "Yes, I am. Goodbye, Bolat!", kz: "Иә, менмін. Сау болыңыз, Болат!", wave: true },
    { at: 18.2, actor: "seller" as const, say: "Goodbye!", kz: "Сау болыңыз!", wave: true },
    { at: 19.6, actor: "tom" as const, walkTo: -250, dur: 3 },
  ],
};

export const lesson06: Lesson = {
  id: "Lesson06",
  label: "6-сабақ",
  scenes: [
    { type: "intro", seconds: 6, lessonNo: 6, titleKz: "Сұрақтар", titleEn: "What's your name?", greet: "What's your name?" },

    { type: "story", seconds: 23, ...shop },

    {
      type: "pair",
      seconds: 10,
      cards: [
        { en: "What?", kz: "Не? Кім?", pron: "уот", tag: "сұрақ сөзі" },
        { en: "Where?", kz: "Қайда?", pron: "уэа", tag: "сұрақ сөзі" },
      ],
    },

    {
      type: "focus",
      seconds: 10,
      bg: "shop",
      actor: "tom",
      say: "What's your name?",
      kz: "Сіздің атыңыз кім?",
      pron: "уотс ё нейм",
      parts: [
        { en: "what's", kz: "what is" },
        { en: "your name", kz: "сіздің атыңыз" },
      ],
    },
    {
      type: "focus",
      seconds: 8,
      bg: "shop",
      actor: "seller",
      wave: true,
      say: "I'm Bolat.",
      kz: "Мен Болатпын.",
      pron: "айм болат",
      note: "Жауап: I'm + атыңыз",
    },
    {
      type: "focus",
      seconds: 10,
      bg: "shop",
      actor: "tom",
      say: "Where are you from?",
      kz: "Сіз қайдансыз?",
      pron: "уэа а ю фром",
      parts: [
        { en: "where", kz: "қайда" },
        { en: "from", kz: "-нан / -дан" },
      ],
    },
    {
      type: "focus",
      seconds: 8,
      bg: "shop",
      actor: "seller",
      say: "I'm from Kokshetau.",
      kz: "Мен Көкшетауданмын.",
      pron: "айм фром кокшетау",
      note: "Жауап: I'm from + қала",
    },

    {
      type: "practice",
      seconds: 30,
      items: [
        { en: "What's your name?", pron: "уотс ё нейм", kz: "Сіздің атыңыз кім?" },
        { en: "I'm Aidos.", pron: "айм айдос", kz: "Мен Айдоспын." },
        { en: "Where are you from?", pron: "уэа а ю фром", kz: "Сіз қайдансыз?" },
        { en: "I'm from Kokshetau.", pron: "айм фром кокшетау", kz: "Мен Көкшетауданмын." },
        { en: "Hello! What's your name?", pron: "хэлоу! уотс ё нейм", kz: "Сәлеметсіз бе! Атыңыз кім?" },
      ],
    },

    { type: "story", seconds: 23, ...shop },

    {
      type: "recap",
      seconds: 8,
      center: "Сұрақтар",
      items: ["What's your name?", "I'm Bolat.", "Where are you from?", "I'm from Kokshetau."],
    },
    {
      type: "outro",
      seconds: 6,
      nextKz: "Келесі сабақта",
      nextEn: "My name is Aidos.",
      nextMark: "My",
      bye: "Сау болыңыз!",
    },
  ],
};
