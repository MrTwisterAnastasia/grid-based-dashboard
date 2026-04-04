import { useDashboardDispatch } from "../../context/DashboardContext";
import { PlusIcon } from "../icons/PlusIcon";
import "./AddRowButton.css";

export function AddRowButton() {
  const { addRow } = useDashboardDispatch();

  return (
    <button
      className="add-row-btn"
      onClick={addRow}
      aria-label="Add row"
    >
      <PlusIcon />
      <span className="add-row-btn__label">Add row</span>
    </button>
  );
}
