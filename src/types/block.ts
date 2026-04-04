// ─── BLOCK_TYPE const object ─────────────────────────────────────────────────
export const BLOCK_TYPE = {
  LineChart: "line-chart",
  BarChart: "bar-chart",
  Text: "text",
} as const;

export type BlockType = (typeof BLOCK_TYPE)[keyof typeof BLOCK_TYPE];
export const ALL_BLOCK_TYPES = Object.values(BLOCK_TYPE) as BlockType[];

// ─── Data Shapes ─────────────────────────────────────────────────────────────
export interface DataPoint {
  readonly label: string;
  readonly value: number;
}

// ─── Block (Discriminated Union) ─────────────────────────────────────────────
interface BaseBlock {
  readonly id: string;
  title: string;
}

interface LineChartBlock extends BaseBlock {
  readonly type: "line-chart";
  data: DataPoint[];
}

interface BarChartBlock extends BaseBlock {
  readonly type: "bar-chart";
  data: DataPoint[];
}

interface TextBlock extends BaseBlock {
  readonly type: "text";
  content: string;
}

export type Block = LineChartBlock | BarChartBlock | TextBlock;
