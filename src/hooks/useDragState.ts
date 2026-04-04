import { useState } from 'react';
import { DragStartEvent, DragOverEvent, DragEndEvent, MouseSensor, KeyboardSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';
import { GridPosition } from '../types';

interface DragHandlers {
  handleDragStart: (event: DragStartEvent) => void;
  handleDragOver: (event: DragOverEvent) => void;
  handleDragEnd: (event: DragEndEvent) => void;
  handleDragCancel: () => void;
}

interface DragState extends DragHandlers {
  draggedPosition: number | null;
  hoveredPosition: number | null;
  sensors: ReturnType<typeof useSensors>;
}

export function useDragState(
  moveBlock: (from: GridPosition, to: GridPosition) => void,
): DragState {
  const [draggedPosition, setDragged] = useState<number | null>(null);
  const [hoveredPosition, setHovered] = useState<number | null>(null);

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } }),
    useSensor(KeyboardSensor),
  );

  function handleDragStart(event: DragStartEvent) {
    setDragged(Number(event.active.id));
  }

  function handleDragOver(event: DragOverEvent) {
    setHovered(event.over ? Number(event.over.id) : null);
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      moveBlock(Number(active.id), Number(over.id));
    }

    setDragged(null);
    setHovered(null);
  }

  function handleDragCancel() {
    setDragged(null);
    setHovered(null);
  }

  return { draggedPosition, hoveredPosition, sensors, handleDragStart, handleDragOver, handleDragEnd, handleDragCancel };
}
