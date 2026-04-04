import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { BlockType, GridCells, GridPosition } from "../types";
import { GRID_COLS, DEFAULT_ROWS } from "../config/grid";
import { createBlock } from "../utils/blockFactory";
import {
  createEmptyGrid,
  findFirstEmptyCell,
  isCellOccupied,
} from "../utils/gridCells";
import { saveCells, loadCells } from "../utils/storage";

// ─── State context (changes when cells change) ─────────────────────────────
interface DashboardState {
  cells: GridCells;
}

const DashboardStateContext = createContext<DashboardState | null>(null);

// ─── Dispatch context (stabilised by React Compiler) ────────────────────────
interface DashboardDispatch {
  addBlock: (type: BlockType, position?: GridPosition) => void;
  deleteBlock: (id: string) => void;
  moveBlock: (fromPosition: GridPosition, toPosition: GridPosition) => void;
  addRow: () => void;
  resetDashboard: () => void;
}

const DashboardDispatchContext = createContext<DashboardDispatch | null>(null);

export function useDashboardState(): DashboardState {
  const ctx = useContext(DashboardStateContext);
  if (!ctx)
    throw new Error("useDashboardState must be used within DashboardProvider");
  return ctx;
}

export function useDashboardDispatch(): DashboardDispatch {
  const ctx = useContext(DashboardDispatchContext);
  if (!ctx)
    throw new Error(
      "useDashboardDispatch must be used within DashboardProvider",
    );
  return ctx;
}

export function useDashboard(): DashboardState & DashboardDispatch {
  return { ...useDashboardState(), ...useDashboardDispatch() };
}

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [cells, setCells] = useState<GridCells>(
    () => loadCells() ?? createEmptyGrid(DEFAULT_ROWS),
  );

  useEffect(() => {
    saveCells(cells);
  }, [cells]);

  function addBlock(type: BlockType, position?: GridPosition) {
    setCells((currentCells) => {
      let cellPosition = position ?? findFirstEmptyCell(currentCells);

      if (cellPosition !== null && isCellOccupied(currentCells, cellPosition)) {
        return currentCells;
      }

      let updatedCells = [...currentCells];

      if (cellPosition === null) {
        updatedCells = [...updatedCells, ...Array(GRID_COLS).fill(null)];
        cellPosition = currentCells.length;
      }

      updatedCells[cellPosition] = createBlock(type);
      return updatedCells;
    });
  }

  function deleteBlock(id: string) {
    setCells((currentCells) => {
      const index = currentCells.findIndex((cell) => cell?.id === id);
      if (index === -1) {
        return currentCells;
      }

      const updatedCells = [...currentCells];
      updatedCells[index] = null;
      return updatedCells;
    });
  }

  function moveBlock(fromPosition: GridPosition, toPosition: GridPosition) {
    setCells((currentCells) => {
      const block = currentCells[fromPosition];
      if (!block || isCellOccupied(currentCells, toPosition)) {
        return currentCells;
      }

      const updatedCells = [...currentCells];
      updatedCells[fromPosition] = null;
      updatedCells[toPosition] = block;
      return updatedCells;
    });
  }

  function addRow() {
    setCells((currentCells) => [
      ...currentCells,
      ...Array(GRID_COLS).fill(null),
    ]);
  }

  function resetDashboard() {
    setCells(createEmptyGrid(DEFAULT_ROWS));
  }

  return (
    <DashboardStateContext.Provider value={{ cells }}>
      <DashboardDispatchContext.Provider
        value={{ addBlock, deleteBlock, moveBlock, addRow, resetDashboard }}
      >
        {children}
      </DashboardDispatchContext.Provider>
    </DashboardStateContext.Provider>
  );
}
