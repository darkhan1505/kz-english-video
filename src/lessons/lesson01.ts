import { Lesson } from "../lessonTypes";

// Урок 1. Сәлемдесу (Приветствия).
// Сначала история (улица, магазин), потом разбор каждой фразы на кадре из истории,
// практика с Айдосом и повтор истории. Казахский текст проверить носителем языка.
// seconds - минимальная длина сцены; с озвучкой сцена растягивается под голос.
// Текст озвучки: lesson01.voice.json (порядок реплик extra = порядок say в beats).

const street = {
  bg: "street" as const,
  actors: [
    { id: "aidos" as const, x: -150, facing: 1 as const },
    { id: "emma" as const, x: 2070, facing: -1 as const },
  ],
  beats: [
    { at: 0.3, actor: "aidos" as const, walkTo: 790, dur: 3.5 },
    { at: 0.6, actor: "emma" as const, walkTo: 1130, dur: 3.2 },
    {
      at: 4.2,
      actor: "emma" as const,
      say: "Good morning, Aidos!",
      kz: "Қайырлы таң, Айдос!",
      wave: true,
    },
    {
      at: 6.4,
      actor: "aidos" as const,
      say: "Hi, Emma!",
      kz: "Сәлем, Эмма!",
      wave: true,
    },
    {
      at: 8.4,
      actor: "emma" as const,
      say: "Bye!",
      kz: "Сау бол!",
      wave: true,
    },
    {
      at: 9.6,
      actor: "aidos" as const,
      say: "Goodbye!",
      kz: "Сау бол!",
      wave: true,
    },
    { at: 11.0, actor: "emma" as const, walkTo: 2150, dur: 3 },
  ],
};

export const lesson01: Lesson = {
  id: "Lesson01",
  label: "1-сабақ",
  scenes: [
    {
      type: "intro",
      seconds: 6,
      lessonNo: 1,
      titleKz: "Сәлемдесу",
      titleEn: "Greetings",
      greet: "Hello!",
    },

    { type: "story", seconds: 13, ...street },

    {
      type: "story",
      seconds: 12,
      bg: "shop",
      actors: [
        { id: "aidos", x: -150, facing: 1 },
        { id: "seller", x: 1400, facing: -1 },
      ],
      beats: [
        { at: 0.3, actor: "aidos", walkTo: 800, dur: 3 },
        {
          at: 3.5,
          actor: "aidos",
          say: "Hello!",
          kz: "Сәлеметсіз бе!",
          wave: true,
        },
        {
          at: 5.0,
          actor: "seller",
          say: "Hello!",
          kz: "Сәлеметсіз бе!",
          wave: true,
        },
        { at: 8.0, actor: "aidos", say: "Thank you!", kz: "Рақмет!" },
        {
          at: 9.6,
          actor: "seller",
          say: "Goodbye!",
          kz: "Сау болыңыз!",
          wave: true,
        },
        {
          at: 11.0,
          actor: "aidos",
          say: "Goodbye!",
          kz: "Сау болыңыз!",
          wave: true,
        },
      ],
      props: [{ kind: "bread", at: 6.4, fromX: 1250, toX: 880, dur: 1.2 }],
    },

    {
      type: "focus",
      seconds: 10,
      bg: "street",
      actor: "emma",
      wave: true,
      say: "Good morning!",
      kz: "Қайырлы таң!",
      pron: "гуд монинг",
      parts: [
        { en: "good", kz: "жақсы" },
        { en: "morning", kz: "таң" },
      ],
    },
    {
      type: "focus",
      seconds: 7,
      bg: "street",
      actor: "aidos",
      wave: true,
      say: "Hi!",
      kz: "Сәлем!",
      pron: "хай",
      note: "Достарға, таныстарға",
    },
    {
      type: "focus",
      seconds: 8,
      bg: "shop",
      actor: "aidos",
      wave: true,
      say: "Hello!",
      kz: "Сәлеметсіз бе!",
      pron: "хэлоу",
      note: "Кез келген адамға",
    },
    {
      type: "focus",
      seconds: 6,
      bg: "shop",
      actor: "aidos",
      say: "Thank you!",
      kz: "Рақмет!",
      pron: "сэнк ю",
    },
    {
      type: "focus",
      seconds: 8,
      bg: "shop",
      actor: "seller",
      wave: true,
      say: "Goodbye!",
      kz: "Сау болыңыз!",
      pron: "гудбай",
      note: "Достарға қысқаша: Bye!",
    },

    {
      type: "practice",
      seconds: 30,
      items: [
        { en: "Hello!", pron: "хэлоу", kz: "Сәлеметсіз бе!" },
        { en: "Hi!", pron: "хай", kz: "Сәлем!" },
        { en: "Good morning!", pron: "гуд монинг", kz: "Қайырлы таң!" },
        { en: "Thank you!", pron: "сэнк ю", kz: "Рақмет!" },
        { en: "Goodbye!", pron: "гудбай", kz: "Сау болыңыз!" },
      ],
    },

    { type: "story", seconds: 13, ...street },

    {
      type: "recap",
      seconds: 8,
      center: "Сәлемдесу",
      items: ["Hello!", "Hi!", "Good morning!", "Thank you!", "Goodbye!"],
    },
    {
      type: "outro",
      seconds: 6,
      nextKz: "Келесі сабақта",
      nextEn: "I'm Aidos.",
      nextMark: "I'm",
      bye: "Сау болыңыз!",
    },
  ],
};
