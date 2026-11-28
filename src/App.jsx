import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

// Admin Pages
import DashboardPage from './pages/DashboardPage';
import MenuPage from './pages/MenuPage';
import BranchesPage from './pages/BranchesPage';
import WaitlistPage from './pages/WaitlistPage';
import ComplaintsPage from './pages/ComplaintsPage';
import ReviewsPage from './pages/ReviewsPage';
import OrdersPage from './pages/OrdersPage';
import CustomersPage from './pages/CustomersPage';
import LoyaltyPage from './pages/LoyaltyPage';
import MerchandisePage from './pages/MerchandisePage';
import GamesPage from './pages/GamesPage';
import VouchersPage from './pages/VouchersPage';
import NotificationsPage from './pages/NotificationsPage';
import ContentPage from './pages/ContentPage';
import ReportsPage from './pages/ReportsPage';
import SettingsPage from './pages/SettingsPage';
import AdminRolesPage from './pages/AdminRolesPage';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardPage setActiveTab={setActiveTab} />;
      case 'menu':
        return <MenuPage />;
      case 'branches':
        return <BranchesPage />;
      case 'waitlist':
        return <WaitlistPage />;
      case 'complaints':
        return <ComplaintsPage />;
      case 'reviews':
        return <ReviewsPage />;
      case 'orders':
        return <OrdersPage />;
      case 'customers':
        return <CustomersPage />;
      case 'loyalty':
        return <LoyaltyPage />;
      case 'merchandise':
        return <MerchandisePage />;
      case 'games':
        return <GamesPage />;
      case 'vouchers':
        return <VouchersPage />;
      case 'notifications':
        return <NotificationsPage />;
      case 'content':
        return <ContentPage />;
      case 'reports':
        return <ReportsPage />;
      case 'admin_roles':
        return <AdminRolesPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#0d0d0f]">
      {/* Navigation Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar title={activeTab.replace('_', ' ')} />
        <main className="flex-1 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
