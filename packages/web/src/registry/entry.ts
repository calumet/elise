import type * as React from "react";

export const CATEGORIES = ["forms", "data", "overlays", "navigation", "layout"] as const;

export type Category = (typeof CATEGORIES)[number];

export type Entry = {
  slug: string;
  name: string;
  category: Category;
  source?: string;
  span?: "wide" | "tall" | "large" | "full";
  Preview: React.ComponentType;
  Detail?: React.ComponentType;
};
