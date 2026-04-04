import { BlockType, BLOCK_TYPE } from "../types";

export const DEFAULT_TITLES: Record<BlockType, string> = {
  [BLOCK_TYPE.LineChart]: "Mentions",
  [BLOCK_TYPE.BarChart]: "Sentiment",
  [BLOCK_TYPE.Text]: "Analysis Notes",
};
