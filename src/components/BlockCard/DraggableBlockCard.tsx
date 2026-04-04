import { useDraggable } from "@dnd-kit/core";
import { Block } from "../../types";
import { BlockCard } from "./BlockCard";
import "./DraggableBlockCard.css";

interface DraggableBlockCardProps {
  block: Block;
  position: number;
}

export function DraggableBlockCard({ block, position }: DraggableBlockCardProps) {
  const { attributes, listeners, setNodeRef } = useDraggable({ id: position });

  return (
    <div ref={setNodeRef} className="draggable-block-card" {...listeners} {...attributes}>
      <BlockCard block={block} />
    </div>
  );
}
