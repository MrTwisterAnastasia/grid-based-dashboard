import type { ComponentType } from "react";
import type { Block } from "./block";

export interface WidgetRegistryEntry {
  readonly badgeLabel: string;
  readonly badgeColorVar: string;
  readonly defaultTitle: string;
  readonly component: ComponentType<{ block: Block }>;
}
