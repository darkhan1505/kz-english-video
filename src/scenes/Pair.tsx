import React from "react";
import { Appear, Pron } from "../components/ui";
import { theme } from "../theme";

/** Две карточки рядом: например Hello (всем) и Hi (друзьям). */
export const Pair: React.FC<{
  cards: { en: string; kz: string; pron: string; tag: string }[];
  cues?: number[];
}> = ({ cards, cues = [] }) => {
  const at = (i: number) =>
    cues[i] !== undefined ? Math.max(0, cues[i] - 10) : i * 75;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 70,
      }}
    >
      {cards.map((c, i) => (
        <Appear key={c.en} delay={at(i)} dy={30}>
          <div
            style={{
              width: 600,
              height: 460,
              background: theme.card,
              border: `2px solid ${theme.cardBorder}`,
              borderRadius: 32,
              boxShadow: "0 12px 40px rgba(60,40,10,0.06)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 26,
            }}
          >
            <div style={{ fontSize: 34, fontWeight: 600, color: theme.muted }}>
              {c.tag}
            </div>
            <Pron text={c.pron} delay={at(i) + 25} />
            <div style={{ fontSize: 112, fontWeight: 700, color: theme.blue }}>
              {c.en}
            </div>
            <Appear delay={at(i) + 35}>
              <div
                style={{ fontSize: 52, fontWeight: 700, color: theme.amber }}
              >
                {c.kz}
              </div>
            </Appear>
          </div>
        </Appear>
      ))}
    </div>
  );
};
