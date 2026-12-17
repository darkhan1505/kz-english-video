import React from "react";

// Фоны в стиле SpeakQaz: мультяшные, с мягким контуром, зелёный и жёлтый как на сайте,
// казахский узор «қошқар мүйіз» как акцент.
export type Bg = "street" | "shop";

const OUT = "#3A2618";
const TEAL = "#155E52";
const TEAL2 = "#1E7A68";
const YELLOW = "#F9B517";

/** Узор «қошқар мүйіз»: бараньи рога, завитые наружу. */
const HORN =
  "M0 10 L0 -14 M0 10 C-2 -2 -10 -8 -18 -4 C-26 0 -24 12 -16 12 C-10 12 -10 4 -14 4 M0 10 C2 -2 10 -8 18 -4 C26 0 24 12 16 12 C10 12 10 4 14 4";

const Horn: React.FC<{ x: number; y: number; s?: number; color?: string; w?: number; rot?: number }> = ({ x, y, s = 1, color = YELLOW, w = 4, rot = 0 }) => (
  <path d={HORN} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill="none" stroke={color} strokeWidth={w / s} strokeLinecap="round" strokeLinejoin="round" />
);

const Cloud: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path
    d="M0 40 C-30 40 -30 8 -4 8 C0 -14 34 -18 44 2 C56 -10 84 0 80 22 C100 24 100 40 82 40 Z"
    transform={`translate(${x} ${y}) scale(${s})`}
    fill="#FFFFFF"
    stroke="#BFD9CF"
    strokeWidth={3 / s}
  />
);

const House: React.FC<{ x: number; y: number; w: number; h: number; fill: string; roof: string; cols?: number }> = ({ x, y, w, h, fill, roof, cols = 3 }) => {
  const rows = Math.max(1, Math.floor((h - 60) / 110));
  const ww = 46;
  const gap = (w - cols * ww) / (cols + 1);
  return (
    <g stroke={OUT} strokeWidth={3} strokeLinejoin="round">
      <rect x={x} y={y} width={w} height={h} rx={12} fill={fill} />
      <path d={`M${x - 10} ${y + 6} L${x + w / 2} ${y - 46} L${x + w + 10} ${y + 6} Z`} fill={roof} />
      {Array.from({ length: rows * cols }).map((_, k) => (
        <rect key={k} x={x + gap + (k % cols) * (ww + gap)} y={y + 40 + Math.floor(k / cols) * 110} width={ww} height={62} rx={8} fill="#FFF8E8" />
      ))}
    </g>
  );
};

const Street: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#DDF0E7" />
        <stop offset="1" stopColor="#FBF6EC" />
      </linearGradient>
      <pattern id="skyOrn" width="180" height="150" patternUnits="userSpaceOnUse">
        <path d={HORN} transform="translate(90 75) scale(1.3)" fill="none" stroke={TEAL} strokeWidth={3} strokeLinecap="round" opacity={0.07} />
      </pattern>
    </defs>
    <rect width={1920} height={1080} fill="url(#sky)" />
    <rect width={1920} height={700} fill="url(#skyOrn)" />
    <circle cx={1600} cy={170} r={68} fill={YELLOW} stroke={OUT} strokeWidth={3} />
    <Cloud x={300} y={120} s={1.3} />
    <Cloud x={1150} y={90} s={1} />
    <House x={90} y={420} w={260} h={420} fill="#F3B9A0" roof="#C9564A" />
    <House x={400} y={330} w={230} h={510} fill="#CDE7DE" roof={TEAL2} cols={2} />
    <House x={1260} y={360} w={250} h={480} fill="#F7D98C" roof="#D9862F" cols={2} />
    <House x={1560} y={440} w={290} h={400} fill="#BFE0D3" roof={TEAL} />
    {/* дерево */}
    <g stroke={OUT} strokeWidth={3}>
      <rect x={736} y={600} width={30} height={240} rx={8} fill="#9A6A42" />
      <circle cx={751} cy={560} r={110} fill="#5DB37E" />
      <circle cx={690} cy={620} r={64} fill="#4FA472" />
      <circle cx={820} cy={610} r={58} fill="#68BD88" />
    </g>
    {/* фонарь */}
    <g stroke={OUT} strokeWidth={3}>
      <rect x={1078} y={520} width={14} height={320} rx={6} fill={TEAL} />
      <rect x={1060} y={490} width={50} height={40} rx={10} fill={YELLOW} />
    </g>
    {/* тротуар */}
    <rect x={0} y={820} width={1920} height={260} fill="#EEDFC4" />
    <rect x={0} y={816} width={1920} height={14} fill="#D9C6A4" stroke={OUT} strokeWidth={3} />
    {Array.from({ length: 12 }).map((_, k) => (
      <line key={k} x1={80 + k * 170} y1={880} x2={130 + k * 170} y2={880} stroke="#D9C6A4" strokeWidth={6} strokeLinecap="round" />
    ))}
  </svg>
);

const shelfColors = ["#F59E3A", "#5AA9DD", "#E8705A", "#5DB37E", "#F9B517", "#B48BD6"];

const Shop: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    <rect width={1920} height={1080} fill="#FFF6E3" />
    {/* зелёная панель внизу стены с узором */}
    <rect x={0} y={610} width={1920} height={210} fill={TEAL2} />
    <rect x={0} y={600} width={1920} height={14} fill={YELLOW} stroke={OUT} strokeWidth={3} />
    {Array.from({ length: 11 }).map((_, k) => (
      <Horn key={k} x={90 + k * 180} y={712} s={1.5} w={5} />
    ))}
    {/* вывеска */}
    <g stroke={OUT} strokeWidth={4}>
      <rect x={750} y={54} width={420} height={104} rx={24} fill={TEAL} />
    </g>
    <Horn x={812} y={106} s={0.9} w={4} />
    <Horn x={1108} y={106} s={0.9} w={4} />
    <text x={960} y={126} textAnchor="middle" fontSize={56} fontWeight={800} fill={YELLOW} fontFamily="Nunito">
      SHOP
    </text>
    {/* полки с товарами */}
    {[0, 1, 2].map((r) => (
      <g key={r}>
        {Array.from({ length: 9 }).map((_, k) => (
          <rect key={k} x={1040 + k * 82} y={150 + r * 150} width={58} height={70} rx={10} fill={shelfColors[(k + r * 2) % shelfColors.length]} stroke={OUT} strokeWidth={3} />
        ))}
        <rect x={1016} y={220 + r * 150} width={768} height={18} rx={6} fill="#B97A45" stroke={OUT} strokeWidth={3} />
      </g>
    ))}
    {/* окно */}
    <g stroke={OUT} strokeWidth={4}>
      <rect x={150} y={190} width={440} height={360} rx={22} fill="#D7EFE6" />
      <line x1={370} y1={190} x2={370} y2={550} />
      <line x1={150} y1={370} x2={590} y2={370} />
    </g>
    <path d="M190 230 L250 230 M190 252 L224 252" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />
    {/* пол */}
    <rect x={0} y={820} width={1920} height={260} fill="#EEDFC4" />
    <rect x={0} y={816} width={1920} height={10} fill="#D9C6A4" stroke={OUT} strokeWidth={3} />
  </svg>
);

/** Передний план: прилавок закрывает ноги продавца. */
export const ShopCounter: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    <g stroke={OUT} strokeWidth={4} strokeLinejoin="round">
      <rect x={1020} y={735} width={760} height={240} rx={18} fill="#C88A52" />
      <rect x={1000} y={712} width={800} height={42} rx={14} fill="#9C6235" />
    </g>
    {[1150, 1400, 1650].map((x) => (
      <Horn key={x} x={x} y={850} s={1.6} w={5} color="#FFE3A3" />
    ))}
  </svg>
);

export const Background: React.FC<{ bg: Bg }> = ({ bg }) => (bg === "shop" ? <Shop /> : <Street />);

export const Bread: React.FC<{ size?: number }> = ({ size = 130 }) => (
  <svg width={size} height={size * 0.55} viewBox="0 0 130 72" style={{ overflow: "visible" }}>
    <path d="M8 46 Q8 8 65 8 Q122 8 122 46 Q122 64 100 64 L30 64 Q8 64 8 46 Z" fill="#E0A85E" stroke={OUT} strokeWidth={3.5} />
    {[38, 62, 86].map((x) => (
      <path key={x} d={`M${x} 20 L${x + 10} 40`} stroke="#B97E3A" strokeWidth={5} strokeLinecap="round" />
    ))}
  </svg>
);

/** Фон заставки и концовки, как первый экран сайта: тёмно-зелёный с узором. */
export const HeroBg: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="hero" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#1A6B5D" />
        <stop offset="1" stopColor="#0F4A41" />
      </linearGradient>
      <pattern id="heroOrn" width="160" height="140" patternUnits="userSpaceOnUse">
        <path d={HORN} transform="translate(80 70) scale(1.5)" fill="none" stroke="#FFFFFF" strokeWidth={2.4} strokeLinecap="round" opacity={0.07} />
      </pattern>
    </defs>
    <rect width={1920} height={1080} fill="url(#hero)" />
    <rect width={1920} height={1080} fill="url(#heroOrn)" />
  </svg>
);
