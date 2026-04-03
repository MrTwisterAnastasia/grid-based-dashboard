import { useDroppable, useDraggable } from "@dnd-kit/core";
import { Block, CellState } from "../../types";
import { DropState, getCellState } from "../../util/gridCells";
import { BlockCard } from "../BlockCard/BlockCard";
import { CheckIcon } from "../icons/CheckIcon";
import { BanIcon } from "../icons/BanIcon";
import "./GridCell.css";

interface GridCellProps {
  position: number;
  block: Block | undefined;
  isDragging: boolean;
  dropState: DropState;
}

export function GridCell({
  position,
  block,
  isDragging,
  dropState,
}: GridCellProps) {
  const { setNodeRef: setDropRef } = useDroppable({ id: position });
  const {
    attributes,
    listeners,
    setNodeRef: setDragRef,
  } = useDraggable({
    id: position,
    disabled: !block,
  });

  const setRef = (node: HTMLElement | null) => {
    setDropRef(node);
    setDragRef(node);
  };

  const cellState = getCellState(block, dropState, isDragging);

  return (
    <div
      ref={setRef}
      className={`grid-cell grid-cell--${cellState}`}
      {...(block ? { ...listeners, ...attributes } : {})}
    >
      <CellContent state={cellState} block={block} />
    </div>
  );
}

function CellContent({
  state,
  block,
}: {
  state: CellState;
  block: Block | undefined;
}) {
  switch (state) {
    case "drop-allowed":
      return (
        <div className="grid-cell__indicator flex-center">
          <CheckIcon />
        </div>
      );
    case "drop-error":
      return (
        <div className="grid-cell__indicator grid-cell__indicator--error flex-center">
          <div className="grid-cell__error-icon flex-center">
            <BanIcon />
          </div>
          <span className="grid-cell__error-text">Occupied Cell</span>
        </div>
      );
    case "occupied":
    case "dragging":
      return block && <BlockCard block={block} />;
    case "empty":
      return null;
  }
}
