import { Lesson } from "../lessonTypes";

// Урок 4. Ол кім? (Кто он/она?): Who is he? He's Tom. Who is she? She's Emma.
// История: Айдос в магазине. Заходят Эмма и турист Том. Продавец их не знает и спрашивает Айдоса.
// Главная мысль: в казахском «ол» одно, в английском два слова: he (мужчина) и she (женщина).
// Казахский текст проверить носителем языка. Озвучка: lesson04.voice.json.

const shop = {
  bg: "shop" as const,
  actors: [
    { id: "aidos" as const, x: 820, facing: 1 as const },
    { id: "seller" as const, x: 1400, facing: -1 as const },
    { id: "emma" as const, x: -150, facing: 1 as const },
    { id: "tom" as const, x: -380, facing: 1 as const },
  ],
  beats: [
    { at: 0.3, actor: "emma" as const, walkTo: 560, dur: 3.0 },
    { at: 0.4, actor: "tom" as const, walkTo: 320, dur: 3.2 },
    { at: 3.4, actor: "aidos" as const, face: -1 as const },
    { at: 3.7, actor: "emma" as const, say: "Hi, Aidos!", kz: "Сәлем, Айдос!", wave: true },
    { at: 5.4, actor: "aidos" as const, say: "Hi, Emma! Hello, Tom!", kz: "Сәлем, Эмма! Сәлеметсіз бе, Том!", wave: true },
    { at: 7.6, actor: "aidos" as const, face: 1 as const },
    { at: 7.9, actor: "seller" as const, say: "Who is she?", kz: "Ол кім?" },
    { at: 9.6, actor: "aidos" as const, say: "She's Emma. She's from Kokshetau.", kz: "Ол Эмма. Ол Көкшетаудан." },
    { at: 12.4, actor: "seller" as const, say: "Who is he?", kz: "Ал ол кім?" },
    { at: 14.0, actor: "aidos" as const, say: "He's Tom. He's from London.", kz: "Ол Том. Ол Лондоннан." },
    { at: 16.6, actor: "seller" as const, say: "Hello, Tom!", kz: "Сәлеметсіз бе, Том!", wave: true },
    { at: 18.0, actor: "tom" as const, say: "Hello!", kz: "Сәлеметсіз бе!", wave: true },
  ],
};

export const lesson04: Lesson = {
  id: "Lesson04",
  label: "4-сабақ",
  scenes: [
    { type: "intro", seconds: 6, lessonNo: 4, titleKz: "Ол кім?", titleEn: "He's / She's", greet: "She's Emma!" },

    { type: "story", seconds: 21, ...shop },

    {
      type: "focus",
      seconds: 10,
      bg: "shop",
      actor: "seller",
      say: "Who is she?",
      kz: "Ол кім?",
      pron: "ху из ши",
      parts: [
        { en: "who", kz: "кім" },
        { en: "she", kz: "ол (әйел)" },
      ],
    },
    {
      type: "focus",
      seconds: 9,
      bg: "shop",
      actor: "emma",
      wave: true,
      say: "She's Emma.",
      kz: "Ол Эмма.",
      pron: "шиз эмма",
      parts: [{ en: "she's", kz: "she is" }],
    },
    {
      type: "focus",
      seconds: 10,
      bg: "shop",
      actor: "tom",
      wave: true,
      say: "He's Tom.",
      kz: "Ол Том.",
      pron: "хиз том",
      parts: [
        { en: "he", kz: "ол (ер адам)" },
        { en: "he's", kz: "he is" },
      ],
    },
    {
      type: "focus",
      seconds: 9,
      bg: "shop",
      actor: "tom",
      say: "He's from London.",
      kz: "Ол Лондоннан.",
      pron: "хиз фром лондон",
      note: "Қазақша ол, ағылшынша he немесе she",
    },

    {
      type: "practice",
      seconds: 30,
      items: [
        { en: "Who is he?", pron: "ху из хи", kz: "Ол кім?" },
        { en: "He's Tom.", pron: "хиз том", kz: "Ол Том." },
        { en: "Who is she?", pron: "ху из ши", kz: "Ол кім?" },
        { en: "She's Emma.", pron: "шиз эмма", kz: "Ол Эмма." },
        { en: "She's from Kokshetau.", pron: "шиз фром кокшетау", kz: "Ол Көкшетаудан." },
      ],
    },

    { type: "story", seconds: 21, ...shop },

    {
      type: "recap",
      seconds: 8,
      center: "Ол кім?",
      items: ["Who is he?", "He's Tom.", "Who is she?", "She's Emma."],
    },
    {
      type: "outro",
      seconds: 6,
      nextKz: "Келесі сабақта",
      nextEn: "One, two, three",
      nextMark: "One",
      bye: "Сау болыңыз!",
    },
  ],
};
