import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import {
  Block,
  BlockType,
  BlocksMap,
  GridPosition,
  BLOCK_TYPE,
  DEFAULT_TITLES,
} from "../types";
import {
  generateLineChartData,
  generateBarChartData,
  generateTextContent,
} from "../data/mockData";
import { saveToStorage, loadFromStorage } from "../utils/storage";

// ─── State context (changes when blocks change) ────────────────────────────
interface DashboardState {
  blocks: BlocksMap;
}

const DashboardStateContext = createContext<DashboardState | null>(null);

// ─── Dispatch context (stabilised by React Compiler) ──────────────────────
interface DashboardDispatch {
  addBlock: (type: BlockType, position?: GridPosition) => void;
  deleteBlock: (id: string) => void;
  moveBlock: (fromPosition: GridPosition, toPosition: GridPosition) => void;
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

function findFirstAvailablePosition(blocks: BlocksMap): GridPosition {
  let pos = 0;
  while (blocks.has(pos)) pos++;
  return pos;
}

function createBlock(type: BlockType, position: GridPosition): Block {
  const id = crypto.randomUUID();
  const title = DEFAULT_TITLES[type];

  switch (type) {
    case BLOCK_TYPE.LineChart:
      return { id, type, position, title, data: generateLineChartData() };
    case BLOCK_TYPE.BarChart:
      return { id, type, position, title, data: generateBarChartData() };
    case BLOCK_TYPE.Text:
      return { id, type, position, title, content: generateTextContent() };
  }
}

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [blocks, setBlocks] = useState<BlocksMap>(
    () => loadFromStorage() ?? new Map(),
  );

  useEffect(() => {
    saveToStorage(blocks);
  }, [blocks]);

  function addBlock(type: BlockType, position?: GridPosition) {
    setBlocks((prev) => {
      const target = position ?? findFirstAvailablePosition(prev);

      if (prev.has(target)) {
        return prev;
      }

      const block = createBlock(type, target);
      const nextBlocks = new Map(prev);

      nextBlocks.set(target, block);
      return nextBlocks;
    });
  }

  function deleteBlock(id: string) {
    setBlocks((prev) => {
      const positionToDelete = [...prev.entries()].find(
        ([, block]) => block.id === id,
      )?.[0];

      if (positionToDelete === undefined) {
        return prev;
      }

      const nextBlocks = new Map(prev);
      nextBlocks.delete(positionToDelete);
      return nextBlocks;
    });
  }

  function resetDashboard() {
    setBlocks(new Map());
  }

  function moveBlock(fromPosition: GridPosition, toPosition: GridPosition) {
    setBlocks((prev) => {
      const block = prev.get(fromPosition);
      if (!block || prev.has(toPosition)) return prev;

      const nextBlocks = new Map(prev);
      nextBlocks.delete(fromPosition);
      nextBlocks.set(toPosition, { ...block, position: toPosition });
      return nextBlocks;
    });
  }

  return (
    <DashboardStateContext.Provider value={{ blocks }}>
      <DashboardDispatchContext.Provider
        value={{ addBlock, deleteBlock, moveBlock, resetDashboard }}
      >
        {children}
      </DashboardDispatchContext.Provider>
    </DashboardStateContext.Provider>
  );
}
