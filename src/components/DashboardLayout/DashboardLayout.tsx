import { useDashboardState } from '../../context/DashboardContext';
import { Header } from '../Header/Header';
import { EmptyState } from '../EmptyState/EmptyState';
import { GridCanvas } from '../GridCanvas/GridCanvas';
import './DashboardLayout.css';

export function DashboardLayout() {
  const { blocks } = useDashboardState();
  const isEmpty = !blocks.size;

  return (
    <div className="dashboard">
      <Header />
      <main className="dashboard__content">
        {isEmpty ? <EmptyState /> : <GridCanvas />}
      </main>
    </div>
  );
}
