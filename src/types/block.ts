import type React from 'react';

// ─── BLOCK_TYPE const object ─────────────────────────────────────────────────
export const BLOCK_TYPE = {
  LineChart: 'line-chart',
  BarChart:  'bar-chart',
  Text:      'text',
} as const;

export type BlockType = typeof BLOCK_TYPE[keyof typeof BLOCK_TYPE];
export const ALL_BLOCK_TYPES = Object.values(BLOCK_TYPE) as BlockType[];

// ─── Data Shapes ─────────────────────────────────────────────────────────────
export interface DataPoint {
  readonly label: string;
  readonly value: number;
}

// ─── Position Encoding ───────────────────────────────────────────────────────
export type GridPosition = number;
export type BlocksMap = Map<GridPosition, Block>;
export const GRID_COLS = 3;

// ─── Block (Discriminated Union) ─────────────────────────────────────────────
interface BaseBlock {
  readonly id: string;
  readonly position: GridPosition;
  title: string;
}

interface LineChartBlock extends BaseBlock {
  readonly type: 'line-chart';
  data: DataPoint[];
}

interface BarChartBlock extends BaseBlock {
  readonly type: 'bar-chart';
  data: DataPoint[];
}

interface TextBlock extends BaseBlock {
  readonly type: 'text';
  content: string;
}

export type Block = LineChartBlock | BarChartBlock | TextBlock;

// ─── Widget Registry Types ───────────────────────────────────────────────────
export interface WidgetRegistryEntry {
  readonly badgeLabel: string;
  readonly badgeColorVar: string;
  readonly defaultTitle: string;
  readonly component: React.ComponentType<{ block: Block }>;
}
