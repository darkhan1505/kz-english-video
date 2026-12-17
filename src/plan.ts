import { FPS, Lesson, SceneData } from "./lessonTypes";
import type { StoryBeat, StoryProp } from "./scenes/Story";

// Файл *.audio.json создаёт tools/make_voice.py: по каждой сцене список аудиофрагментов.
export type Clip = { file: string; lang: string; seconds: number };
export type SceneAudio = { narration?: Clip[]; extra?: Clip[] };

export type Timed = { file: string; from: number; frames: number };
export type PracticeTiming = { from: number; listen: number; speak: number };

export type PlannedScene = {
  scene: SceneData;
  duration: number;
  narration: Timed[]; // голос диктора
  extra: Timed[]; // реплики диалога / фразы практики
  enCues: number[]; // кадры, где звучат английские слова в речи диктора
  dialogStarts?: number[];
  practice?: { offset: number; items: PracticeTiming[] };
  beats?: StoryBeat[]; // реплики истории, сдвинутые под озвучку
  props?: StoryProp[];
  enClips?: Timed[]; // английские фрагменты речи диктора
  countStarts?: number[]; // сцена count: кадр, когда звучит каждое число
};

const f = (sec: number) => Math.round(sec * FPS);

/** Раскладывает урок по времени: если есть голос, сцены растягиваются под него. */
export const planLesson = (
  lesson: Lesson,
  audio: SceneAudio[] = [],
): PlannedScene[] =>
  lesson.scenes.map((scene, i) => {
    const a = audio[i] ?? {};
    let t = f(0.4);
    const enCues: number[] = [];
    const enClips: Timed[] = [];
    const narration = (a.narration ?? []).map((c) => {
      const from = t;
      if (c.lang.startsWith("en")) {
        enCues.push(from);
        enClips.push({ file: c.file, from, frames: f(c.seconds) });
      }
      t += f(c.seconds) + f(0.3);
      return { file: c.file, from, frames: f(c.seconds) };
    });
    const narrationEnd = narration.length ? t : 0;
    let duration = f(scene.seconds);
    const extraClips = a.extra ?? [];

    if (scene.type === "story") {
      // Реплики идут после рассказа диктора, каждая по длине своей записи.
      // Остальные события (ходьба, жесты) сдвигаются вместе с предыдущей репликой.
      const sayCount = scene.beats.filter((b) => b.say).length;
      const useAudio = extraClips.length >= sayCount && sayCount > 0;
      let cursor = narrationEnd / FPS;
      let shift = 0;
      let k = 0;
      const sorted = [...scene.beats].sort((x, y) => x.at - y.at);
      const shifts: [number, number][] = []; // [исходное время реплики, сдвиг]
      const beats = sorted.map((b) => {
        if (b.say && useAudio) {
          const clip = extraClips[k++];
          const at = Math.max(b.at + shift, cursor);
          shift = at - b.at;
          shifts.push([b.at, shift]);
          cursor = at + Math.max(clip.seconds + 0.5, 1.3);
          return { ...b, at, sayDur: clip.seconds };
        }
        if (useAudio) return { ...b, at: Math.max(0, b.at + shift) };
        return b;
      });
      const shiftAt = (t: number) => {
        let sh = 0;
        for (const [at, v] of shifts) if (at <= t) sh = v;
        return sh;
      };
      const props = (scene.props ?? []).map((p) => ({
        ...p,
        at: p.at + (useAudio ? shiftAt(p.at) : 0),
      }));
      let extra: Timed[] = [];
      if (useAudio) {
        let j = 0;
        extra = beats
          .filter((b) => b.say)
          .map((b) => {
            const clip = extraClips[j++];
            return { file: clip.file, from: f(b.at), frames: f(clip.seconds) };
          });
      }
      const last = Math.max(
        ...beats.map(
          (b) =>
            b.at +
            (b.walkTo !== undefined ? (b.dur ?? 2) : 0) +
            (b.say ? (b.sayDur ?? 1.4) + 1.2 : 0),
        ),
        ...props.map((p) => p.at + (p.dur ?? 1)),
      );
      duration = Math.max(duration, f(last + 0.8), narrationEnd + f(1));
      return { scene, duration, narration, extra, enCues, beats, props };
    }

    if (scene.type === "dialog" && extraClips.length) {
      let u = Math.max(narrationEnd, f(0.8));
      const extra = extraClips.map((c) => {
        const from = u;
        u += Math.max(f(c.seconds + 0.7), f(1.8));
        return { file: c.file, from, frames: f(c.seconds) };
      });
      duration = Math.max(duration, u + f(1.5));
      return {
        scene,
        duration,
        narration,
        extra,
        enCues,
        dialogStarts: extra.map((e) => e.from),
      };
    }

    if (scene.type === "count" && extraClips.length) {
      // числа идут по очереди после вступления диктора, каждое по длине своей записи
      let u = Math.max(narrationEnd, f(0.8));
      const extra = extraClips.map((c) => {
        const from = u;
        u += Math.max(f(c.seconds + 0.9), f(2.2));
        return { file: c.file, from, frames: f(c.seconds) };
      });
      duration = Math.max(duration, u + f(1.5));
      return { scene, duration, narration, extra, enCues, countStarts: extra.map((e) => e.from) };
    }

    if (scene.type === "practice" && extraClips.length) {
      let u = narrationEnd;
      const items: PracticeTiming[] = [];
      const extra = extraClips.map((c) => {
        const listen = f(c.seconds + 0.6);
        const speak = f(Math.max(2.5, c.seconds * 2 + 1));
        items.push({ from: u, listen, speak });
        const clip = { file: c.file, from: u, frames: f(c.seconds) };
        u += listen + speak;
        return clip;
      });
      duration = Math.max(duration, u + f(0.5));
      return {
        scene,
        duration,
        narration,
        extra,
        enCues,
        practice: { offset: narrationEnd, items },
      };
    }

    duration = Math.max(duration, narrationEnd + f(1.2));
    return { scene, duration, narration, extra: [], enCues, enClips };
  });

export const plannedFrames = (p: PlannedScene[]) =>
  p.reduce((s, x) => s + x.duration, 0);
