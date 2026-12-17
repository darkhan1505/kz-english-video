import React from "react";
import { Composition } from "remotion";
import { LessonVideo } from "./LessonVideo";
import { FPS, Lesson } from "./lessonTypes";
import { planLesson, plannedFrames, SceneAudio } from "./plan";
import { lesson01 } from "./lessons/lesson01";
import lesson01Audio from "./lessons/lesson01.audio.json";
import { lesson02 } from "./lessons/lesson02";
import lesson02Audio from "./lessons/lesson02.audio.json";
import { lesson03 } from "./lessons/lesson03";
import lesson03Audio from "./lessons/lesson03.audio.json";
import { lesson04 } from "./lessons/lesson04";
import lesson04Audio from "./lessons/lesson04.audio.json";
import { lesson05 } from "./lessons/lesson05";
import lesson05Audio from "./lessons/lesson05.audio.json";
import { lesson06 } from "./lessons/lesson06";
import lesson06Audio from "./lessons/lesson06.audio.json";
import { lesson07 } from "./lessons/lesson07";
import lesson07Audio from "./lessons/lesson07.audio.json";

// Каждый урок регистрируется здесь: описание сцен + файл озвучки (может быть пустым []).
const lessons: [Lesson, SceneAudio[]][] = [
  [lesson01, lesson01Audio as SceneAudio[]],
  [lesson02, lesson02Audio as SceneAudio[]],
  [lesson03, lesson03Audio as SceneAudio[]],
  [lesson04, lesson04Audio as SceneAudio[]],
  [lesson05, lesson05Audio as SceneAudio[]],
  [lesson06, lesson06Audio as SceneAudio[]],
  [lesson07, lesson07Audio as SceneAudio[]],
];

export const RemotionRoot: React.FC = () => (
  <>
    {lessons.map(([lesson, audio]) => {
      const plan = planLesson(lesson, audio);
      return (
        <Composition
          key={lesson.id}
          id={lesson.id}
          component={LessonVideo}
          defaultProps={{ lesson, plan }}
          width={1920}
          height={1080}
          fps={FPS}
          durationInFrames={plannedFrames(plan)}
        />
      );
    })}
  </>
);
