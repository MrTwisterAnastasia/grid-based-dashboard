# Grid-Based Dashboard

**[Live Demo](https://grid-based-dashboard-lemon.vercel.app/)**

A React + TypeScript drag-and-drop dashboard builder. Users can add, reposition, and delete blocks on a responsive 3-column grid canvas.

## Features

- **⭐ Quick-add buttons in empty cells** _(optional)_ — Click the "+" icon in any empty grid cell to instantly add a block at that specific position, without using the header toolbar.
- **⭐ Add Row Button** _(optional)_ — Click the "Add row" button below the grid to manually append a new empty row, giving you more space to arrange blocks.
- **⭐ Local Storage Persistence** _(optional)_ — Dashboard state persists across page refreshes. Click the reset button in the header to clear all blocks and start fresh.

- **3 block types** — Line Chart, Bar Chart, Text Block
- **Drag and drop** — move blocks to any empty cell; occupied cells reject drops
- **Dynamic grid** — rows expand automatically as blocks are added
- **Mock data** — each block generates unique random data on creation
- **Lazy-loaded chart widgets** — chart components are code-split and loaded on demand

## Tech Stack

| Concern | Library / Tool |
|---|---|
| UI framework | React 19 + TypeScript |
| Build tool | Vite 5 |
| Drag and drop | @dnd-kit/core |
| Charts | Recharts |
| Styling | Pure CSS with custom properties |
| State | React Context + useState (no external store) |
| Deployment | Vercel |

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Install

```bash
git clone <repo-url>
cd grid-based-dashboard
npm install
```

### Development

```bash
npm run dev
```

Opens at `http://localhost:5173` with hot module replacement.

### Build

```bash
npm run build
```

Outputs to `dist/`. Runs TypeScript compilation before bundling.

### Preview production build

```bash
npm run preview
```

### Type check (no emit)

```bash
npx tsc --noEmit
```

### Lint

```bash
npm run lint
```

## Project Structure

```
src/
├── components/
│   ├── AddCardButton/      # Toolbar button that opens block-type picker
│   ├── AddRowButton/       # Button below grid to manually add a new row
│   ├── BlockCard/          # Card wrapper rendered in each occupied cell
│   │   └── BlockCardActions.tsx  # Delete button overlay
│   ├── DashboardLayout/    # Page shell (header + canvas)
│   ├── GridCanvas/         # DnD context + grid layout
│   ├── GridCell/           # Individual droppable cell
│   ├── Header/             # Top bar with app title and toolbar
│   ├── icons/              # SVG icon components
│   └── widgets/
│       ├── BarChartWidget.tsx
│       ├── LineChartWidget.tsx
│       ├── TextWidget.tsx
│       └── widgetRegistry.ts   # Maps BlockType → component + metadata
├── context/
│   └── DashboardContext.tsx    # State + dispatch contexts, all grid mutations
├── data/
│   └── mockData.ts             # Random data generators for each block type
├── hooks/
│   └── useDragState.ts         # Encapsulates active/hovered drag positions
├── styles/
│   ├── tokens.css              # Design tokens (colors, spacing, radii, …)
│   └── global.css              # Reset + base typography
├── types/
│   ├── block.ts                # Block discriminated union + GridPosition
│   ├── cell.ts                 # CellState type
│   ├── widget.ts               # WidgetRegistryEntry type
│   └── index.ts                # Re-exports
└── util/
    └── gridCells.ts            # getCellCount, getCellState helpers
```

## Architecture

### Grid state

Blocks are stored in a sparse `Map<GridPosition, Block>` on `DashboardContext`. Position is encoded as a flat integer: `row * 3 + col`. This means position lookups and moves are O(1) without needing a 2D array.

```
col:  0    1    2
row 0: 0    1    2
row 1: 3    4    5
row 2: 6    7    8
...
```

### Context split

`DashboardContext` exports two separate contexts to avoid unnecessary re-renders:

- `DashboardStateContext` — `{ blocks: BlocksMap }` — consumed by rendering components
- `DashboardDispatchContext` — `{ addBlock, deleteBlock, moveBlock }` — consumed by interaction components

Both are accessible individually via `useDashboardState()` / `useDashboardDispatch()`, or combined via `useDashboard()`.

### Block creation

`addBlock(type)` finds the first gap-filled position (left-to-right, top-to-bottom, including previously deleted positions), then creates a block with `crypto.randomUUID()` and random mock data.

### Drag and drop

`GridCanvas` wraps the grid in a `@dnd-kit/core` `DndContext`. Draggable blocks live inside `BlockCard`; each `GridCell` is a droppable target. A drop onto an occupied cell is a no-op (`moveBlock` checks `prev.has(toPosition)` and returns early).

`useDragState` tracks which position is being dragged and which cell is currently hovered, feeding visual state (`dragging`, `drop-allowed`, `drop-error`, `occupied`, `empty`) to each cell via `getCellState()`.

## Block Types

| Type | Key | Data shape |
|---|---|---|
| Line Chart | `line-chart` | 12 monthly `{ label, value }` points |
| Bar Chart | `bar-chart` | 7 weekday `{ label, value }` points |
| Text Block | `text` | Single string from a pool of 5 samples |

New block types can be added by:
1. Adding a key to `BLOCK_TYPE` in `src/types/block.ts`
2. Extending the `Block` discriminated union
3. Creating a widget component
4. Registering it in `src/components/widgets/widgetRegistry.ts`

## Styling

All visual values come from CSS custom properties defined in `src/styles/tokens.css`. No magic numbers or inline styles (except dynamic computed values). Components each own a paired `.css` file.

## Key Design Decisions

- **Gap-filling placement** — new blocks are placed in the first available empty cell (left to right, top to bottom), including positions left by deleted blocks.
- **No swap on drop** — dropping on an occupied cell is rejected, not a swap, to keep state mutations simple and predictable.
- **Immediate delete** — no confirmation dialog; delete is instant.
- **React Compiler** — `babel-plugin-react-compiler` is included; dispatch functions are stable without manual `useCallback`.
- **Lazy chart widgets** — `LineChartWidget` and `BarChartWidget` are `React.lazy`-loaded so the Recharts bundle is not included in the initial chunk.
