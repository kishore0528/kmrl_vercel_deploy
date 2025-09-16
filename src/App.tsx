import React from 'react';
import { Layout } from './components/Layout';
import { Login } from './components/Login';
import { CurrentRunningStatus } from './components/CurrentRunningStatus';
import { DataSources } from './components/DataSources';
import { ConflictRadar } from './components/ConflictRadar';
import { ManagerReview } from './components/ManagerReview';
import { Optimizer } from './components/Optimizer';
import { ShuntingPlanner } from './components/ShuntingPlanner';
import { IoTInsightsAlerts } from './components/IoTInsightsAlerts';
import { BrandingScheduler } from './components/BrandingScheduler';
import { LessonsLearned } from './components/LessonsLearned';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [userRole, setUserRole] = React.useState<string>('');
  const [activeModule, setActiveModule] = React.useState('current-status');
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);

  const handleLogin = (role: string) => {
    setUserRole(role);
    setIsAuthenticated(true);
    setActiveModule('current-status'); // Start with current status page
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole('');
    setActiveModule('current-status');
  };

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'current-status':
        return <CurrentRunningStatus userRole={userRole} />;
      case 'data-sources':
        return <DataSources userRole={userRole} />;
      case 'conflict-radar':
        return <ConflictRadar userRole={userRole} />;
      case 'manager-review':
        return <ManagerReview userRole={userRole} />;
      case 'optimizer':
        return <Optimizer userRole={userRole} />;
      case 'shunting':
        return <ShuntingPlanner userRole={userRole} />;
      case 'iot-insights':
        return <IoTInsightsAlerts userRole={userRole} />;
      case 'branding':
        return <BrandingScheduler userRole={userRole} />;
      case 'lessons':
        return <LessonsLearned userRole={userRole} />;
      default:
        return <CurrentRunningStatus userRole={userRole} />;
    }
  };

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Layout
      activeModule={activeModule}
      onModuleChange={setActiveModule}
      sidebarCollapsed={sidebarCollapsed}
      onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      userRole={userRole}
      onLogout={handleLogout}
    >
      {renderActiveModule()}
    </Layout>
  );
}