import { data } from "./data";
import type { Entry } from "./entry";
import { forms } from "./forms";
import { layout } from "./layout";
import { navigation } from "./navigation";
import { overlays } from "./overlays";

export { CATEGORIES, type Category, type Entry } from "./entry";

export const ENTRIES: Entry[] = [...forms, ...data, ...overlays, ...navigation, ...layout];

export const findEntry = (slug: string): Entry | undefined =>
  ENTRIES.find((entry) => entry.slug === slug);
