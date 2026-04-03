import { Block, BlocksMap, CellState, GRID_COLS } from "../types";

const DEFAULT_ROWS = 2;

export function getCellCount(blocks: BlocksMap): number {
  const keys = Array.from(blocks.keys());
  const lastOccupied = keys.length > 0 ? Math.max(...keys) : -1;
  const occupiedCells = Math.ceil((lastOccupied + 1) / GRID_COLS) * GRID_COLS;
  return Math.max(occupiedCells, DEFAULT_ROWS * GRID_COLS);
}

export type DropState = "allowed" | "error" | "none";

export function getDropState(
  block: Block | undefined,
  position: number,
  hoveredPositionId: number | null,
  draggedPositionId: number | null,
): DropState {
  if (hoveredPositionId !== position) return "none";
  const isOccupied = !!block && position !== draggedPositionId;
  return isOccupied ? "error" : "allowed";
}

export function getCellState(
  block: Block | undefined,
  dropState: DropState,
  isDragging: boolean,
): CellState {
  if (isDragging) return "dragging";
  if (dropState === "allowed") return "drop-allowed";
  if (dropState === "error") return "drop-error";
  return block ? "occupied" : "empty";
}
