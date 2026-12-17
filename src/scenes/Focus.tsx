import React from "react";
import { useCurrentFrame } from "remotion";
import { Background, Bg } from "../components/Backgrounds";
import { Character, CharacterKind } from "../components/Character";
import { Appear, Chip, Pron } from "../components/ui";
import { theme } from "../theme";
import { Bubble } from "./Story";

/**
 * Разбор фразы на кадре из истории: слева персонаж говорит фразу,
 * справа карточка: казахский эквивалент, английский, произношение, разбор.
 */
export const Focus: React.FC<{
  bg: Bg;
  actor: CharacterKind;
  wave?: boolean;
  say: string;
  kz: string;
  pron: string;
  parts?: { en: string; kz: string }[];
  note?: string;
  cues?: number[]; // кадры английских слов в озвучке
  talk?: { from: number; frames: number }[]; // когда персонаж говорит
}> = ({
  bg,
  actor,
  wave,
  say,
  kz,
  pron,
  parts,
  note,
  cues = [],
  talk = [],
}) => {
  const frame = useCurrentFrame();
  const enAt = cues[0] ?? 30;
  const partAt = (i: number) => cues[1 + i] ?? enAt + 50 + i * 18;
  const talking = talk.length
    ? talk.some((t) => frame >= t.from && frame < t.from + t.frames)
    : frame >= enAt && frame < enAt + 30;
  const bubbleOn = frame >= enAt;
  // длинные фразы уменьшаем, чтобы влезли в карточку
  const enSize = Math.min(100, Math.round(1250 / Math.max(say.length, 1)));
  const kzSize = Math.min(72, Math.round(1150 / Math.max(kz.length, 1)));

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Background bg={bg} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(251,246,236,0.35)",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 470,
          bottom: 90,
          translate: "-50% 0",
        }}
      >
        {bubbleOn && <Bubble text={say} t={frame - enAt} size={60} />}
        <Character
          kind={actor}
          height={720}
          facing={1}
          wave={wave && bubbleOn ? 1 : 0}
          talking={talking}
        />
      </div>

      <div
        style={{
          position: "absolute",
          right: 110,
          top: 170,
          width: 860,
          height: 740,
          background: theme.card,
          border: `2px solid ${theme.cardBorder}`,
          borderRadius: 40,
          boxShadow: "0 20px 60px rgba(60,40,10,0.10)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 34,
        }}
      >
        <Appear delay={8}>
          <div
            style={{ fontSize: kzSize, fontWeight: 700, color: theme.amber }}
          >
            {kz}
          </div>
        </Appear>
        <Appear delay={Math.max(0, enAt - 6)}>
          <div style={{ fontSize: 40, fontWeight: 600, color: theme.muted }}>
            ағылшынша
          </div>
        </Appear>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
          }}
        >
          <Pron text={pron} delay={enAt + 18} />
          <Appear delay={enAt}>
            <div
              style={{
                fontSize: enSize,
                fontWeight: 700,
                color: theme.blue,
                whiteSpace: "nowrap",
              }}
            >
              {say}
            </div>
          </Appear>
        </div>
        {parts && (
          <div style={{ display: "flex", gap: 40 }}>
            {parts.map((p, i) => (
              <Appear key={p.en} delay={partAt(i)}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <Chip kind="blue" size={38}>
                    {p.en}
                  </Chip>
                  <span
                    style={{
                      fontSize: 38,
                      fontWeight: 600,
                      color: theme.muted,
                    }}
                  >
                    =
                  </span>
                  <Chip kind="amber" size={38}>
                    {p.kz}
                  </Chip>
                </div>
              </Appear>
            ))}
          </div>
        )}
        {note && (
          <Appear
            delay={
              parts
                ? partAt(parts.length - 1) + 30
                : Math.max(0, (cues[1] ?? enAt + 45) - 8)
            }
          >
            <div
              style={{
                fontSize: 38,
                fontWeight: 600,
                color: theme.muted,
                textAlign: "center",
                padding: "0 40px",
              }}
            >
              {note}
            </div>
          </Appear>
        )}
      </div>
    </div>
  );
};
