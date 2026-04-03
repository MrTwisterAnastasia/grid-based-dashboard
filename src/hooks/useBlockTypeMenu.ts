import { useState } from 'react';
import { BlockType } from '../types';

export function useBlockTypeMenu(onAdd: (type: BlockType) => void) {
  const [open, setOpen] = useState(false);

  function toggle() {
    setOpen((prev) => !prev);
  }

  function handleSelect(type: BlockType) {
    onAdd(type);
    setOpen(false);
  }

  function handleBlur(e: React.FocusEvent) {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setOpen(false);
    }
  }

  return { open, toggle, handleSelect, handleBlur };
}
