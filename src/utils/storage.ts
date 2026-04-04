import { GridCells, ALL_BLOCK_TYPES } from "../types";

const STORAGE_KEY = "grid-dash-cells:v2";
const VALID_TYPES = new Set<string>(ALL_BLOCK_TYPES);

export function saveCells(cells: GridCells): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cells));
  } catch {
    console.error("Failed to save cells to storage.");
  }
}

export function loadCells(): GridCells | null {
  try {
    const storedCells: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "");

    if (!Array.isArray(storedCells) || storedCells.length === 0) {
      return null;
    }

    const isValid = storedCells.every(
      (cell) => cell === null || VALID_TYPES.has(cell?.type),
    );

    return isValid ? (storedCells as GridCells) : null;
  } catch {
    return null;
  }
}
