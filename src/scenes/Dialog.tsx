import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Appear, Avatar, useSceneDuration } from "../components/ui";
import { theme } from "../theme";

/** Диалог двух персонажей: реплики появляются по очереди, говорящий подсвечивается. */
export const Dialog: React.FC<{
  people: { letter: string; name: string; kind: "blue" | "amber" }[];
  lines: { who: 0 | 1; text: string }[];
  starts?: number[]; // кадры начала реплик (из озвучки)
}> = ({ people, lines, starts }) => {
  const frame = useCurrentFrame();
  const durationInFrames = useSceneDuration();
  const start = 25;
  const per = (durationInFrames - start - 40) / lines.length;
  const lineStart = (i: number) => starts?.[i] ?? start + i * per;
  const lineEnd = (i: number) =>
    starts ? (starts[i + 1] ?? durationInFrames - 20) : lineStart(i) + per;

  const activeFor = (who: number) => {
    let a = 0;
    lines.forEach((l, i) => {
      if (l.who !== who) return;
      const s = lineStart(i);
      a = Math.max(
        a,
        interpolate(
          frame,
          [s - 4, s + 4, lineEnd(i) - 8, lineEnd(i)],
          [0, 1, 1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        ),
      );
    });
    return a;
  };

  const person = (idx: 0 | 1) => (
    <Appear delay={idx * 8}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        <Avatar
          letter={people[idx].letter}
          kind={people[idx].kind}
          size={140}
          active={activeFor(idx)}
        />
        <div style={{ fontSize: 34, fontWeight: 600, color: theme.muted }}>
          {people[idx].name}
        </div>
      </div>
    </Appear>
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 80,
      }}
    >
      {person(0)}
      <div
        style={{
          width: 900,
          display: "flex",
          flexDirection: "column",
          gap: 26,
        }}
      >
        {lines.map((l, i) => (
          <Appear key={i} delay={lineStart(i)} dy={14}>
            <div
              style={{
                display: "flex",
                justifyContent: l.who === 0 ? "flex-start" : "flex-end",
              }}
            >
              <div
                style={{
                  background: theme.card,
                  border: `2px solid ${l.who === 0 ? theme.blueBorder : theme.amberBorder}`,
                  borderRadius: 26,
                  padding: "18px 34px",
                  fontSize: 52,
                  fontWeight: 600,
                }}
              >
                {l.text}
              </div>
            </div>
          </Appear>
        ))}
      </div>
      {person(1)}
    </div>
  );
};
