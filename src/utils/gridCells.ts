import { DropFeedback, GridCells, GridPosition } from "../types";
import { GRID_COLS } from "../config/grid";

export function createEmptyGrid(rows: number): GridCells {
  return Array(rows * GRID_COLS).fill(null);
}

export function findFirstEmptyCell(cells: GridCells): GridPosition | null {
  const index = cells.indexOf(null);
  return index !== -1 ? index : null;
}

export function isCellOccupied(cells: GridCells, position: GridPosition): boolean {
  return cells[position] !== null;
}

export function getDropFeedback(
  position: number,
  isOccupied: boolean,
  draggedPosition: number | null,
  hoveredPosition: number | null,
): DropFeedback {
  if (position === draggedPosition) {
    return "dragging";
  }
  if (position === hoveredPosition) {
    return isOccupied ? "drop-error" : "drop-allowed";
  }
  return "none";
}
