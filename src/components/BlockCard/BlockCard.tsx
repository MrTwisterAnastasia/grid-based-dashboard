import type { Block } from '../../types';
import { WIDGET_REGISTRY } from '../widgets/widgetRegistry';
import { BlockCardActions } from './BlockCardActions';
import './BlockCard.css';

interface BlockCardProps {
  block: Block;
  onDelete: (id: string) => void;
}

export function BlockCard({ block, onDelete }: BlockCardProps) {
  const widget = WIDGET_REGISTRY[block.type];
  const WidgetComponent = widget.component;

  return (
    <article className="block-card">
      <BlockCardActions
        blockTitle={block.title}
        onDelete={() => onDelete(block.id)}
      />
      <header className="block-card__header">
        <span
          className={`label-xs block-card__badge--${block.type}`}
          style={{ color: `var(${widget.badgeColorVar})` }}
        >
          {widget.badgeLabel}
        </span>
        <h2 className="title-lg block-card__title">{block.title}</h2>
      </header>
      <div className="block-card__content">
        <WidgetComponent block={block} />
      </div>
    </article>
  );
}
