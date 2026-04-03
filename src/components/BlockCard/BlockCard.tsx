import { Suspense } from "react";
import { Block } from "../../types";
import { useDashboardDispatch } from "../../context/DashboardContext";
import { WIDGET_REGISTRY } from "../widgets/widgetRegistry";
import { BlockCardActions } from "./BlockCardActions";
import "./BlockCard.css";

interface BlockCardProps {
  block: Block;
  isDragOverlay?: boolean;
}

export function BlockCard({ block, isDragOverlay }: BlockCardProps) {
  const { deleteBlock } = useDashboardDispatch();
  const widget = WIDGET_REGISTRY[block.type];
  const WidgetComponent = widget.component;

  return (
    <article className="block-card">
      {!isDragOverlay && (
        <BlockCardActions
          blockTitle={block.title}
          onDelete={() => deleteBlock(block.id)}
        />
      )}
      <header className="block-card__header">
        <span
          className="label-xs"
          style={{ color: `var(${widget.badgeColorVar})` }}
        >
          {widget.badgeLabel}
        </span>
        <h2 className="title-lg block-card__title">{block.title}</h2>
      </header>
      <div className="block-card__content">
        <Suspense fallback={<div className="block-card__loading" />}>
          <WidgetComponent block={block} />
        </Suspense>
      </div>
    </article>
  );
}
