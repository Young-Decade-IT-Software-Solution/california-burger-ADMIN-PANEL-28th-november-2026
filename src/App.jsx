import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import { api } from './services/api';

// Permitted Approved Feature Admin Pages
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
import ContentPage from './pages/ContentPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Verify existing token and session integrity on initial load / refresh
  useEffect(() => {
    const token = api.getToken();
    const storedUser = localStorage.getItem('tcb_admin_user');

    if (!token) {
      setIsAuthenticated(false);
      setCheckingAuth(false);
      return;
    }

    try {
      if (storedUser) {
        setAdminUser(JSON.parse(storedUser));
      }
    } catch (e) {
      // Ignore JSON parse error
    }

    // Verify token validity with backend
    api.verifySession()
      .then((res) => {
        if (res.success) {
          setIsAuthenticated(true);
        } else {
          api.logout();
          setIsAuthenticated(false);
          setAdminUser(null);
        }
      })
      .catch(() => {
        // If offline or unreachable with a valid token, retain session or prompt re-login
        if (token) {
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
        }
      })
      .finally(() => {
        setCheckingAuth(false);
      });

    // Listen for auth expiration events dispatched by API service
    const handleAuthExpired = () => {
      setIsAuthenticated(false);
      setAdminUser(null);
    };
    window.addEventListener('tcb_auth_expired', handleAuthExpired);
    return () => window.removeEventListener('tcb_auth_expired', handleAuthExpired);
  }, []);

  const handleLoginSuccess = (user, token) => {
    setAdminUser(user);
    setIsAuthenticated(true);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    api.logout();
    setIsAuthenticated(false);
    setAdminUser(null);
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#0d0d0f] flex items-center justify-center text-gray-400">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-brand-red border-t-transparent rounded-full animate-spin" />
          <p className="text-xs font-medium">Verifying Administrator Session...</p>
        </div>
      </div>
    );
  }

  // Enforce strict authentication on all dashboard routes
  if (!isAuthenticated) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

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
      case 'content':
        return <ContentPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#0d0d0f]">
      {/* Navigation Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
        adminUser={adminUser}
      />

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
