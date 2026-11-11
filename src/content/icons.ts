/**
 * Local copies of the design's icons (were CDN links in the design):
 * - 3D icons: Microsoft Fluent Emoji (MIT), github.com/microsoft/fluentui-emoji
 * - Tech logos: Devicon (MIT), github.com/devicons/devicon
 */
export const ICONS = {
  backpack: "/images/icons/backpack.png",
  briefcase: "/images/icons/briefcase.png",
  buildingConstruction: "/images/icons/building-construction.png",
  cardFileBox: "/images/icons/card-file-box.png",
  clipboard: "/images/icons/clipboard.png",
  crescentMoon: "/images/icons/crescent-moon.png",
  gear: "/images/icons/gear.png",
  graduationCap: "/images/icons/graduation-cap.png",
  lightBulb: "/images/icons/light-bulb.png",
  package: "/images/icons/package.png",
  puzzlePiece: "/images/icons/puzzle-piece.png",
  receipt: "/images/icons/receipt.png",
  robot: "/images/icons/robot.png",
  rocket: "/images/icons/rocket.png",
  speechBalloon: "/images/icons/speech-balloon.png",
  sportsMedal: "/images/icons/sports-medal.png",
  sun: "/images/icons/sun.png",
} as const;

const tech = (name: string) => `/images/icons/tech/${name}.svg`;

/** Icon for a stack chip. Technologies without an icon render text only. */
export const TECH_ICONS: Record<string, string> = {
  React: tech("react"),
  "Next.js": tech("nextjs"),
  Angular: tech("angular"),
  "Angular 18": tech("angular"),
  "Reactive Forms": tech("angular"),
  TypeScript: tech("typescript"),
  Storybook: tech("storybook"),
  Go: tech("go"),
  "Azure OCR": tech("azure"),
  Figma: tech("figma"),
  RxJS: tech("rxjs"),
  LLM: ICONS.robot,
  SAP: ICONS.cardFileBox,
  "Micro-frontends": ICONS.puzzlePiece,
};
