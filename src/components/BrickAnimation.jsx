import { useMemo } from "react";

/*
  Tijolo ecológico visto de cima: 12 x 6 módulos, com dois furos de 2 x 2.
  Cada módulo chega de uma posição própria e se encaixa. O resultado final permanece.
*/
const COLS = 12;
const ROWS = 6;
const CELL = 30;
const GAP = 2;
const HOLES = [
  { c: [3, 4], r: [2, 3] },
  { c: [7, 8], r: [2, 3] },
];
const TONES = ["#D9C6A5", "#D2BE9B", "#DDCBAD", "#CFB994"];
const ACCENT = "#243D32";

const isHole = (c, r) =>
  HOLES.some((h) => h.c.includes(c) && h.r.includes(r));

// pseudo-aleatório determinístico (mesma animação em toda carga)
const rand = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export default function BrickAnimation() {
  const blocks = useMemo(() => {
    const list = [];
    let i = 0;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (isHole(c, r)) continue;
        const angle = rand(i + 1) * Math.PI * 2;
        const dist = 140 + rand(i + 7) * 160;
        list.push({
          key: `${c}-${r}`,
          x: c * CELL + GAP / 2,
          y: r * CELL + GAP / 2,
          dx: Math.round(Math.cos(angle) * dist),
          dy: Math.round(Math.sin(angle) * dist),
          rot: Math.round((rand(i + 13) - 0.5) * 140),
          delay: (0.15 + rand(i + 3) * 1.6).toFixed(2),
          fill: (c + r * 5) % 17 === 0 ? ACCENT : TONES[Math.floor(rand(i + 19) * TONES.length)],
        });
        i++;
      }
    }
    return list;
  }, []);

  const W = COLS * CELL;
  const H = ROWS * CELL;

  return (
    <svg
      className="brick"
      viewBox={`-20 -20 ${W + 40} ${H + 40}`}
      role="img"
      aria-label="Blocos modulares se encaixando para formar um tijolo ecológico com dois furos"
    >
      {blocks.map((b) => (
        <rect
          key={b.key}
          className="brick__block"
          x={b.x}
          y={b.y}
          width={CELL - GAP}
          height={CELL - GAP}
          rx="1.5"
          fill={b.fill}
          style={{
            "--dx": `${b.dx}px`,
            "--dy": `${b.dy}px`,
            "--rot": `${b.rot}deg`,
            "--delay": `${b.delay}s`,
          }}
        />
      ))}
    </svg>
  );
}
