import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { AIDOS_HAT } from "./aidosHat";

// Персонажи в стиле SpeakQaz: мультяшные, с тёмным контуром, большие глаза с бликами.
// Айдос: мальчик 8-10 лет в коричневой тюбетейке (образ из aidos-final.svg, не менять).
// Взрослые: турист Том, гид Эмма, продавец Болат, мама Айдоса Сауле.
export type CharacterKind = "aidos" | "emma" | "seller" | "tom" | "mom";

const OUT = "#3A2618";
const SW = 3;

interface Look {
  kid: boolean;
  skin: string;
  hair: string;
  shirt: string;
  pants: string;
  shoes: string;
  sole: string;
}

const looks: Record<CharacterKind, Look> = {
  aidos: { kid: true, skin: "#F5C9A0", hair: "#2E211B", shirt: "#FFF4E0", pants: "#2F4A63", shoes: "#FFFFFF", sole: "#F5B014" },
  tom: { kid: false, skin: "#F7D7C0", hair: "#E6BE58", shirt: "#E8705A", pants: "#8C8F66", shoes: "#7A4E2D", sole: "#5A381F" },
  emma: { kid: false, skin: "#F6D3B8", hair: "#A0502C", shirt: "#F59E3A", pants: "#3E5A7A", shoes: "#6B3B26", sole: "#4A2818" },
  seller: { kid: false, skin: "#E8B48C", hair: "#8C8580", shirt: "#3F9A72", pants: "#3A3A40", shoes: "#2E2A28", sole: "#1C1A18" },
  mom: { kid: false, skin: "#E9B993", hair: "#4E3B34", shirt: "#9C4F7E", pants: "#4A3F4E", shoes: "#3A2A2A", sole: "#241818" },
};

// Геометрия в координатах viewBox 0 0 260 440: у ребёнка большая голова, у взрослых тело длиннее.
const G = {
  kid: { head: [130, 146, 64, 60], ear: 14, eyes: [108, 152, 10, 12], neck: [120, 196, 20, 30], hip: 300, legLen: 86, shoulder: 236, shX: 34, armLen: 62, hand: 10.5 },
  adult: { head: [130, 92, 52, 49], ear: 10, eyes: [113, 96, 7, 8.5], neck: [120, 132, 20, 30], hip: 296, legLen: 98, shoulder: 168, shX: 40, armLen: 108, hand: 11 },
} as const;

/**
 * Персонаж в SVG. Всё движение считается от кадра:
 * walking - шаги, wave (0..1) - поднятая рука машет, talking - рот открывается, моргание само.
 * Лицо смотрит вправо; facing=-1 отражает персонажа.
 */
export const Character: React.FC<{
  kind: CharacterKind;
  height?: number;
  facing?: 1 | -1;
  walking?: boolean;
  wave?: number;
  talking?: boolean;
}> = ({ kind, height = 520, facing = 1, walking = false, wave = 0, talking = false }) => {
  const frame = useCurrentFrame();
  const c = looks[kind];
  const g = c.kid ? G.kid : G.adult;
  // ребёнок ниже взрослых
  const h = c.kid ? height * 0.8 : height;
  const step = walking ? Math.sin(frame / 3.2) : 0;
  const bob = walking ? Math.abs(Math.cos(frame / 3.2)) * -6 : Math.sin(frame / 25) * 1.5;
  const blink = frame % 96 < 4 ? 0.12 : 1;
  const mouth = talking ? interpolate(Math.sin(frame / 2.2), [-1, 1], [3, 13]) : 0;
  const waveAngle = -150 * wave + wave * Math.sin(frame / 4) * 18;
  const backArm = walking ? -step * 18 : 6;
  const [hx, hy, hr, hry] = g.head;
  const [ex, ey, erx, ery] = g.eyes;
  const look = 3; // глаза чуть повёрнуты в сторону взгляда

  const leg = (dx: number, angle: number) => {
    const x = 130 + dx;
    const y2 = g.hip + g.legLen;
    return (
      <g transform={`rotate(${angle} ${x} ${g.hip})`}>
        <rect x={x - 12} y={g.hip - 4} width={24} height={g.legLen + 4} rx={6} fill={c.pants} stroke={OUT} strokeWidth={SW} />
        <path d={`M${x - 16} ${y2 + 18} C${x - 16} ${y2 + 4} ${x - 8} ${y2 - 2} ${x + 2} ${y2 - 2} L${x + 12} ${y2 - 2} C${x + 22} ${y2 - 2} ${x + 26} ${y2 + 8} ${x + 26} ${y2 + 18} Z`} fill={c.shoes} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        <path d={`M${x - 15} ${y2 + 18} L${x + 25} ${y2 + 18}`} stroke={c.sole} strokeWidth={5} strokeLinecap="round" />
      </g>
    );
  };

  // рука: рукав (цвет одежды) и кисть; у ребёнка короткий рукав
  const arm = (sx: number, angle: number) => {
    const y2 = g.shoulder + g.armLen;
    const sleeveEnd = c.kid ? g.shoulder + 22 : y2 - 6;
    return (
      <g transform={`rotate(${angle} ${sx} ${g.shoulder})`}>
        <path d={`M${sx} ${g.shoulder} L${sx} ${y2}`} stroke={OUT} strokeWidth={c.kid ? 19 : 24} strokeLinecap="round" />
        <path d={`M${sx} ${g.shoulder} L${sx} ${y2}`} stroke={c.skin} strokeWidth={c.kid ? 13 : 18} strokeLinecap="round" />
        <path d={`M${sx} ${g.shoulder} L${sx} ${sleeveEnd}`} stroke={OUT} strokeWidth={c.kid ? 25 : 26} strokeLinecap="round" />
        <path d={`M${sx} ${g.shoulder} L${sx} ${sleeveEnd}`} stroke={c.shirt} strokeWidth={c.kid ? 19 : 20} strokeLinecap="round" />
        <circle cx={sx} cy={y2 + 4} r={g.hand} fill={c.skin} stroke={OUT} strokeWidth={SW - 0.4} />
      </g>
    );
  };

  const torso = c.kid ? (
    <>
      <path d="M100 222 C90 226 88 238 88 252 L98 256 L100 312 L160 312 L162 256 L172 252 C172 238 170 226 160 222 C150 230 110 230 100 222 Z" fill={c.shirt} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M108 222 C116 236 144 236 152 222" fill="none" stroke={OUT} strokeWidth={9} strokeLinecap="round" />
      <path d="M108 222 C116 236 144 236 152 222" fill="none" stroke="#8A5530" strokeWidth={5} strokeLinecap="round" />
      <path d="M110 224 C118 234 142 234 150 224" fill="none" stroke="#F5B014" strokeWidth={1.6} strokeDasharray="3 3" />
    </>
  ) : kind === "mom" ? (
    <path d="M88 172 C88 158 102 154 116 154 L144 154 C158 154 172 158 172 172 L184 330 C150 340 110 340 76 330 Z" fill={c.shirt} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
  ) : (
    <path d="M88 172 C88 158 102 154 116 154 L144 154 C158 154 172 158 172 172 L168 302 L92 302 Z" fill={c.shirt} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
  );

  const extras = (() => {
    switch (kind) {
      case "tom": // лямки рюкзака туриста
        return <path d="M102 158 L104 250 M158 158 L156 250" stroke="#6B4E31" strokeWidth={9} strokeLinecap="round" />;
      case "seller": // белый фартук
        return <path d="M100 186 L160 186 L164 300 L96 300 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={SW - 0.5} strokeLinejoin="round" />;
      case "mom": // жёлтый платок на плечах
        return <path d="M98 154 L130 196 L162 154 C150 164 110 164 98 154 Z" fill="#F5B014" stroke={OUT} strokeWidth={SW - 0.5} strokeLinejoin="round" />;
      case "emma": // бейдж гида
        return <rect x={140} y={196} width={20} height={26} rx={4} fill="#FFFFFF" stroke={OUT} strokeWidth={2} />;
      default:
        return null;
    }
  })();

  // волосы позади головы (длинные у Эммы, пучок у мамы)
  const backHair =
    kind === "emma" ? (
      <path d={`M${hx - 52} ${hy - 6} C${hx - 62} ${hy + 50} ${hx - 52} ${hy + 84} ${hx - 30} ${hy + 84} L${hx + 30} ${hy + 84} C${hx + 52} ${hy + 84} ${hx + 62} ${hy + 50} ${hx + 52} ${hy - 6} Z`} fill={c.hair} stroke={OUT} strokeWidth={SW} />
    ) : kind === "mom" ? (
      <circle cx={hx - 30} cy={hy - 46} r={20} fill={c.hair} stroke={OUT} strokeWidth={SW} />
    ) : null;

  const frontHair = (() => {
    switch (kind) {
      case "aidos":
        return <path d="M67 140 C66 124 74 114 86 114 L174 114 C186 114 194 124 193 140 C187 132 181 131 175 134 C172 125 164 123 158 128 C152 119 142 119 136 126 C128 117 116 119 112 128 C106 122 96 124 94 133 C86 128 75 132 67 140 Z" fill={c.hair} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />;
      case "tom": // светлая чёлка набок
        return <path d={`M${hx - 48} ${hy - 4} C${hx - 50} ${hy - 44} ${hx - 20} ${hy - 56} ${hx + 6} ${hy - 52} C${hx + 34} ${hy - 50} ${hx + 52} ${hy - 30} ${hx + 48} ${hy - 4} C${hx + 30} ${hy - 26} ${hx} ${hy - 28} ${hx - 20} ${hy - 22} C${hx - 30} ${hy - 18} ${hx - 40} ${hy - 12} ${hx - 48} ${hy - 4} Z`} fill={c.hair} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />;
      case "seller": // седые короткие волосы
        return <path d={`M${hx - 47} ${hy - 6} C${hx - 48} ${hy - 44} ${hx - 22} ${hy - 50} ${hx} ${hy - 50} C${hx + 22} ${hy - 50} ${hx + 48} ${hy - 44} ${hx + 47} ${hy - 6} C${hx + 38} ${hy - 22} ${hx + 20} ${hy - 30} ${hx} ${hy - 30} C${hx - 20} ${hy - 30} ${hx - 38} ${hy - 22} ${hx - 47} ${hy - 6} Z`} fill={c.hair} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />;
      default: // Эмма и мама: волосы с пробором
        return <path d={`M${hx - 50} ${hy + 4} C${hx - 54} ${hy - 44} ${hx - 20} ${hy - 54} ${hx} ${hy - 52} C${hx + 20} ${hy - 54} ${hx + 54} ${hy - 44} ${hx + 50} ${hy + 4} C${hx + 44} ${hy - 20} ${hx + 24} ${hy - 32} ${hx + 4} ${hy - 34} C${hx - 16} ${hy - 30} ${hx - 40} ${hy - 20} ${hx - 50} ${hy + 4} Z`} fill={c.hair} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />;
    }
  })();

  const eye = (x: number) => (
    <g>
      <ellipse cx={x + look} cy={ey} rx={erx} ry={ery * blink} fill="#3B2416" />
      {blink > 0.5 && (
        <>
          <circle cx={x + look + erx * 0.35} cy={ey - ery * 0.4} r={erx * 0.4} fill="#fff" />
          <circle cx={x + look - erx * 0.3} cy={ey + ery * 0.45} r={erx * 0.18} fill="#fff" />
        </>
      )}
    </g>
  );
  const ex2 = 260 - ex;
  const mx = hx + look;
  const my = c.kid ? 182 : 118;

  return (
    <svg width={h * (260 / 440)} height={h} viewBox="0 0 260 440" style={{ overflow: "visible", transform: `scaleX(${facing})` }}>
      <ellipse cx={130} cy={c.kid ? 410 : 414} rx={62} ry={9} fill="rgba(20,50,40,0.14)" />
      <g transform={`translate(0 ${bob})`}>
        {kind === "emma" && backHair}
        {leg(-13, step * 22)}
        {leg(13, -step * 22)}
        {arm(130 - g.shX, backArm)}
        {torso}
        {extras}
        {arm(130 + g.shX, waveAngle - 4)}

        {/* шея и голова */}
        <rect x={g.neck[0]} y={g.neck[1]} width={g.neck[2]} height={g.neck[3]} fill={c.skin} stroke={OUT} strokeWidth={SW} />
        {kind !== "emma" && backHair}
        <circle cx={hx - hr - 2} cy={hy + 6} r={g.ear} fill={c.skin} stroke={OUT} strokeWidth={SW} />
        <circle cx={hx + hr + 2} cy={hy + 6} r={g.ear} fill={c.skin} stroke={OUT} strokeWidth={SW} />
        <ellipse cx={hx} cy={hy} rx={hr} ry={hry} fill={c.skin} stroke={OUT} strokeWidth={SW} />
        {frontHair}
        {kind === "aidos" && <g dangerouslySetInnerHTML={{ __html: AIDOS_HAT }} />}

        {/* лицо */}
        <path d={`M${ex - erx - 1 + look} ${ey - ery - 8} C${ex - 4 + look} ${ey - ery - 13} ${ex + 6 + look} ${ey - ery - 13} ${ex + erx + 2 + look} ${ey - ery - 9} M${ex2 - erx - 2 + look} ${ey - ery - 9} C${ex2 - 6 + look} ${ey - ery - 13} ${ex2 + 4 + look} ${ey - ery - 13} ${ex2 + erx + 1 + look} ${ey - ery - 8}`} fill="none" stroke={kind === "seller" ? "#6E6762" : OUT} strokeWidth={c.kid ? 4.5 : 3.5} strokeLinecap="round" />
        {eye(ex)}
        {eye(ex2)}
        <ellipse cx={ex - 16} cy={ey + (c.kid ? 22 : 16)} rx={c.kid ? 10 : 8} ry={c.kid ? 6 : 5} fill="#F08F86" opacity={0.45} />
        <ellipse cx={ex2 + 16} cy={ey + (c.kid ? 22 : 16)} rx={c.kid ? 10 : 8} ry={c.kid ? 6 : 5} fill="#F08F86" opacity={0.45} />
        {kind === "aidos" && (
          <g fill="#C98A5E" opacity={0.7}>
            <circle cx={90} cy={168} r={1.6} /><circle cx={96} cy={172} r={1.6} /><circle cx={89} cy={175} r={1.6} />
            <circle cx={170} cy={168} r={1.6} /><circle cx={164} cy={172} r={1.6} /><circle cx={171} cy={175} r={1.6} />
          </g>
        )}
        <path d={`M${mx - 4} ${my - 14} C${mx - 2} ${my - 11} ${mx + 2} ${my - 11} ${mx + 4} ${my - 14}`} fill="none" stroke={OUT} strokeWidth={2.5} strokeLinecap="round" />
        {kind === "seller" && <path d={`M${mx - 16} ${my - 6} C${mx - 8} ${my - 12} ${mx + 8} ${my - 12} ${mx + 16} ${my - 6} C${mx + 8} ${my - 4} ${mx - 8} ${my - 4} ${mx - 16} ${my - 6} Z`} fill="#6E6762" stroke={OUT} strokeWidth={2} />}
        {talking ? (
          <ellipse cx={mx} cy={my + 2} rx={c.kid ? 13 : 10} ry={mouth / 2 + 2} fill="#8E3B32" stroke={OUT} strokeWidth={2.5} />
        ) : c.kid ? (
          <>
            <path d="M114 178 C118 196 146 196 150 178 C140 182 124 182 114 178 Z" fill="#8E3B32" stroke={OUT} strokeWidth={2.5} strokeLinejoin="round" transform={`translate(${look - 2} 0)`} />
            <path d="M117 179.5 C127 182.5 137 182.5 147 179.5 L146 183.5 C137 186 127 186 118 183.5 Z" fill="#fff" transform={`translate(${look - 2} 0)`} />
          </>
        ) : (
          <path d={`M${mx - 11} ${my} C${mx - 5} ${my + 8} ${mx + 5} ${my + 8} ${mx + 11} ${my}`} fill="none" stroke={OUT} strokeWidth={3} strokeLinecap="round" />
        )}
        {kind === "mom" && (
          <>
            <circle cx={hx - hr - 2} cy={hy + 20} r={3.5} fill="#F5B014" stroke={OUT} strokeWidth={1.5} />
            <circle cx={hx + hr + 2} cy={hy + 20} r={3.5} fill="#F5B014" stroke={OUT} strokeWidth={1.5} />
          </>
        )}
      </g>
    </svg>
  );
};
