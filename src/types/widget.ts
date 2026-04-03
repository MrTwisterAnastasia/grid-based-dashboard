import type { ComponentType } from "react";
import type { Block, BlockType } from "./block";
import { BLOCK_TYPE } from "./block";

export interface WidgetRegistryEntry {
  readonly badgeLabel: string;
  readonly badgeColorVar: string;
  readonly defaultTitle: string;
  readonly component: ComponentType<{ block: Block }>;
}

export const DEFAULT_TITLES: Record<BlockType, string> = {
  [BLOCK_TYPE.LineChart]: "Mentions",
  [BLOCK_TYPE.BarChart]: "Sentiment",
  [BLOCK_TYPE.Text]: "Analysis Notes",
};
