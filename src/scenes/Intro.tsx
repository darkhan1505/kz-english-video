import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { Appear, Chip } from "../components/ui";
import { Character } from "../components/Character";
import { HeroBg } from "../components/Backgrounds";
import { theme } from "../theme";

export const Intro: React.FC<{
  lessonNo: number;
  titleKz: string;
  titleEn: string;
  greet: string;
}> = ({ lessonNo, titleKz, titleEn, greet }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const meet = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: 30,
  });
  const ease = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 40,
        color: "#FFFFFF",
      }}
    >
      <HeroBg />
      <div style={{ display: "flex", alignItems: "center", gap: 40, position: "relative" }}>
        <div style={{ translate: `${(1 - meet) * -260}px 0px`, opacity: meet }}>
          <Character
            kind="aidos"
            height={340}
            facing={1}
            wave={interpolate(frame, [40, 50, 90, 100], [0, 1, 1, 0], ease)}
          />
        </div>
        <div
          style={{
            opacity: interpolate(frame, [28, 40], [0, 1], ease),
            scale: String(
              interpolate(frame, [28, 44], [0.6, 1], {
                ...ease,
                easing: Easing.bezier(0.34, 1.56, 0.64, 1),
              }),
            ),
          }}
        >
          <Chip kind="plain" size={46}>
            {greet}
          </Chip>
        </div>
        <div style={{ translate: `${(1 - meet) * 260}px 0px`, opacity: meet }}>
          <Character
            kind="emma"
            height={340}
            facing={-1}
            wave={interpolate(frame, [50, 60, 100, 110], [0, 1, 1, 0], ease)}
          />
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          position: "relative",
        }}
      >
        <Appear delay={45}>
          <div style={{ fontSize: 42, fontWeight: 800, color: theme.yellow }}>
            {lessonNo}-сабақ
          </div>
        </Appear>
        <Appear delay={52}>
          <div style={{ fontSize: 124, fontWeight: 800, letterSpacing: -1 }}>
            {titleKz}
          </div>
        </Appear>
        <Appear delay={62}>
          <Chip kind="blue" size={48}>
            {titleEn}
          </Chip>
        </Appear>
      </div>
    </div>
  );
};
