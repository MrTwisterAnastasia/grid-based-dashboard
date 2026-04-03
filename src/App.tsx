import { DashboardProvider } from './context/DashboardContext';
import { DashboardLayout } from './components/DashboardLayout/DashboardLayout';

function App() {
  return (
    <DashboardProvider>
      <DashboardLayout />
    </DashboardProvider>
  );
}

export default App;
