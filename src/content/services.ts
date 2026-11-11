import { ICONS } from "./icons";

/** Services grid. Text lives in the dictionaries under `services.items[id]`. */
export const SERVICES = [
  { id: "web-systems", icon: ICONS.buildingConstruction },
  { id: "ai-automation", icon: ICONS.robot },
  { id: "complex-ui", icon: ICONS.lightBulb },
  { id: "design-systems", icon: ICONS.package },
] as const;
