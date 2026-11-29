import React from 'react';
import { Logo } from './Logo';
import { useApp } from '../../context/AppContext';
import { Mail, Phone, MapPin, Heart, Shield, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActiveView } = useApp();

  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-stone-800">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Logo className="text-white brightness-125" />
            <p className="text-stone-400 text-sm leading-relaxed max-w-sm mt-3">
              RoomRevive AI is an independent interior visualisation and room makeover platform. 
              Transform photos of your rooms using artificial intelligence and connect with verified home furnishing businesses.
            </p>
            <div className="flex items-center space-x-3 text-stone-400 text-xs pt-2">
              <span className="flex items-center gap-1.5 bg-stone-800 px-3 py-1.5 rounded-full border border-stone-700">
                <Sparkles className="w-3.5 h-3.5 text-[#4E6E58]" /> Real Reference Image AI
              </span>
              <span className="flex items-center gap-1.5 bg-stone-800 px-3 py-1.5 rounded-full border border-stone-700">
                <Shield className="w-3.5 h-3.5 text-amber-500" /> Verified Sellers
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-medium text-sm mb-4 tracking-wider uppercase">Features</h4>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li>
                <button onClick={() => { setActiveView('makeover'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition">
                  AI Room Studio
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveView('explore'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition">
                  Explore Designs
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveView('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition">
                  Shop Curated Catalog
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveView('pricing'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition">
                  Plans & Pricing
                </button>
              </li>
            </ul>
          </div>

          {/* Business & Partners */}
          <div>
            <h4 className="text-white font-medium text-sm mb-4 tracking-wider uppercase">For Partners</h4>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li>
                <button onClick={() => { setActiveView('business'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition">
                  Join as Seller
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveView('business-dashboard'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition">
                  Merchant Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveView('pricing'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition">
                  Business Plans
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveView('admin-dashboard'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition">
                  Admin Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-medium text-sm mb-4 tracking-wider uppercase">Contact</h4>
            <ul className="space-y-3 text-sm text-stone-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-stone-500 shrink-0" />
                <span>support@roomrevive.ai</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-stone-500 shrink-0" />
                <span>+91 80000 12345</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-stone-500 shrink-0" />
                <span>Bangalore & Mumbai, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} RoomRevive AI. All rights reserved. Reimagine Your Space.</p>
          <div className="flex items-center space-x-6">
            <span className="hover:text-stone-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-stone-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-stone-400 cursor-pointer">Security & RLS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
