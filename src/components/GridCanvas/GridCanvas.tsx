import { useDashboardState } from '../../context/DashboardContext';
import { GRID_COLS } from '../../types';
import { GridCell } from '../GridCell/GridCell';
import './GridCanvas.css';

export function GridCanvas() {
  const { blocks } = useDashboardState();

  const lastOccupiedPosition = Math.max(...blocks.keys(), -1);
  const cellsToRender = Math.ceil((lastOccupiedPosition + 1) / GRID_COLS) * GRID_COLS;

  const cells = [];
  for (let i = 0; i < cellsToRender; i++) {
    cells.push(<GridCell key={i} block={blocks.get(i)} />);
  }

  return (
    <div className="grid-canvas">
      {cells}
    </div>
  );
}
