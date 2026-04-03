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
  draggedPositionId: number | null;
  hoveredPositionId: number | null;
  sensors: ReturnType<typeof useSensors>;
}

export function useDragState(
  moveBlock: (from: GridPosition, to: GridPosition) => void,
): DragState {
  const [draggedPositionId, setDraggedPosition] = useState<number | null>(null);
  const [hoveredPositionId, setHoveredPosition] = useState<number | null>(null);

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 5 } }),
    useSensor(KeyboardSensor),
  );

  function handleDragStart(event: DragStartEvent) {
    setDraggedPosition(Number(event.active.id));
  }

  function handleDragOver(event: DragOverEvent) {
    setHoveredPosition(event.over ? Number(event.over.id) : null);
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      moveBlock(Number(active.id), Number(over.id));
    }

    setDraggedPosition(null);
    setHoveredPosition(null);
  }

  function handleDragCancel() {
    setDraggedPosition(null);
    setHoveredPosition(null);
  }

  return { draggedPositionId, hoveredPositionId, sensors, handleDragStart, handleDragOver, handleDragEnd, handleDragCancel };
}
