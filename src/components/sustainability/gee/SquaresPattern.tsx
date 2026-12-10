// o = quadrado vazado | T teal, L azul claro, Y amarelo, R vermelho, W vinho, B azul | . = vazio
const rows = [
  "oo..........",
  "o...........",
  "ooooo.o.....",
  "Too.oooo....",
  "o.ooooL.o...",
  "ooY.oooooo..",
  "oooo.ooo.R..",
  "o.ooo.oooo.W",
  "oo.oooBoo.oo",
];

const colors: Record<string, string> = {
  T: "#1BB3BC",
  L: "#9CC3D4",
  Y: "#FECB37",
  R: "#EC0000",
  W: "#9E3667",
  B: "#3366FF",
};

const STEP = 32;
const SIZE = 14;

export function SquaresPattern() {
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${12 * STEP} ${rows.length * STEP}`}
      className="pointer-events-none absolute -left-2 bottom-0 hidden w-[22rem] lg:block"
    >
      {rows.flatMap((row, r) =>
        [...row].map((ch, c) => {
          if (ch === ".") return null;
          const x = c * STEP + 1;
          const y = r * STEP + 1;
          return ch === "o" ? (
            <rect key={`${r}-${c}`} x={x} y={y} width={SIZE} height={SIZE} fill="none" stroke="#1BB3BC" strokeOpacity="0.25" />
          ) : (
            <rect key={`${r}-${c}`} x={x} y={y} width={SIZE} height={SIZE} fill={colors[ch]} />
          );
        })
      )}
    </svg>
  );
}