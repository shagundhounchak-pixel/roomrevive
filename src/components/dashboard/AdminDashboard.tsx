import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ShieldAlert,
  Users,
  Store,
  Package,
  Sparkles,
  Sliders,
  DollarSign,
  TrendingUp,
  Cpu,
  Check,
  Edit2
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    currentUser,
    projects,
    generatedDesigns,
    products,
    businesses,
    enquiries,
    plans,
    updatePlanPrice,
    showNotification
  } = useApp();

  const [editingPlanId, setEditingPlanId] = useState<string | null>(null);
  const [newPrice, setNewPrice] = useState<string>('');

  if (currentUser.role !== 'admin') {
    return (
      <div className="min-h-screen bg-[#FAF8F5] py-20 px-4 flex items-center justify-center">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center border border-stone-200 shadow-md">
          <ShieldAlert className="w-12 h-12 text-rose-500 mx-auto mb-3" />
          <h2 className="font-serif font-bold text-xl text-stone-900">Restricted Admin Area</h2>
          <p className="text-xs text-stone-500 mt-2">
            You must be logged in as an Administrator to manage platform configuration, subscriptions,
            and AI quotas.
          </p>
        </div>
      </div>
    );
  }

  const handleSavePrice = (planId: string) => {
    if (!newPrice) return;
    updatePlanPrice(planId, Number(newPrice));
    setEditingPlanId(null);
    setNewPrice('');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Admin Header */}
        <div className="bg-stone-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#4E6E58] text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-2">
              <Cpu className="w-3 h-3" /> System Administrator
            </div>
            <h1 className="font-serif font-bold text-2xl">RoomRevive AI Platform Administration</h1>
            <p className="text-xs text-stone-400 mt-1">
              Supervise AI usage metrics, verified merchant catalogues, and live subscription
              pricing.
            </p>
          </div>

          <div className="bg-stone-800 border border-stone-700 px-4 py-2 rounded-2xl text-xs text-stone-300">
            PostgreSQL & RLS Policies Active
          </div>
        </div>

        {/* Global Key Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
            <span className="text-[10px] uppercase font-semibold text-stone-400 block">
              Registered Users
            </span>
            <span className="text-2xl font-serif font-bold text-stone-900 mt-1 block">142</span>
            <span className="text-[10px] text-emerald-600 mt-0.5 block">Active accounts</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
            <span className="text-[10px] uppercase font-semibold text-stone-400 block">
              Verified Businesses
            </span>
            <span className="text-2xl font-serif font-bold text-stone-900 mt-1 block">
              {businesses.length}
            </span>
            <span className="text-[10px] text-stone-500 mt-0.5 block">Storefronts</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
            <span className="text-[10px] uppercase font-semibold text-stone-400 block">
              Products Listed
            </span>
            <span className="text-2xl font-serif font-bold text-stone-900 mt-1 block">
              {products.length}
            </span>
            <span className="text-[10px] text-emerald-600 mt-0.5 block">Live in catalog</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
            <span className="text-[10px] uppercase font-semibold text-stone-400 block">
              AI Generations
            </span>
            <span className="text-2xl font-serif font-bold text-[#4E6E58] mt-1 block">
              {generatedDesigns.length}
            </span>
            <span className="text-[10px] text-stone-500 mt-0.5 block">Total transformations</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
            <span className="text-[10px] uppercase font-semibold text-stone-400 block">
              Room Projects
            </span>
            <span className="text-2xl font-serif font-bold text-stone-900 mt-1 block">
              {projects.length}
            </span>
            <span className="text-[10px] text-stone-500 mt-0.5 block">Uploaded spaces</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
            <span className="text-[10px] uppercase font-semibold text-stone-400 block">
              Customer Enquiries
            </span>
            <span className="text-2xl font-serif font-bold text-stone-900 mt-1 block">
              {enquiries.length}
            </span>
            <span className="text-[10px] text-emerald-600 mt-0.5 block">B2C leads created</span>
          </div>
        </div>

        {/* Dynamic Pricing Management Panel */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif font-bold text-xl text-stone-900">
                Subscription Plan Pricing & Quota Management
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Edit consumer and business tier prices dynamically in the system database.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plans.map((plan) => {
              const isEditing = editingPlanId === plan.id;
              return (
                <div
                  key={plan.id}
                  className="rounded-2xl border border-stone-200 p-5 bg-[#FAF8F5]/50 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-serif font-bold text-base text-stone-900">
                        {plan.planName}
                      </span>
                      <span className="text-[10px] uppercase bg-stone-200/70 text-stone-700 px-2 py-0.5 rounded font-semibold">
                        {plan.audience}
                      </span>
                    </div>

                    {isEditing ? (
                      <div className="flex items-center gap-2 pt-1">
                        <span className="text-stone-500 text-sm">₹</span>
                        <input
                          type="number"
                          value={newPrice}
                          onChange={(e) => setNewPrice(e.target.value)}
                          placeholder={String(plan.priceInr)}
                          className="w-24 px-2 py-1 rounded-lg border border-stone-300 text-sm font-bold"
                        />
                        <button
                          onClick={() => handleSavePrice(plan.id)}
                          className="p-1 bg-[#4E6E58] text-white rounded-lg"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between pt-1">
                        <div className="font-serif font-bold text-2xl text-stone-900">
                          ₹{plan.priceInr.toLocaleString('en-IN')}{' '}
                          <span className="text-xs font-sans text-stone-500 font-normal">
                            /{plan.billingPeriod}
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            setEditingPlanId(plan.id);
                            setNewPrice(String(plan.priceInr));
                          }}
                          className="p-1 text-stone-400 hover:text-stone-700"
                          title="Edit Price"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    <div className="text-xs text-stone-600 space-y-1 pt-2 border-t border-stone-200">
                      <div>
                        AI Credits Monthly:{' '}
                        <strong>{plan.aiCreditsMonthly} transformations</strong>
                      </div>
                      {plan.maxProductListings > 0 && (
                        <div>
                          Max Product Listings: <strong>{plan.maxProductListings} items</strong>
                        </div>
                      )}
                    </div>
                  </div>

                  <ul className="text-[11px] text-stone-500 space-y-1">
                    {plan.features.slice(0, 3).map((f, i) => (
                      <li key={i} className="line-clamp-1">
                        • {f}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
