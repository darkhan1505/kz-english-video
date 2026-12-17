import React from "react";
import { interpolate, Sequence, useCurrentFrame } from "remotion";
import {
  Appear,
  SpeakerIcon,
  MicIcon,
  Pron,
  useSceneDuration,
} from "../components/ui";
import { theme } from "../theme";
import { Character } from "../components/Character";

type Item = { en: string; pron: string; kz: string };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Одна фраза: сначала «тыңдаңыз» (слушаем), потом «қайталаңыз» (повторяем в микрофон). */
const PracticeItem: React.FC<{ item: Item; listen: number }> = ({
  item,
  listen,
}) => {
  const frame = useCurrentFrame();
  const half = listen;
  const speak = interpolate(frame, [half - 6, half + 6], [0, 1], clamp);
  const dots = [0, 1, 2].map((d) =>
    interpolate(Math.sin((frame - d * 6) / 5), [-1, 1], [0.25, 1]),
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 44,
        paddingLeft: 640,
      }}
    >
      <div style={{ position: "relative", width: 150, height: 150 }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 1 - speak,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 150,
            background: theme.card,
            border: `2px solid ${theme.amberBorder}`,
          }}
        >
          <SpeakerIcon size={80} />
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: speak,
            scale: String(1 + speak * 0.04 * Math.sin(frame / 4)),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 150,
            background: "#fff",
            border: `2px solid ${theme.cardBorder}`,
            boxShadow: "0 10px 30px rgba(60,40,10,0.10)",
          }}
        >
          <MicIcon size={76} />
        </div>
      </div>

      <div style={{ height: 30, display: "flex", gap: 14, opacity: speak }}>
        {dots.map((o, i) => (
          <div
            key={i}
            style={{
              width: 16,
              height: 16,
              borderRadius: 16,
              background: theme.ink,
              opacity: o,
            }}
          />
        ))}
      </div>

      <div
        style={{
          fontSize: 40,
          fontWeight: 600,
          color: theme.muted,
          height: 50,
        }}
      >
        {speak < 0.5 ? "Тыңдаңыз" : "Енді сіз айтыңыз"}
      </div>

      <Appear delay={6}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
          }}
        >
          <Pron text={item.pron} delay={14} />
          <div
            style={{
              fontSize: 110,
              fontWeight: 700,
              color: speak < 0.5 ? theme.blue : theme.ink,
            }}
          >
            {item.en}
          </div>
          <div style={{ fontSize: 44, fontWeight: 600, color: theme.amber }}>
            {item.kz}
          </div>
        </div>
      </Appear>
    </div>
  );
};

type Timing = { from: number; listen: number; speak: number };

export const Practice: React.FC<{
  items: Item[];
  timing?: { offset: number; items: Timing[] }; // из озвучки
}> = ({ items, timing }) => {
  const frame = useCurrentFrame();
  const durationInFrames = useSceneDuration();
  const even = Math.floor(durationInFrames / items.length);
  const slots: Timing[] =
    timing?.items ??
    items.map((_, i) => ({
      from: i * even,
      listen: Math.round(even * 0.45),
      speak: even - Math.round(even * 0.45),
    }));
  const offset = timing?.offset ?? 0;
  let current = 0;
  slots.forEach((s, i) => {
    if (frame >= s.from) current = i;
  });

  const cur = slots[current];
  const listening = cur && frame >= cur.from && frame < cur.from + cur.listen;
  const introWave =
    offset > 0
      ? interpolate(
          frame,
          [10, 18, offset - 15, offset - 5],
          [0, 1, 1, 0],
          clamp,
        )
      : 0;

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 420,
          bottom: 90,
          translate: "-50% 0",
        }}
      >
        <Character
          kind="aidos"
          height={760}
          facing={1}
          talking={listening}
          wave={introWave}
        />
      </div>
      {offset > 0 && (
        <Sequence durationInFrames={offset} layout="none">
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 50,
              paddingLeft: 640,
              opacity: interpolate(frame, [offset - 8, offset], [1, 0], clamp),
            }}
          >
            <Appear>
              <div style={{ display: "flex", gap: 40 }}>
                <SpeakerIcon size={110} />
                <MicIcon size={110} />
              </div>
            </Appear>
            <Appear delay={10}>
              <div style={{ fontSize: 64, fontWeight: 700 }}>
                Тыңдаңыз да, қайталаңыз
              </div>
            </Appear>
          </div>
        </Sequence>
      )}
      {items.map((item, i) => {
        const s = slots[i];
        const len = s.listen + s.speak;
        return (
          <Sequence
            key={item.en}
            from={s.from}
            durationInFrames={len}
            layout="none"
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: interpolate(
                  frame - s.from,
                  [len - 8, len],
                  [1, 0],
                  clamp,
                ),
              }}
            >
              <PracticeItem item={item} listen={s.listen} />
            </div>
          </Sequence>
        );
      })}
      <div
        style={{
          position: "absolute",
          bottom: 90,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 14,
          paddingLeft: 640,
          opacity: frame >= (slots[0]?.from ?? 0) ? 1 : 0,
        }}
      >
        {items.map((_, i) => (
          <div
            key={i}
            style={{
              width: i === current ? 40 : 14,
              height: 14,
              borderRadius: 14,
              background: i <= current ? theme.ink : theme.line,
            }}
          />
        ))}
      </div>
    </>
  );
};
