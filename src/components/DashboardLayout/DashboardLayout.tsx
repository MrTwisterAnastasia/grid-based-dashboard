import { Header } from '../Header/Header';
import { GridCanvas } from '../GridCanvas/GridCanvas';
import { AddRowButton } from '../AddRowButton/AddRowButton';
import './DashboardLayout.css';

export function DashboardLayout() {
  return (
    <div className="dashboard">
      <Header />
      <main className="dashboard__content">
        <GridCanvas />
      </main>
      <AddRowButton />
    </div>
  );
}
