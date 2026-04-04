import { useDashboardDispatch } from '../../context/DashboardContext';
import { TrashIcon } from '../icons/TrashIcon';
import './BlockCardActions.css';

interface BlockCardActionsProps {
  blockId: string;
}

export function BlockCardActions({ blockId }: BlockCardActionsProps) {
  const { deleteBlock } = useDashboardDispatch();

  return (
    <div className="block-card-actions">
      <button
        type="button"
        className="flex-center block-card-actions__btn block-card-actions__btn--delete"
        aria-label={`Delete block ${blockId}`}
        onClick={() => deleteBlock(blockId)}
      >
        <TrashIcon />
      </button>
    </div>
  );
}
