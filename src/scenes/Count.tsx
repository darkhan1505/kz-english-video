import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Appear, Pron } from "../components/ui";
import { theme } from "../theme";

export type CountItem = { n: number; en: string; kz: string; pron: string };

/**
 * Числа сеткой 5 x 2. Каждое число по очереди подсвечивается и звучит:
 * крупная цифра, слово по-английски, произношение и казахское слово.
 * starts: кадр, с которого число активно (по записи голоса).
 */
export const Count: React.FC<{ title: string; items: CountItem[]; starts?: number[] }> = ({ title, items, starts }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = (i: number) => starts?.[i] ?? 30 + i * 60;
  const active = items.reduce((cur, _, i) => (frame >= at(i) ? i : cur), -1);
  const cols = Math.min(5, items.length);
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 44 }}>
      <Appear>
        <div style={{ fontSize: 46, fontWeight: 700, color: theme.ink }}>{title}</div>
      </Appear>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 300px)`, gap: 28 }}>
        {items.map((it, i) => {
          const seen = frame >= at(i);
          const isOn = i === active;
          const pop = spring({ frame: frame - at(i), fps, config: { damping: 14 }, durationInFrames: 20 });
          const scale = isOn ? interpolate(pop, [0, 1], [1, 1.08]) : 1;
          return (
            <div
              key={it.n}
              style={{
                height: 330,
                borderRadius: 30,
                background: isOn ? "#FFFFFF" : theme.card,
                border: `3px solid ${isOn ? theme.blue : theme.cardBorder}`,
                boxShadow: isOn ? "0 18px 50px rgba(21,94,82,0.18)" : "0 8px 24px rgba(60,40,10,0.05)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                opacity: seen ? 1 : 0.35,
                scale: String(scale),
              }}
            >
              <div style={{ fontSize: 120, fontWeight: 700, color: theme.ink, lineHeight: 1 }}>{it.n}</div>
              <div style={{ fontSize: 50, fontWeight: 700, color: seen ? theme.blue : theme.muted }}>{it.en}</div>
              <div style={{ height: 44, display: "flex", alignItems: "center" }}>{isOn ? <Pron text={it.pron} delay={at(i)} /> : null}</div>
              <div style={{ fontSize: 36, fontWeight: 700, color: theme.amber, opacity: seen ? 1 : 0 }}>{it.kz}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
