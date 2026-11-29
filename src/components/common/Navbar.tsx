import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Logo } from './Logo';
import {
  Wand2,
  Compass,
  ShoppingBag,
  Briefcase,
  CreditCard,
  User,
  Menu,
  X,
  Sparkles,
  ShieldCheck,
  LogIn,
  LogOut
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    activeView,
    setActiveView,
    currentUser,
    setCurrentUser,
    setIsAuthModalOpen,
    logoutUser
  } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleSwitcherOpen, setRoleSwitcherOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'makeover', label: 'AI Room Makeover', icon: Wand2, highlight: true },
    { id: 'explore', label: 'Explore Designs', icon: Compass },
    { id: 'shop', label: 'Shop Products', icon: ShoppingBag },
    { id: 'business', label: 'For Businesses', icon: Briefcase },
    { id: 'pricing', label: 'Pricing', icon: CreditCard },
  ];

  const handleNavClick = (viewId: string) => {
    setActiveView(viewId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchRole = (role: 'customer' | 'business' | 'admin') => {
    setCurrentUser({
      ...currentUser,
      role,
      fullName:
        role === 'customer'
          ? 'Arjun Mehta'
          : role === 'business'
          ? 'Rajesh Sharma (Vedic Loom)'
          : 'Platform Admin',
      businessId: role === 'business' ? 'biz-1' : undefined
    });
    setRoleSwitcherOpen(false);
    if (role === 'business') setActiveView('business-dashboard');
    else if (role === 'admin') setActiveView('admin-dashboard');
    else setActiveView('customer-dashboard');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-stone-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div
            className="cursor-pointer transition hover:opacity-90"
            onClick={() => handleNavClick('home')}
          >
            <Logo />
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive = activeView === link.id;
              const Icon = link.icon;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-stone-900 text-white shadow-sm'
                      : link.highlight
                      ? 'bg-[#4E6E58]/10 text-[#4E6E58] hover:bg-[#4E6E58]/20 font-semibold'
                      : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Quick Demo Role Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setRoleSwitcherOpen(!roleSwitcherOpen)}
                className="flex items-center gap-1.5 text-xs text-stone-600 bg-white border border-stone-200 px-3 py-1.5 rounded-full hover:border-stone-400 transition"
                title="Switch demo persona"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#4E6E58]" />
                <span className="capitalize font-medium">{currentUser.role} View</span>
              </button>

              {roleSwitcherOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-stone-200 rounded-xl shadow-xl py-2 z-50">
                  <div className="px-3 py-1 text-[11px] font-semibold text-stone-400 uppercase tracking-wider">
                    Switch Test Persona
                  </div>
                  <button
                    onClick={() => switchRole('customer')}
                    className="w-full text-left px-3 py-1.5 text-sm hover:bg-stone-50 flex items-center justify-between"
                  >
                    <span>Individual Customer</span>
                    {currentUser.role === 'customer' && <span className="text-xs text-[#4E6E58]">Active</span>}
                  </button>
                  <button
                    onClick={() => switchRole('business')}
                    className="w-full text-left px-3 py-1.5 text-sm hover:bg-stone-50 flex items-center justify-between"
                  >
                    <span>Business (Seller)</span>
                    {currentUser.role === 'business' && <span className="text-xs text-[#4E6E58]">Active</span>}
                  </button>
                  <button
                    onClick={() => switchRole('admin')}
                    className="w-full text-left px-3 py-1.5 text-sm hover:bg-stone-50 flex items-center justify-between"
                  >
                    <span>Administrator</span>
                    {currentUser.role === 'admin' && <span className="text-xs text-[#4E6E58]">Active</span>}
                  </button>
                </div>
              )}
            </div>

            {/* Auth / Login Button */}
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="flex items-center gap-1.5 text-xs text-stone-700 bg-white border border-stone-200 px-3 py-1.5 rounded-full hover:border-stone-400 transition"
              title="Sign in with Email or Register"
            >
              <LogIn className="w-3.5 h-3.5 text-[#4E6E58]" />
              <span>Sign In</span>
            </button>

            {/* Dashboard / Profile Shortcut */}
            <button
              onClick={() => {
                if (currentUser.role === 'business') setActiveView('business-dashboard');
                else if (currentUser.role === 'admin') setActiveView('admin-dashboard');
                else setActiveView('customer-dashboard');
              }}
              className="flex items-center gap-2 text-sm font-medium text-stone-700 hover:text-stone-900 px-3 py-2 rounded-full hover:bg-stone-100 transition"
            >
              <User className="w-4 h-4 text-stone-600" />
              <span>Dashboard</span>
              {currentUser.role === 'customer' && (
                <span className="text-xs bg-[#4E6E58]/10 text-[#4E6E58] px-2 py-0.5 rounded-full font-semibold">
                  {currentUser.aiCreditsRemaining} Credits
                </span>
              )}
            </button>

            {/* Primary CTA */}
            <button
              onClick={() => handleNavClick('makeover')}
              className="flex items-center gap-2 bg-[#4E6E58] hover:bg-[#3D5745] text-white px-4 py-2 rounded-full text-sm font-medium shadow-sm transition hover:shadow-md"
            >
              <Sparkles className="w-4 h-4" />
              <span>Get Started</span>
            </button>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-600 hover:text-stone-900 rounded-lg hover:bg-stone-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-stone-200 bg-[#FAF8F5] px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium flex items-center justify-between ${
                activeView === link.id
                  ? 'bg-stone-900 text-white'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <span>{link.label}</span>
              {link.highlight && (
                <span className="text-xs bg-[#4E6E58] text-white px-2 py-0.5 rounded-full">
                  AI Powered
                </span>
              )}
            </button>
          ))}

          <div className="pt-4 border-t border-stone-200 space-y-2">
            <div className="text-xs text-stone-500 font-semibold uppercase px-2">Role Switch</div>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => switchRole('customer')}
                className={`py-2 text-xs rounded-lg border ${
                  currentUser.role === 'customer'
                    ? 'bg-[#4E6E58] text-white border-transparent'
                    : 'bg-white border-stone-200 text-stone-700'
                }`}
              >
                Customer
              </button>
              <button
                onClick={() => switchRole('business')}
                className={`py-2 text-xs rounded-lg border ${
                  currentUser.role === 'business'
                    ? 'bg-[#4E6E58] text-white border-transparent'
                    : 'bg-white border-stone-200 text-stone-700'
                }`}
              >
                Business
              </button>
              <button
                onClick={() => switchRole('admin')}
                className={`py-2 text-xs rounded-lg border ${
                  currentUser.role === 'admin'
                    ? 'bg-[#4E6E58] text-white border-transparent'
                    : 'bg-white border-stone-200 text-stone-700'
                }`}
              >
                Admin
              </button>
            </div>

            <button
              onClick={() => {
                if (currentUser.role === 'business') setActiveView('business-dashboard');
                else if (currentUser.role === 'admin') setActiveView('admin-dashboard');
                else setActiveView('customer-dashboard');
                setMobileMenuOpen(false);
              }}
              className="w-full text-center py-2.5 rounded-xl border border-stone-300 font-medium text-stone-800 text-sm"
            >
              Go to {currentUser.role} Dashboard
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
