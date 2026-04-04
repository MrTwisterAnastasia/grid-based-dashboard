import { Suspense } from "react";
import { Block } from "../../types";
import { useDashboardDispatch } from "../../context/DashboardContext";
import { WIDGET_REGISTRY } from "../widgets/widgetRegistry";
import { BlockCardActions } from "./BlockCardActions";
import "./BlockCard.css";

interface BlockCardProps {
  block: Block;
  showActions?: boolean;
}

export function BlockCard({ block, showActions = true }: BlockCardProps) {
  const { deleteBlock } = useDashboardDispatch();
  const widget = WIDGET_REGISTRY[block.type];
  const WidgetComponent = widget.component;

  return (
    <article className="block-card">
      {showActions && (
        <BlockCardActions
          blockTitle={block.title}
          onDelete={() => deleteBlock(block.id)}
        />
      )}
      <header className="block-card__header">
        <span
          className="block-card__badge"
          style={{ color: `var(${widget.badgeColorVar})` }}
        >
          {widget.badgeLabel}
        </span>
        <h2 className="block-card__title">{block.title}</h2>
      </header>
      <div className="block-card__content">
        <Suspense fallback={<div className="block-card__loading" />}>
          <WidgetComponent block={block} />
        </Suspense>
      </div>
    </article>
  );
}
