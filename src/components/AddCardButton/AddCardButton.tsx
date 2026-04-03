import { useState, ReactNode } from 'react';
import { BlockType, ALL_BLOCK_TYPES } from '../../types';
import { WIDGET_REGISTRY } from '../widgets/widgetRegistry';
import { ChevronIcon } from '../icons/ChevronIcon';
import './AddCardButton.css';

interface AddCardButtonProps {
  onAdd: (type: BlockType) => void;
  icon?: ReactNode;
  label?: string;
}

export function AddCardButton({ onAdd, icon, label = 'Add Card' }: AddCardButtonProps) {
  const [open, setOpen] = useState(false);

  function handleSelect(type: BlockType) {
    onAdd(type);
    setOpen(false);
  }

  function handleBlur(e: React.FocusEvent) {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setOpen(false);
    }
  }

  return (
    <div className="add-card" onBlur={handleBlur}>
      <button
        className="add-card__trigger"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        {icon}
        <span>{label}</span>
        <ChevronIcon direction={open ? 'up' : 'down'} />
      </button>

      {open && (
        <ul className="add-card__menu" role="menu">
          {ALL_BLOCK_TYPES.map((type) => (
            <li key={type} role="none">
              <button
                className="add-card__option"
                role="menuitem"
                onClick={() => handleSelect(type)}
              >
                Add {WIDGET_REGISTRY[type].badgeLabel}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
