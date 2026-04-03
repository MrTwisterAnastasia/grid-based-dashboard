import { TrashIcon } from '../icons/TrashIcon';
import './BlockCardActions.css';

interface BlockCardActionsProps {
  blockTitle: string;
  onDelete: () => void;
}

export function BlockCardActions({ blockTitle, onDelete }: BlockCardActionsProps) {
  return (
    <div className="block-card-actions">
      <button
        type="button"
        className="flex-center block-card-actions__btn block-card-actions__btn--delete"
        aria-label={`Delete ${blockTitle}`}
        onClick={onDelete}
      >
        <TrashIcon />
      </button>
    </div>
  );
}
