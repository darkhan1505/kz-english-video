import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Background, Bg, Bread, ShopCounter } from "../components/Backgrounds";
import { Character, CharacterKind } from "../components/Character";
import { theme } from "../theme";

export type StoryActor = { id: CharacterKind; x: number; facing: 1 | -1 };
export type StoryBeat = {
  at: number; // секунда начала
  actor: CharacterKind;
  walkTo?: number; // идти к точке x
  dur?: number; // длительность ходьбы, сек
  say?: string; // реплика (английский)
  kz?: string; // перевод под репликой
  sayDur?: number; // сколько секунд звучит реплика
  wave?: boolean; // помахать рукой
  face?: 1 | -1; // повернуться
};
/** Предмет, который передают из рук в руки (сейчас: хлеб). */
export type StoryProp = {
  kind: "bread";
  at: number;
  fromX: number;
  toX: number;
  dur?: number;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.inOut(Easing.cubic);
const GROUND = 120; // отступ ног от низа кадра
const HEIGHT = 620; // рост персонажа

export const Bubble: React.FC<{
  text: string;
  kz?: string;
  t: number;
  size?: number;
}> = ({ text, kz, t, size = 54 }) => {
  const s = interpolate(t, [0, 8], [0.6, 1], {
    ...clamp,
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });
  return (
    <div
      style={{
        position: "absolute",
        bottom: "100%",
        left: "50%",
        translate: "-50% -10px",
        scale: String(s),
        opacity: interpolate(t, [0, 5], [0, 1], clamp),
        transformOrigin: "bottom center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "#fff",
          border: `3px solid ${theme.ink}`,
          borderRadius: 30,
          padding: "16px 34px",
          fontSize: size,
          fontWeight: 700,
          whiteSpace: "nowrap",
          color: theme.blue,
          textAlign: "center",
        }}
      >
        {text}
        {kz && (
          <div
            style={{
              fontSize: size * 0.56,
              fontWeight: 600,
              color: theme.amber,
              marginTop: 4,
            }}
          >
            {kz}
          </div>
        )}
      </div>
      <svg width={40} height={26} style={{ marginTop: -3 }}>
        <path
          d="M2 0 L20 24 L38 0"
          fill="#fff"
          stroke={theme.ink}
          strokeWidth={3}
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

/** Сценка: персонажи ходят, машут и говорят по списку событий (beats). */
export const Story: React.FC<{
  bg: Bg;
  actors: StoryActor[];
  beats: StoryBeat[];
  props?: StoryProp[];
}> = ({ bg, actors, beats, props = [] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = (s: number) => s * fps;

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Background bg={bg} />
      {actors.map((a) => {
        const mine = beats.filter((b) => b.actor === a.id);
        let x = a.x;
        let facing = a.facing;
        let walking = false;
        let wave = 0;
        let talking = false;
        let bubble: { b: StoryBeat; t: number } | null = null;

        for (const b of mine) {
          const s = sec(b.at);
          if (b.walkTo !== undefined && frame >= s) {
            const e = s + sec(b.dur ?? 2);
            const from = x;
            facing = b.walkTo > from ? 1 : -1;
            x = interpolate(frame, [s, e], [from, b.walkTo], {
              ...clamp,
              easing: ease,
            });
            if (frame < e) walking = true;
          }
          if (b.face && frame >= s) facing = b.face;
          if (b.wave) {
            wave = Math.max(
              wave,
              interpolate(
                frame,
                [s, s + 6, s + sec(1.6), s + sec(1.6) + 8],
                [0, 1, 1, 0],
                clamp,
              ),
            );
          }
          if (b.say) {
            const d = sec(b.sayDur ?? 1.4);
            if (frame >= s && frame < s + d) talking = true;
            // облачко исчезает, когда начинается следующая реплика (любого персонажа)
            const next = beats
              .filter((o) => o.say && sec(o.at) > s)
              .reduce((m, o) => Math.min(m, sec(o.at)), Infinity);
            const end = Math.min(s + d + sec(1.2), next - 2);
            if (frame >= s && frame < end) bubble = { b, t: frame - s };
          }
        }

        return (
          <div
            key={a.id}
            style={{
              position: "absolute",
              left: x,
              bottom: GROUND,
              translate: "-50% 0",
            }}
          >
            {bubble && (
              <Bubble text={bubble.b.say!} kz={bubble.b.kz} t={bubble.t} />
            )}
            <Character
              kind={a.id}
              height={HEIGHT}
              facing={facing}
              walking={walking}
              wave={wave}
              talking={talking}
            />
          </div>
        );
      })}

      {bg === "shop" && <ShopCounter />}

      {props.map((p, i) => {
        const s = sec(p.at);
        const e = s + sec(p.dur ?? 1);
        const k = interpolate(frame, [s, e], [0, 1], {
          ...clamp,
          easing: ease,
        });
        const x = p.fromX + (p.toX - p.fromX) * k;
        const bottom = interpolate(k, [0, 0.5, 1], [365, 470, 330]);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              bottom,
              translate: "-50% 0",
            }}
          >
            <Bread />
          </div>
        );
      })}
    </div>
  );
};
