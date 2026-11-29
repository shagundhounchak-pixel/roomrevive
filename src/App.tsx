import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { HomePage } from './components/home/HomePage';
import { RoomStudio } from './components/studio/RoomStudio';
import { ProductDiscovery } from './components/marketplace/ProductDiscovery';
import { CustomerDashboard } from './components/dashboard/CustomerDashboard';
import { BusinessDashboard } from './components/dashboard/BusinessDashboard';
import { AdminDashboard } from './components/dashboard/AdminDashboard';
import { PricingPage } from './components/pricing/PricingPage';
import { BusinessPortalPage } from './components/business/BusinessPortalPage';
import { EnquiryModal } from './components/marketplace/EnquiryModal';
import { ProductDetailsModal } from './components/marketplace/ProductDetailsModal';
import { AIDesignAssistant } from './components/assistant/AIDesignAssistant';
import { AuthModal } from './components/auth/AuthModal';
import { CheckCircle2 } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { activeView, notification } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-900 selection:bg-[#4E6E58]/20">
      {/* Toast Notification Alert Banner */}
      {notification && (
        <div className="fixed top-24 right-6 z-50 bg-stone-900 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs animate-in fade-in slide-in-from-top-2 border border-stone-700">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{notification}</span>
        </div>
      )}

      {/* Navigation */}
      <Navbar />

      {/* Dynamic View Router */}
      <main className="flex-1">
        {activeView === 'home' && <HomePage />}
        {activeView === 'makeover' && <RoomStudio />}
        {activeView === 'explore' && <RoomStudio />}
        {activeView === 'shop' && <ProductDiscovery />}
        {activeView === 'business' && <BusinessPortalPage />}
        {activeView === 'pricing' && <PricingPage />}
        {activeView === 'customer-dashboard' && <CustomerDashboard />}
        {activeView === 'business-dashboard' && <BusinessDashboard />}
        {activeView === 'admin-dashboard' && <AdminDashboard />}
      </main>

      {/* Modals & Overlays */}
      <AuthModal />
      <EnquiryModal />
      <ProductDetailsModal />

      {/* Conversational AI Assistant */}
      <AIDesignAssistant />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
