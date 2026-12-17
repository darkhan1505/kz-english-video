import React from "react";
import { useCurrentFrame } from "remotion";
import { Appear, Chip, Highlight } from "../components/ui";
import { Character } from "../components/Character";
import { HeroBg } from "../components/Backgrounds";
import { theme } from "../theme";

export const Outro: React.FC<{
  nextKz: string;
  nextEn: string;
  nextMark: string;
  bye: string;
}> = ({ nextKz, nextEn, nextMark, bye }) => {
  const frame = useCurrentFrame();
  const w = frame > 45 ? 1 : 0;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 34,
        color: "#FFFFFF",
      }}
    >
      <HeroBg />
      <Appear style={{ position: "relative" }}>
        <div style={{ fontSize: 42, fontWeight: 800, color: theme.yellow, position: "relative" }}>
          {nextKz}
        </div>
      </Appear>
      <Appear delay={12} style={{ position: "relative" }}>
        <Highlight text={nextEn} mark={nextMark} size={110} color={theme.yellow} />
      </Appear>
      <Appear delay={50} style={{ marginTop: 60, position: "relative" }}>
        <Chip kind="amber" size={52}>
          {bye}
        </Chip>
      </Appear>
      <div style={{ position: "absolute", left: 260, bottom: 60 }}>
        <Appear delay={40}>
          <Character kind="aidos" height={480} facing={1} wave={w} />
        </Appear>
      </div>
      <div style={{ position: "absolute", right: 260, bottom: 60 }}>
        <Appear delay={46}>
          <Character kind="emma" height={480} facing={-1} wave={w} />
        </Appear>
      </div>
    </div>
  );
};
