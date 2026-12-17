import type { Bg } from "./components/Backgrounds";
import type { CharacterKind } from "./components/Character";
import type { StoryActor, StoryBeat, StoryProp } from "./scenes/Story";

// Описание урока: список сцен. Новый урок = новый файл в src/lessons/ по этому образцу.
// voice: путь к записи голоса в public/ (например "voice/lesson01/s01.mp3"). Без него сцена идёт без звука.

type Base = { seconds: number; voice?: string };

export type SceneData =
  | (Base & {
      type: "intro";
      lessonNo: number;
      titleKz: string;
      titleEn: string;
      greet: string;
    })
  | (Base & {
      type: "equiv";
      kz: string;
      en: string;
      pron: string;
      parts?: { en: string; kz: string }[];
      note?: string;
    })
  | (Base & {
      type: "pair";
      cards: { en: string; kz: string; pron: string; tag: string }[];
    })
  | (Base & {
      type: "dialog";
      people: { letter: string; name: string; kind: "blue" | "amber" }[];
      lines: { who: 0 | 1; text: string }[];
    })
  | (Base & {
      type: "practice";
      items: { en: string; pron: string; kz: string }[];
    })
  | (Base & {
      type: "story";
      bg: Bg;
      actors: StoryActor[];
      beats: StoryBeat[];
      props?: StoryProp[];
    })
  | (Base & {
      type: "focus";
      bg: Bg;
      actor: CharacterKind;
      wave?: boolean;
      say: string;
      kz: string;
      pron: string;
      parts?: { en: string; kz: string }[];
      note?: string;
    })
  | (Base & {
      type: "count";
      title: string;
      items: { n: number; en: string; kz: string; pron: string }[];
    })
  | (Base & { type: "recap"; center: string; items: string[] })
  | (Base & {
      type: "outro";
      nextKz: string;
      nextEn: string;
      nextMark: string;
      bye: string;
    });

export type Lesson = {
  id: string;
  label: string; // метка в углу кадра
  scenes: SceneData[];
};

export const FPS = 30;

export const lessonFrames = (lesson: Lesson) =>
  lesson.scenes.reduce((sum, s) => sum + Math.round(s.seconds * FPS), 0);
