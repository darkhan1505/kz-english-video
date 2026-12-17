import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { theme } from "../theme";

/** Плавное появление снизу через `delay` кадров. */
export const Appear: React.FC<{
  delay?: number;
  dy?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ delay = 0, dy = 18, style, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: frame - delay,
    fps,
    config: { damping: 200 },
    durationInFrames: 18,
  });
  return (
    <div style={{ opacity: p, translate: `0px ${(1 - p) * dy}px`, ...style }}>
      {children}
    </div>
  );
};

const SceneDuration = React.createContext(0);

/** Длина текущей сцены в кадрах. */
export const useSceneDuration = () => React.useContext(SceneDuration);

/** Фон сцены: бежевый, метка урока в углу, мягкое затухание в конце сцены. */
export const Scene: React.FC<{
  label: string;
  duration: number;
  children: React.ReactNode;
}> = ({ label, duration, children }) => {
  const frame = useCurrentFrame();
  const durationInFrames = duration;
  const fade = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg,
        fontFamily: theme.font,
        color: theme.ink,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 36,
          right: 56,
          fontSize: 22,
          fontWeight: 500,
          color: theme.muted,
        }}
      >
        {label}
      </div>
      <SceneDuration.Provider value={duration}>
        <AbsoluteFill style={{ opacity: fade }}>{children}</AbsoluteFill>
      </SceneDuration.Provider>
    </AbsoluteFill>
  );
};

type ChipKind = "blue" | "amber" | "plain";

const chipColors: Record<ChipKind, [string, string, string]> = {
  blue: [theme.blueBg, theme.blueBorder, theme.blue],
  amber: [theme.amberBg, theme.amberBorder, theme.amber],
  plain: [theme.card, theme.cardBorder, theme.ink],
};

/** Плашка-«таблетка»: синяя для английского, янтарная для казахского. */
export const Chip: React.FC<{
  kind?: ChipKind;
  size?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ kind = "plain", size = 40, children, style }) => {
  const [bg, border, color] = chipColors[kind];
  return (
    <span
      style={{
        display: "inline-block",
        background: bg,
        border: `2px solid ${border}`,
        color,
        fontSize: size,
        fontWeight: 700,
        padding: `${size * 0.18}px ${size * 0.5}px`,
        borderRadius: size,
        lineHeight: 1.15,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </span>
  );
};

/** Подсказка произношения кириллицей над словом. */
export const Pron: React.FC<{ text: string; delay?: number }> = ({
  text,
  delay = 0,
}) => (
  <Appear delay={delay} dy={8}>
    <Chip kind="amber" size={30}>
      {text}
    </Chip>
  </Appear>
);

/** Кружок персонажа с буквой. */
export const Avatar: React.FC<{
  letter: string;
  kind?: "blue" | "amber";
  size?: number;
  active?: number; // 0..1 подсветка говорящего
}> = ({ letter, kind = "blue", size = 110, active = 0 }) => {
  const color = kind === "blue" ? theme.blue : theme.amber;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size,
        border: `${3 + active * 2}px solid ${color}`,
        background: theme.card,
        color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.42,
        fontWeight: 700,
        boxShadow: `0 0 ${active * 36}px ${color}55`,
        scale: String(1 + active * 0.06),
      }}
    >
      {letter}
    </div>
  );
};

export const Arrow: React.FC<{ size?: number }> = ({ size = 56 }) => (
  <svg width={size} height={size * 0.6} viewBox="0 0 50 30">
    <path
      d="M2 15 H44 M32 4 L46 15 L32 26"
      fill="none"
      stroke={theme.muted}
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Динамик: «слушаем». */
export const SpeakerIcon: React.FC<{ size?: number }> = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48">
    <path
      d="M8 19h7l10-8v26l-10-8H8z"
      fill={theme.amber}
      strokeLinejoin="round"
    />
    <path
      d="M31 18c2 1.6 3 3.6 3 6s-1 4.4-3 6M36 13c3.4 2.8 5 6.4 5 11s-1.6 8.2-5 11"
      fill="none"
      stroke={theme.amber}
      strokeWidth={3.5}
      strokeLinecap="round"
    />
  </svg>
);

export const MicIcon: React.FC<{ size?: number }> = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48">
    <rect x="17" y="6" width="14" height="24" rx="7" fill={theme.ink} />
    <path
      d="M11 23c0 7.2 5.8 13 13 13s13-5.8 13-13M24 36v7M17 43h14"
      fill="none"
      stroke={theme.ink}
      strokeWidth={3.5}
      strokeLinecap="round"
    />
  </svg>
);

/** Слово с выделенной частью: "Good **morning**". */
export const Highlight: React.FC<{
  text: string;
  mark?: string;
  size: number;
  color?: string;
}> = ({ text, mark, size, color = theme.blue }) => {
  if (!mark || !text.includes(mark)) {
    return (
      <span style={{ fontSize: size, fontWeight: 700, color }}>{text}</span>
    );
  }
  const [before, after] = text.split(mark);
  return (
    <span style={{ fontSize: size, fontWeight: 700 }}>
      {before}
      <span style={{ color }}>{mark}</span>
      {after}
    </span>
  );
};
