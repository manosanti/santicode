/** Open smile used as the hero art of the dentist model. Decorative. */

const WIDTH = 720;
const HEIGHT = 470;

/** Widths from the middle to the corner: incisors, canine, premolars. */
const TEETH = [92, 74, 66, 58, 50];

/** Height of the upper lip at a given x: a shallow curve that dips in the middle. */
const lip = (x: number) => 40 + 78 * (1 - ((x - WIDTH / 2) / (WIDTH / 2)) ** 2);

const rows = TEETH.flatMap((width, i) => {
  const offset = TEETH.slice(0, i).reduce((sum, w) => sum + w + 5, 2.5);
  const height = 158 - i * 15;
  return [WIDTH / 2 + offset, WIDTH / 2 - offset - width].map((x) => ({
    x,
    y: lip(x + width / 2) - 24,
    width,
    height: height + 24,
  }));
});

const MOUTH = `M10 40Q${WIDTH / 2} 196 ${WIDTH - 10} 40C${WIDTH - 40} 300 ${WIDTH - 170} ${HEIGHT} ${WIDTH / 2} ${HEIGHT}S40 300 10 40Z`;

export function Smile({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true" className={className}>
      <defs>
        <clipPath id="smile-mouth">
          <path d={MOUTH} />
        </clipPath>
      </defs>
      <path d={MOUTH} fill="#07201a" />
      <g clipPath="url(#smile-mouth)">
        <ellipse cx={WIDTH / 2} cy={HEIGHT + 34} rx="216" ry="150" fill="#ff7f61" />
        <path d={`M${WIDTH / 2} ${HEIGHT - 104}V${HEIGHT}`} stroke="#e5644a" strokeWidth="9" strokeLinecap="round" />
        {rows.map((tooth) => (
          <rect key={tooth.x} {...tooth} rx="24" fill="#fff" />
        ))}
      </g>
      <path d={`M10 40Q${WIDTH / 2} 196 ${WIDTH - 10} 40`} fill="none" stroke="#ff7f61" strokeWidth="20" strokeLinecap="round" />
    </svg>
  );
}
