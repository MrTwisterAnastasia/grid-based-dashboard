import { useDashboardDispatch } from '../../context/DashboardContext';
import { AddCardButton } from '../AddCardButton/AddCardButton';
import './Header.css';

export function Header() {
  const { addBlock } = useDashboardDispatch();

  return (
    <header className="header">
      <h1 className="header__title">Grid Dash</h1>
      <AddCardButton onAdd={addBlock} />
    </header>
  );
}
