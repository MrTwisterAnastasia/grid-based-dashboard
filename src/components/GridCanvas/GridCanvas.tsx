import { DndContext, DragOverlay } from "@dnd-kit/core";
import { useDashboard } from "../../context/DashboardContext";
import { useDragState } from "../../hooks/useDragState";
import { getDropFeedback } from "../../utils/gridCells";
import { GRID_COLS } from "../../config/grid";
import { GridCell } from "../GridCell/GridCell";
import { BlockCard } from "../BlockCard/BlockCard";
import "./GridCanvas.css";

export function GridCanvas() {
  const { cells, moveBlock, addBlock } = useDashboard();
  const {
    draggedPosition,
    hoveredPosition,
    sensors,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    handleDragCancel,
  } = useDragState(moveBlock);

  const draggedBlock =
    draggedPosition !== null ? cells[draggedPosition] : null;

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="grid-canvas" style={{ "--grid-cols": GRID_COLS } as React.CSSProperties}>
        {cells.map((block, i) => (
          <GridCell
            key={i}
            position={i}
            block={block}
            dropFeedback={getDropFeedback(i, block !== null, draggedPosition, hoveredPosition)}
            onAddBlock={addBlock}
          />
        ))}
      </div>
      <DragOverlay dropAnimation={null}>
        {draggedBlock ? (
          <div className="grid-cell grid-cell--overlay">
            <BlockCard block={draggedBlock} showActions={false} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
