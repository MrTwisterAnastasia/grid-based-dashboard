import { Block } from '../../types';
import { BlockCard } from '../BlockCard/BlockCard';
import './GridCell.css';

interface GridCellProps {
  block: Block | undefined;
}

export function GridCell({ block }: GridCellProps) {
  if (!block) {
    return <div className="grid-cell grid-cell--empty" />;
  }

  return (
    <div className="grid-cell">
      <BlockCard block={block} />
    </div>
  );
}
