import {
  Block,
  BlockType,
  BlocksMap,
  GridPosition,
  ALL_BLOCK_TYPES,
} from "../types";

const STORAGE_VERSION = "v1";
const STORAGE_KEY = `grid-dash-blocks:${STORAGE_VERSION}`;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isBlockType(value: unknown): value is BlockType {
  return (ALL_BLOCK_TYPES as unknown[]).includes(value);
}

function isValidBlock(value: unknown): value is Block {
  if (!isRecord(value)) return false;

  const { id, position, title, type } = value;

  return (
    typeof id === "string" &&
    typeof position === "number" &&
    typeof title === "string" &&
    isBlockType(type)
  );
}

export function saveToStorage(blocks: BlocksMap): void {
  try {
    if (blocks.size === 0) {
      localStorage.removeItem(STORAGE_KEY);
      return;
    }
    const entries = [...blocks.entries()];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    console.error(
      "Something went wrong with the storage. Requires additional checks.",
    );
  }
}

function isValidEntry(entry: unknown): entry is [GridPosition, Block] {
  if (!Array.isArray(entry)) {
    return false;
  }

  const [gridPosition, block] = entry;
  return typeof gridPosition === "number" && isValidBlock(block);
}

export function loadFromStorage(): BlocksMap | null {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) return null;

    const parsed: unknown = JSON.parse(serialized);
    if (!Array.isArray(parsed)) return null;

    const validEntries = parsed.filter(isValidEntry);
    if (!validEntries.length) return null;

    return new Map(validEntries);
  } catch {
    return null;
  }
}
