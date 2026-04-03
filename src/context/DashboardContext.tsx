import { createContext, useContext, useState } from "react";
import { ReactNode } from "react";
import { Block, BlockType, BlocksMap, GridPosition } from "../types";
import { BLOCK_TYPE } from "../types";
import { WIDGET_REGISTRY } from "../components/widgets/widgetRegistry";
import {
  generateLineChartData,
  generateBarChartData,
  generateTextContent,
} from "../data/mockData";

// ─── State context (changes when blocks change) ────────────────────────────
interface DashboardState {
  blocks: BlocksMap;
}

const DashboardStateContext = createContext<DashboardState | null>(null);

// ─── Dispatch context (stable references, never changes) ───────────────────
interface DashboardDispatch {
  addBlock: (type: BlockType) => void;
  deleteBlock: (id: string) => void;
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

/** Convenience hook when you need both state and dispatch */
export function useDashboard() {
  return { ...useDashboardState(), ...useDashboardDispatch() };
}

function findFirstAvailablePosition(
  blocks: BlocksMap,
): GridPosition {
  let pos = 0;
  while (blocks.has(pos)) pos++;
  return pos;
}

let nextId = 1;

function createBlock(type: BlockType, position: GridPosition): Block {
  const id = `block-${nextId++}`;
  const title = WIDGET_REGISTRY[type].defaultTitle;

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
    () => new Map(),
  );

  function addBlock(type: BlockType) {
    setBlocks((prev) => {
      const position = findFirstAvailablePosition(prev);
      const block = createBlock(type, position);
      const nextBlocks = new Map(prev);
      nextBlocks.set(position, block);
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

  return (
    <DashboardStateContext.Provider value={{ blocks }}>
      <DashboardDispatchContext.Provider value={{ addBlock, deleteBlock }}>
        {children}
      </DashboardDispatchContext.Provider>
    </DashboardStateContext.Provider>
  );
}
