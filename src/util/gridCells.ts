import { Block, BlocksMap, CellState, GRID_COLS } from "../types";

const DEFAULT_ROWS = 2;

export function getCellCount(blocks: BlocksMap): number {
  const keys = Array.from(blocks.keys());
  const lastOccupied = keys.length > 0 ? Math.max(...keys) : -1;
  const occupiedCells = Math.ceil((lastOccupied + 1) / GRID_COLS) * GRID_COLS;
  return Math.max(occupiedCells, DEFAULT_ROWS * GRID_COLS);
}

export function getCellState(
  block: Block | undefined,
  position: number,
  draggedPositionId: number | null,
  hoveredPositionId: number | null,
): CellState {
  if (position === draggedPositionId) return "dragging";
  if (position === hoveredPositionId) return block ? "drop-error" : "drop-allowed";
  return block ? "occupied" : "empty";
}
