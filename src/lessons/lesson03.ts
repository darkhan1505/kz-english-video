import { Lesson } from "../lessonTypes";

// Урок 3. Сұрақ қою (Вопрос): Are you Emma? Yes, I am. / No, I'm not.
// История: турист Том ждёт на улице гида Эмму. Сначала по ошибке спрашивает Айдоса,
// потом приходит настоящая Эмма. Новые слова только: are you, yes, no, not.
// Казахский текст проверить носителем языка. Озвучка: lesson03.voice.json.

const meeting = {
  bg: "street" as const,
  actors: [
    { id: "tom" as const, x: 1180, facing: -1 as const },
    { id: "aidos" as const, x: -150, facing: 1 as const },
    { id: "emma" as const, x: -150, facing: 1 as const },
  ],
  beats: [
    { at: 0.3, actor: "aidos" as const, walkTo: 780, dur: 3.0 },
    {
      at: 3.6,
      actor: "tom" as const,
      say: "Hello! Are you Emma?",
      kz: "Сәлеметсіз бе! Сіз Эммасыз ба?",
      wave: true,
    },
    {
      at: 6.0,
      actor: "aidos" as const,
      say: "No, I'm not. I'm Aidos.",
      kz: "Жоқ, мен емеспін. Мен Айдоспын.",
    },
    { at: 8.6, actor: "aidos" as const, walkTo: -250, dur: 2.6 },
    { at: 9.4, actor: "emma" as const, walkTo: 780, dur: 3.0 },
    {
      at: 12.6,
      actor: "tom" as const,
      say: "Are you Emma?",
      kz: "Сіз Эммасыз ба?",
    },
    {
      at: 14.4,
      actor: "emma" as const,
      say: "Yes, I am! Are you Tom?",
      kz: "Иә, менмін! Сіз Томсыз ба?",
      wave: true,
    },
    {
      at: 16.8,
      actor: "tom" as const,
      say: "Yes, I am. I'm from London.",
      kz: "Иә, менмін. Мен Лондоннанмын.",
      wave: true,
    },
  ],
};

export const lesson03: Lesson = {
  id: "Lesson03",
  label: "3-сабақ",
  scenes: [
    {
      type: "intro",
      seconds: 6,
      lessonNo: 3,
      titleKz: "Сұрақ қою",
      titleEn: "Are you ...?",
      greet: "Are you Emma?",
    },

    { type: "story", seconds: 20, ...meeting },

    {
      type: "focus",
      seconds: 10,
      bg: "street",
      actor: "tom",
      say: "Are you Emma?",
      kz: "Сіз Эммасыз ба?",
      pron: "а ю эмма",
      parts: [
        { en: "you", kz: "сіз" },
        { en: "Are you ...?", kz: "...сыз ба?" },
      ],
    },
    {
      type: "focus",
      seconds: 9,
      bg: "street",
      actor: "emma",
      wave: true,
      say: "Yes, I am.",
      kz: "Иә, менмін.",
      pron: "ес, ай эм",
      parts: [{ en: "yes", kz: "иә" }],
    },
    {
      type: "focus",
      seconds: 10,
      bg: "street",
      actor: "aidos",
      say: "No, I'm not.",
      kz: "Жоқ, мен емеспін.",
      pron: "ноу, айм нот",
      parts: [
        { en: "no", kz: "жоқ" },
        { en: "not", kz: "емес" },
      ],
    },
    {
      type: "focus",
      seconds: 8,
      bg: "street",
      actor: "emma",
      say: "Are you Tom?",
      kz: "Сіз Томсыз ба?",
      pron: "а ю том",
      note: "Сұрақта are алдыға шығады",
    },

    {
      type: "practice",
      seconds: 30,
      items: [
        { en: "Are you Emma?", pron: "а ю эмма", kz: "Сіз Эммасыз ба?" },
        { en: "Yes, I am.", pron: "ес, ай эм", kz: "Иә, менмін." },
        { en: "No, I'm not.", pron: "ноу, айм нот", kz: "Жоқ, мен емеспін." },
        {
          en: "Are you from Kokshetau?",
          pron: "а ю фром кокшетау",
          kz: "Сіз Көкшетаудансыз ба?",
        },
        {
          en: "Yes, I am. I'm from Kokshetau.",
          pron: "ес, ай эм. айм фром кокшетау",
          kz: "Иә. Мен Көкшетауданмын.",
        },
      ],
    },

    { type: "story", seconds: 20, ...meeting },

    {
      type: "recap",
      seconds: 8,
      center: "Сұрақ қою",
      items: ["Are you Emma?", "Yes, I am.", "No, I'm not.", "Are you from ...?"],
    },
    {
      type: "outro",
      seconds: 6,
      nextKz: "Келесі сабақта",
      nextEn: "She's Emma.",
      nextMark: "She's",
      bye: "Сау болыңыз!",
    },
  ],
};
