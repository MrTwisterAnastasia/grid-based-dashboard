import { BlockType } from '../../types';
import { useBlockTypeMenu } from '../../hooks/useBlockTypeMenu';
import { BlockTypeMenu } from '../BlockTypeMenu/BlockTypeMenu';
import { ChevronIcon } from '../icons/ChevronIcon';
import './AddCardButton.css';

interface AddCardButtonProps {
  onAdd: (type: BlockType) => void;
}

export function AddCardButton({ onAdd }: AddCardButtonProps) {
  const { open, toggle, handleSelect, handleBlur } = useBlockTypeMenu(onAdd);

  return (
    <div className="add-card" onBlur={handleBlur}>
      <button
        className="add-card__trigger"
        onClick={toggle}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <span>Add Card</span>
        <ChevronIcon direction={open ? 'up' : 'down'} />
      </button>

      {open && <BlockTypeMenu onSelect={handleSelect} />}
    </div>
  );
}
