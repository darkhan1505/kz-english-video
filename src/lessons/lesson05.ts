import { Lesson } from "../lessonTypes";

// Урок 5. Сандар 1-10 (Числа): one ... ten.
// История: Айдос покупает три хлеба, продавец считает: One, two, three.
// Новая сцена count: числа сеткой, каждое по очереди звучит и подсвечивается.
// Бонусное слово please (өтінемін). Казахский текст проверить носителем. Озвучка: lesson05.voice.json.

const NUMBERS = [
  { n: 1, en: "one", kz: "бір", pron: "уан" },
  { n: 2, en: "two", kz: "екі", pron: "ту" },
  { n: 3, en: "three", kz: "үш", pron: "сри" },
  { n: 4, en: "four", kz: "төрт", pron: "фо" },
  { n: 5, en: "five", kz: "бес", pron: "файв" },
  { n: 6, en: "six", kz: "алты", pron: "сикс" },
  { n: 7, en: "seven", kz: "жеті", pron: "севн" },
  { n: 8, en: "eight", kz: "сегіз", pron: "эйт" },
  { n: 9, en: "nine", kz: "тоғыз", pron: "найн" },
  { n: 10, en: "ten", kz: "он", pron: "тэн" },
];

const shop = {
  bg: "shop" as const,
  actors: [
    { id: "aidos" as const, x: -150, facing: 1 as const },
    { id: "seller" as const, x: 1400, facing: -1 as const },
  ],
  beats: [
    { at: 0.3, actor: "aidos" as const, walkTo: 800, dur: 3 },
    { at: 3.5, actor: "aidos" as const, say: "Hello!", kz: "Сәлеметсіз бе!", wave: true },
    { at: 5.0, actor: "seller" as const, say: "Hello!", kz: "Сәлеметсіз бе!", wave: true },
    { at: 6.6, actor: "aidos" as const, say: "Three, please.", kz: "Үшеуін беріңізші." },
    { at: 8.4, actor: "seller" as const, say: "One, two, three. Here you are!", kz: "Бір, екі, үш. Мінеки!" },
    { at: 12.2, actor: "aidos" as const, say: "Thank you! Goodbye!", kz: "Рақмет! Сау болыңыз!", wave: true },
    { at: 14.4, actor: "seller" as const, say: "Goodbye!", kz: "Сау болыңыз!", wave: true },
  ],
  // продавец отдаёт хлеб по одному на каждое число
  props: [
    { kind: "bread" as const, at: 8.6, fromX: 1250, toX: 830, dur: 1.0 },
    { kind: "bread" as const, at: 9.4, fromX: 1250, toX: 890, dur: 1.0 },
    { kind: "bread" as const, at: 10.2, fromX: 1250, toX: 950, dur: 1.0 },
  ],
};

export const lesson05: Lesson = {
  id: "Lesson05",
  label: "5-сабақ",
  scenes: [
    { type: "intro", seconds: 6, lessonNo: 5, titleKz: "Сандар", titleEn: "Numbers 1-10", greet: "One, two, three!" },

    { type: "story", seconds: 17, ...shop },

    { type: "count", seconds: 30, title: "1-ден 10-ға дейін санайық", items: NUMBERS },

    {
      type: "focus",
      seconds: 10,
      bg: "shop",
      actor: "aidos",
      say: "Three, please.",
      kz: "Үшеуін беріңізші.",
      pron: "сри, плиз",
      parts: [
        { en: "three", kz: "үш" },
        { en: "please", kz: "өтінемін" },
      ],
    },
    {
      type: "focus",
      seconds: 10,
      bg: "shop",
      actor: "seller",
      say: "One, two, three.",
      kz: "Бір, екі, үш.",
      pron: "уан, ту, сри",
      note: "Дүкенде санын айтып, please қосыңыз",
    },

    {
      type: "practice",
      seconds: 30,
      items: [
        { en: "One, two, three.", pron: "уан, ту, сри", kz: "Бір, екі, үш." },
        { en: "Four, five, six.", pron: "фо, файв, сикс", kz: "Төрт, бес, алты." },
        { en: "Seven, eight.", pron: "севн, эйт", kz: "Жеті, сегіз." },
        { en: "Nine, ten.", pron: "найн, тэн", kz: "Тоғыз, он." },
        { en: "Two, please.", pron: "ту, плиз", kz: "Екеуін беріңізші." },
      ],
    },

    { type: "count", seconds: 25, title: "Енді бірге санайық", items: NUMBERS },

    { type: "story", seconds: 17, ...shop },

    {
      type: "recap",
      seconds: 8,
      center: "Сандар",
      items: ["one, two, three", "four, five, six", "seven, eight", "nine, ten"],
    },
    {
      type: "outro",
      seconds: 6,
      nextKz: "Келесі сабақта",
      nextEn: "What's your name?",
      nextMark: "What's",
      bye: "Сау болыңыз!",
    },
  ],
};
