import { Lesson } from "../lessonTypes";

// Урок 2. Таныстыру (Знакомство): I'm Aidos. I'm from Kokshetau.
// История: Айдос знакомится на улице с туристом Томом из Лондона.
// Казахский текст проверить носителем языка. Озвучка: lesson02.voice.json.

const meeting = {
  bg: "street" as const,
  actors: [
    { id: "aidos" as const, x: -150, facing: 1 as const },
    { id: "tom" as const, x: 2070, facing: -1 as const },
  ],
  beats: [
    { at: 0.3, actor: "aidos" as const, walkTo: 760, dur: 3.2 },
    { at: 0.5, actor: "tom" as const, walkTo: 1160, dur: 3.5 },
    {
      at: 4.2,
      actor: "tom" as const,
      say: "Hello! I'm Tom.",
      kz: "Сәлеметсіз бе! Мен Томмын.",
      wave: true,
    },
    {
      at: 6.4,
      actor: "aidos" as const,
      say: "Hi! I'm Aidos.",
      kz: "Сәлем! Мен Айдоспын.",
      wave: true,
    },
    {
      at: 8.6,
      actor: "tom" as const,
      say: "I'm from London.",
      kz: "Мен Лондоннанмын.",
    },
    {
      at: 10.6,
      actor: "aidos" as const,
      say: "I'm from Kokshetau.",
      kz: "Мен Көкшетауданмын.",
    },
    {
      at: 12.6,
      actor: "tom" as const,
      say: "Bye!",
      kz: "Сау бол!",
      wave: true,
    },
    {
      at: 13.8,
      actor: "aidos" as const,
      say: "Goodbye!",
      kz: "Сау болыңыз!",
      wave: true,
    },
    { at: 15.2, actor: "tom" as const, walkTo: 2150, dur: 3 },
  ],
};

export const lesson02: Lesson = {
  id: "Lesson02",
  label: "2-сабақ",
  scenes: [
    {
      type: "intro",
      seconds: 6,
      lessonNo: 2,
      titleKz: "Таныстыру",
      titleEn: "Introductions",
      greet: "I'm Aidos!",
    },

    { type: "story", seconds: 17, ...meeting },

    {
      type: "focus",
      seconds: 10,
      bg: "street",
      actor: "tom",
      wave: true,
      say: "I'm Tom.",
      kz: "Мен Томмын.",
      pron: "айм том",
      parts: [
        { en: "I", kz: "мен" },
        { en: "am", kz: "-мын / -мін" },
      ],
    },
    {
      type: "focus",
      seconds: 8,
      bg: "street",
      actor: "aidos",
      wave: true,
      say: "I'm Aidos.",
      kz: "Мен Айдоспын.",
      pron: "айм айдос",
      note: "Өз атыңыз: I'm ...",
    },
    {
      type: "focus",
      seconds: 10,
      bg: "street",
      actor: "tom",
      say: "I'm from London.",
      kz: "Мен Лондоннанмын.",
      pron: "айм фром лондон",
      parts: [{ en: "from", kz: "-нан / -дан" }],
    },
    {
      type: "focus",
      seconds: 8,
      bg: "street",
      actor: "aidos",
      say: "I'm from Kokshetau.",
      kz: "Мен Көкшетауданмын.",
      pron: "айм фром кокшетау",
      note: "Өз қалаңыз: I'm from ...",
    },

    {
      type: "practice",
      seconds: 30,
      items: [
        {
          en: "Hello! I'm Aidos.",
          pron: "хэлоу! айм айдос",
          kz: "Сәлеметсіз бе! Мен Айдоспын.",
        },
        {
          en: "I'm from Kokshetau.",
          pron: "айм фром кокшетау",
          kz: "Мен Көкшетауданмын.",
        },
        {
          en: "I'm from Kazakhstan.",
          pron: "айм фром казахстан",
          kz: "Мен Қазақстаннанмын.",
        },
        {
          en: "Hi! I'm Aidos. I'm from Kokshetau.",
          pron: "хай! айм айдос. айм фром кокшетау",
          kz: "Сәлем! Мен Айдоспын. Мен Көкшетауданмын.",
        },
        { en: "Goodbye!", pron: "гудбай", kz: "Сау болыңыз!" },
      ],
    },

    { type: "story", seconds: 17, ...meeting },

    {
      type: "recap",
      seconds: 8,
      center: "Таныстыру",
      items: [
        "I'm Aidos.",
        "I'm from Kokshetau.",
        "I'm Tom.",
        "I'm from London.",
      ],
    },
    {
      type: "outro",
      seconds: 6,
      nextKz: "Келесі сабақта",
      nextEn: "Are you Emma?",
      nextMark: "Are you",
      bye: "Сау болыңыз!",
    },
  ],
};
