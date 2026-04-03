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
export const GRID_COLS = 3;

export const encodePosition = (row: number, col: number): GridPosition =>
  row * GRID_COLS + col;

export const decodePosition = (pos: GridPosition): { row: number; col: number } => ({
  row: Math.floor(pos / GRID_COLS),
  col: pos % GRID_COLS,
});

// ─── Block (Discriminated Union) ─────────────────────────────────────────────
interface BaseBlock {
  readonly id: string;
  readonly position: GridPosition;
  title: string;
}

export interface LineChartBlock extends BaseBlock {
  readonly type: 'line-chart';
  data: DataPoint[];
}

export interface BarChartBlock extends BaseBlock {
  readonly type: 'bar-chart';
  data: DataPoint[];
}

export interface TextBlock extends BaseBlock {
  readonly type: 'text';
  content: string;
}

export type Block = LineChartBlock | BarChartBlock | TextBlock;

// ─── Widget Registry Types ───────────────────────────────────────────────────
export interface WidgetRegistryEntry {
  readonly badgeLabel: string;
  readonly badgeColorVar: string;
  readonly badgeBgVar: string;
  readonly defaultTitle: string;
  readonly component: React.ComponentType<{ block: Block }>;
}
