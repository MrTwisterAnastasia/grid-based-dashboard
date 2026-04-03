import { Block, BLOCK_TYPE } from '../../types';
import './TextWidget.css';

export function TextWidget({ block }: { block: Block }) {
  if (block.type !== BLOCK_TYPE.Text) return null;
  return (
    <div className="text-widget">
      <p className="body-md">{block.content}</p>
    </div>
  );
}
