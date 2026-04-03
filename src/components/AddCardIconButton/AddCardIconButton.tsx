import { BlockType } from "../../types";
import { useBlockTypeMenu } from "../../hooks/useBlockTypeMenu";
import { BlockTypeMenu } from "../BlockTypeMenu/BlockTypeMenu";
import { PlusIcon } from "../icons/PlusIcon";
import "./AddCardIconButton.css";

interface AddCardIconButtonProps {
  onAdd: (type: BlockType) => void;
}

export function AddCardIconButton({ onAdd }: AddCardIconButtonProps) {
  const { open, toggle, handleSelect, handleBlur } = useBlockTypeMenu(onAdd);

  return (
    <div className="add-card-icon flex-center" onBlur={handleBlur}>
      <button
        className="add-card-icon__trigger"
        onClick={toggle}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Add block"
      >
        <PlusIcon />
      </button>

      {open && <BlockTypeMenu onSelect={handleSelect} />}
    </div>
  );
}
