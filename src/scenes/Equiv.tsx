import React from "react";
import { Appear, Arrow, Chip, Pron } from "../components/ui";
import { theme } from "../theme";

/** Казахское слово → английский эквивалент, подсказка произношения, разбор по частям. */
export const Equiv: React.FC<{
  kz: string;
  en: string;
  pron: string;
  parts?: { en: string; kz: string }[];
  note?: string;
  cues?: number[];
}> = ({ kz, en, pron, parts, note, cues = [] }) => {
  const enAt = cues[0] ?? 32;
  const partAt = (i: number) => cues[1 + i] ?? 80 + i * 18;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 90,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 56 }}>
        <Appear>
          <div style={{ fontSize: 96, fontWeight: 700 }}>{kz}</div>
        </Appear>
        <Appear delay={Math.max(0, enAt - 10)}>
          <Arrow size={70} />
        </Appear>
        <div style={{ position: "relative" }}>
          <div
            style={{
              position: "absolute",
              bottom: "100%",
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              marginBottom: 14,
            }}
          >
            <Pron text={pron} delay={enAt + 18} />
          </div>
          <Appear delay={enAt}>
            <div style={{ fontSize: 110, fontWeight: 700, color: theme.blue }}>
              {en}
            </div>
          </Appear>
        </div>
      </div>

      {parts && (
        <div style={{ display: "flex", gap: 60 }}>
          {parts.map((p, i) => (
            <Appear key={p.en} delay={partAt(i)}>
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <Chip kind="blue" size={44}>
                  {p.en}
                </Chip>
                <span
                  style={{ fontSize: 44, fontWeight: 600, color: theme.muted }}
                >
                  =
                </span>
                <Chip kind="amber" size={44}>
                  {p.kz}
                </Chip>
              </div>
            </Appear>
          ))}
        </div>
      )}

      {note && (
        <Appear delay={parts ? partAt(parts.length - 1) + 40 : enAt + 48}>
          <div style={{ fontSize: 44, fontWeight: 500, color: theme.muted }}>
            {note}
          </div>
        </Appear>
      )}
    </div>
  );
};
