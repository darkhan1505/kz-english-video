import React from "react";
import { Sequence, Series, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import "./theme";
import { Scene } from "./components/ui";
import { Lesson } from "./lessonTypes";
import { PlannedScene, Timed } from "./plan";
import { Intro } from "./scenes/Intro";
import { Equiv } from "./scenes/Equiv";
import { Pair } from "./scenes/Pair";
import { Dialog } from "./scenes/Dialog";
import { Practice } from "./scenes/Practice";
import { Recap } from "./scenes/Recap";
import { Outro } from "./scenes/Outro";
import { Story } from "./scenes/Story";
import { Focus } from "./scenes/Focus";
import { Count } from "./scenes/Count";

const renderScene = (p: PlannedScene) => {
  const s = p.scene;
  switch (s.type) {
    case "intro":
      return <Intro {...s} />;
    case "equiv":
      return <Equiv {...s} cues={p.enCues} />;
    case "pair":
      return <Pair {...s} cues={p.enCues} />;
    case "dialog":
      return <Dialog {...s} starts={p.dialogStarts} />;
    case "practice":
      return <Practice {...s} timing={p.practice} />;
    case "story":
      return (
        <Story {...s} beats={p.beats ?? s.beats} props={p.props ?? s.props} />
      );
    case "focus":
      return <Focus {...s} cues={p.enCues} talk={p.enClips} />;
    case "count":
      return <Count {...s} starts={p.countStarts} />;
    case "recap":
      return <Recap {...s} />;
    case "outro":
      return <Outro {...s} />;
  }
};

const Voice: React.FC<{ clips: Timed[] }> = ({ clips }) => (
  <>
    {clips.map((c) => (
      <Sequence
        key={c.file}
        from={c.from}
        durationInFrames={c.frames + 6}
        layout="none"
      >
        <Audio src={staticFile(c.file)} />
      </Sequence>
    ))}
  </>
);

export const LessonVideo: React.FC<{
  lesson: Lesson;
  plan: PlannedScene[];
}> = ({ lesson, plan }) => (
  <Series>
    {plan.map((p, i) => (
      <Series.Sequence
        key={i}
        name={`${i + 1}. ${p.scene.type}`}
        durationInFrames={p.duration}
      >
        <Scene label={lesson.label} duration={p.duration}>
          {renderScene(p)}
          <Voice clips={p.narration} />
          <Voice clips={p.extra} />
        </Scene>
      </Series.Sequence>
    ))}
  </Series>
);
