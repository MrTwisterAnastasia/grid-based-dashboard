import { useDroppable } from "@dnd-kit/core";
import { Block, BlockType, DropFeedback } from "../../types";
import { DraggableBlockCard } from "../BlockCard/DraggableBlockCard";
import { AddCardIconButton } from "../AddCardIconButton/AddCardIconButton";
import { CheckIcon } from "../icons/CheckIcon";
import { BanIcon } from "../icons/BanIcon";
import "./GridCell.css";

interface GridCellProps {
  position: number;
  block: Block | null;
  dropFeedback: DropFeedback;
  onAddBlock: (type: BlockType, position: number) => void;
}

export function GridCell({ position, block, dropFeedback, onAddBlock }: GridCellProps) {
  const { setNodeRef } = useDroppable({ id: position });

  return (
    <div
      ref={setNodeRef}
      className="grid-cell"
      data-state={block ? "filled" : "empty"}
      data-feedback={dropFeedback}
    >
      {block ? (
        <DraggableBlockCard block={block} position={position} />
      ) : (
        <EmptyCell onAdd={(type) => onAddBlock(type, position)} />
      )}
      {renderDragFeedbackIndicator(dropFeedback)}
    </div>
  );
}

function renderDragFeedbackIndicator(feedback: DropFeedback) {
  switch (feedback) {
    case "drop-allowed":
      return <DropAllowedIndicator />;
    case "drop-error":
      return <DropErrorIndicator />;
    default:
      return null;
  }
}

function EmptyCell({ onAdd }: { onAdd: (type: BlockType) => void }) {
  return (
    <div className="grid-cell__add-action flex-center">
      <AddCardIconButton onAdd={onAdd} />
    </div>
  );
}

function DropAllowedIndicator() {
  return (
    <div className="grid-cell__indicator flex-center">
      <CheckIcon />
    </div>
  );
}

function DropErrorIndicator() {
  return (
    <div className="grid-cell__indicator grid-cell__indicator--error flex-center">
      <div className="grid-cell__error-icon flex-center">
        <BanIcon />
      </div>
      <span className="grid-cell__error-text">Occupied Cell</span>
    </div>
  );
}
