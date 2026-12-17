import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Appear, Chip } from "../components/ui";
import { theme } from "../theme";

/** Итог урока: от центрального слова расходятся ветки к изученным фразам. */
export const Recap: React.FC<{ center: string; items: string[] }> = ({
  center,
  items,
}) => {
  const frame = useCurrentFrame();
  const cx = 760;
  const cy = 540;
  const tx = 1140;
  const gap = 140;
  const ys = items.map((_, i) => cy + (i - (items.length - 1) / 2) * gap);

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <svg
        width={1920}
        height={1080}
        style={{ position: "absolute", inset: 0 }}
      >
        {ys.map((y, i) => {
          const d = `M ${cx + 10} ${cy} C ${cx + 200} ${cy}, ${tx - 200} ${y}, ${tx - 20} ${y}`;
          const t = interpolate(frame, [20 + i * 14, 44 + i * 14], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <path
              key={i}
              d={d}
              fill="none"
              stroke={theme.line}
              strokeWidth={3}
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={t}
            />
          );
        })}
      </svg>

      <div
        style={{
          position: "absolute",
          left: cx,
          top: cy,
          translate: "-100% -50%",
        }}
      >
        <Appear>
          <Chip kind="amber" size={56}>
            {center}
          </Chip>
        </Appear>
      </div>

      {items.map((it, i) => (
        <div
          key={it}
          style={{
            position: "absolute",
            left: tx,
            top: ys[i],
            translate: "0 -50%",
          }}
        >
          <Appear delay={38 + i * 14} dy={0}>
            <Chip kind="blue" size={48}>
              {it}
            </Chip>
          </Appear>
        </div>
      ))}
    </div>
  );
};
