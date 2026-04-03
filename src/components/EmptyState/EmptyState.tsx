import { useDashboardDispatch } from '../../context/DashboardContext';
import { AddCardButton } from '../AddCardButton/AddCardButton';
import { GridPlusIcon } from '../icons/GridPlusIcon';
import { PlusCircleIcon } from '../icons/PlusCircleIcon';
import './EmptyState.css';

export function EmptyState() {
  const { addBlock } = useDashboardDispatch();

  return (
    <div className="empty-state">
      <div className="empty-state__card">
        <div className="empty-state__icon">
          <GridPlusIcon />
        </div>
        <h2 className="empty-state__heading">Your dashboard is ready to be built</h2>
        <p className="empty-state__description">
          It looks like you haven't added any widgets yet. Start by creating your
          first card to begin monitoring your editorial intelligence.
        </p>
        <AddCardButton
          onAdd={addBlock}
          icon={<PlusCircleIcon />}
          label="Add Your First Card"
        />
      </div>
    </div>
  );
}
