import { useDroppable, useDraggable } from "@dnd-kit/core";
import { Block, BlockType, CellState } from "../../types";
import { useDashboardDispatch } from "../../context/DashboardContext";
import { BlockCard } from "../BlockCard/BlockCard";
import { AddCardIconButton } from "../AddCardIconButton/AddCardIconButton";
import { CheckIcon } from "../icons/CheckIcon";
import { BanIcon } from "../icons/BanIcon";
import "./GridCell.css";

interface GridCellProps {
  position: number;
  block: Block | undefined;
  cellState: CellState;
}

export function GridCell({ position, block, cellState }: GridCellProps) {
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

  return (
    <div
      ref={setRef}
      className={`grid-cell grid-cell--${cellState}`}
      {...(block ? { ...listeners, ...attributes } : {})}
    >
      <CellContent state={cellState} block={block} position={position} />
    </div>
  );
}

function CellContent({
  state,
  block,
  position,
}: {
  state: CellState;
  block: Block | undefined;
  position: number;
}) {
  const { addBlock } = useDashboardDispatch();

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
      return (
        <div className="grid-cell__add-action flex-center">
          <AddCardIconButton onAdd={(type: BlockType) => addBlock(type, position)} />
        </div>
      );
  }
}
