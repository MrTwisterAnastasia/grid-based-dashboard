import { GridPosition } from '../types';
import { GRID_COLS } from '../types';

export const encodePosition = (row: number, col: number): GridPosition =>
  row * GRID_COLS + col;

export const decodePosition = (pos: GridPosition): { row: number; col: number } => ({
  row: Math.floor(pos / GRID_COLS),
  col: pos % GRID_COLS,
});
