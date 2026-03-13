import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, Users, Activity, Package, ShoppingCart, 
  MessageSquare, LineChart, Download, LogOut, Menu, X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Import sub-components (we will create these next)
import { DashboardOverview } from './admin/DashboardOverview';
import { UsersManagement } from './admin/UsersManagement';
import { UserActivity } from './admin/UserActivity';
import { ProductsManagement } from './admin/ProductsManagement';
import { OrdersManagement } from './admin/OrdersManagement';
import { ReviewsManagement } from './admin/ReviewsManagement';
import { WebsiteAnalytics } from './admin/WebsiteAnalytics';

const MENU_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'activity', label: 'User Activity', icon: Activity },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'orders', label: 'Orders', icon: ShoppingCart },
  { id: 'reviews', label: 'Reviews', icon: MessageSquare },
  { id: 'analytics', label: 'Analytics', icon: LineChart },
];

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    // Navigate to home page
    navigate('/');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardOverview />;
      case 'users': return <UsersManagement />;
      case 'activity': return <UserActivity />;
      case 'products': return <ProductsManagement />;
      case 'orders': return <OrdersManagement />;
      case 'reviews': return <ReviewsManagement />;
      case 'analytics': return <WebsiteAnalytics />;
      default: return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F9] flex font-sans text-[#1A1A1A]">
      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {isSidebarOpen && (
          <motion.aside 
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 260, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="bg-white border-r border-[#E5E5E5] flex flex-col h-screen sticky top-0 overflow-hidden z-20 shrink-0"
          >
            <div className="p-6 flex items-center gap-3">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-serif font-bold">Q</div>
              <span className="font-bold text-lg tracking-tight">Admin Panel</span>
            </div>

            <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1 no-scrollbar">
              {MENU_ITEMS.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive 
                        ? 'bg-black text-white shadow-md' 
                        : 'text-[#666666] hover:bg-[#F0F0F0] hover:text-black'
                    }`}
                  >
                    <item.icon size={18} className={isActive ? 'text-white' : 'text-[#999999]'} />
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="p-4 border-t border-[#E5E5E5]">
              <button 
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
              >
                <LogOut size={18} />
                Exit Admin
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-[#E5E5E5] flex items-center justify-between px-6 shrink-0 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 -ml-2 text-[#666666] hover:bg-[#F0F0F0] rounded-lg transition-colors"
            >
              <Menu size={20} />
            </button>
            <h2 className="font-semibold text-lg capitalize">{activeTab.replace('-', ' ')}</h2>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm font-medium text-[#666666] bg-[#F7F7F9] px-3 py-1.5 rounded-full border border-[#E5E5E5]">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              System Online
            </div>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
};
