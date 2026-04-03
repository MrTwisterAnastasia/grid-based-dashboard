import { DndContext, DragOverlay } from "@dnd-kit/core";
import { useDashboard } from "../../context/DashboardContext";
import { useDragState } from "../../hooks/useDragState";
import { getCellCount, getDropState } from "../../util/gridCells";
import { GridCell } from "../GridCell/GridCell";
import { BlockCard } from "../BlockCard/BlockCard";
import "./GridCanvas.css";

export function GridCanvas() {
  const { blocks, moveBlock } = useDashboard();
  const {
    draggedPositionId,
    hoveredPositionId,
    sensors,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    handleDragCancel,
  } = useDragState(moveBlock);

  const cellsToRender = getCellCount(blocks);
  const activeBlock =
    draggedPositionId !== null ? blocks.get(draggedPositionId) : null;

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="grid-canvas">
        {Array.from({ length: cellsToRender }, (_, i) => {
          const block = blocks.get(i);
          return (
            <GridCell
              key={i}
              position={i}
              block={block}
              isDragging={draggedPositionId === i}
              dropState={getDropState(block, i, hoveredPositionId, draggedPositionId)}
            />
          );
        })}
      </div>
      <DragOverlay dropAnimation={null}>
        {activeBlock ? (
          <div className="grid-cell grid-cell--overlay">
            <BlockCard block={activeBlock} isDragOverlay />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
