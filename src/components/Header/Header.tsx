import { useDashboardDispatch } from '../../context/DashboardContext';
import { AddCardButton } from '../AddCardButton/AddCardButton';
import { ResetIcon } from '../icons/ResetIcon';
import './Header.css';

export function Header() {
  const { addBlock, resetDashboard } = useDashboardDispatch();

  return (
    <header className="header">
      <h1 className="header__title">Grid Dash</h1>
      <div className="header__actions">
        <button
          className="header__reset-btn"
          onClick={resetDashboard}
          aria-label="Reset dashboard"
        >
          <ResetIcon />
        </button>
        <AddCardButton onAdd={addBlock} />
      </div>
    </header>
  );
}
