import { ALL_BLOCK_TYPES, BlockType } from '../../types';
import { WIDGET_REGISTRY } from '../widgets/widgetRegistry';
import './BlockTypeMenu.css';

interface BlockTypeMenuProps {
  onSelect: (type: BlockType) => void;
}

export function BlockTypeMenu({ onSelect }: BlockTypeMenuProps) {
  return (
    <ul className="block-type-menu" role="menu">
      {ALL_BLOCK_TYPES.map((type) => (
        <li key={type} role="none">
          <button
            className="block-type-menu__option"
            role="menuitem"
            onClick={() => onSelect(type)}
          >
            Add {WIDGET_REGISTRY[type].badgeLabel}
          </button>
        </li>
      ))}
    </ul>
  );
}
