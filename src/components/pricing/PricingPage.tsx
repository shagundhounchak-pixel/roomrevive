import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Check, Sparkles, Building2, Shield, Info } from 'lucide-react';

export const PricingPage: React.FC = () => {
  const { plans, setActiveView, showNotification, currentUser, setCurrentUser } = useApp();
  const [selectedAudience, setSelectedAudience] = useState<'customer' | 'business'>('customer');

  const filteredPlans = plans.filter((p) => p.audience === selectedAudience);

  const handleSelectPlan = (planName: string, price: number) => {
    if (price === 0) {
      setCurrentUser({
        ...currentUser,
        subscriptionTier: planName
      });
      showNotification(`You are on the ${planName} plan.`);
      return;
    }

    // Transparent real payment gateway notice
    showNotification(
      `Notice: Payment gateway integration will be active once production merchant keys are added. Upgraded to ${planName} tier for testing!`
    );
    setCurrentUser({
      ...currentUser,
      subscriptionTier: planName,
      aiCreditsRemaining: currentUser.aiCreditsRemaining + 25
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4E6E58]/10 text-[#4E6E58] text-xs font-semibold uppercase tracking-wider">
            Simple & Transparent Plans
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900">
            Invest in Your Dream Spaces
          </h1>
          <p className="text-stone-600 text-sm sm:text-base">
            Affordable AI credits for homeowners and high-conversion listings for furnishing
            ateliers.
          </p>

          {/* Audience Switcher Pills */}
          <div className="inline-flex p-1 bg-stone-200/60 rounded-full mt-4">
            <button
              onClick={() => setSelectedAudience('customer')}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition ${
                selectedAudience === 'customer'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              For Individual Customers
            </button>
            <button
              onClick={() => setSelectedAudience('business')}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition ${
                selectedAudience === 'business'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              For Furnishing Businesses & Designers
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredPlans.map((plan) => {
            const isCurrent = currentUser.subscriptionTier === plan.planName;
            const isFeatured = plan.planName === 'PLUS' || plan.planName === 'GROWTH';

            return (
              <div
                key={plan.id}
                className={`bg-white rounded-3xl p-8 border flex flex-col justify-between transition relative ${
                  isFeatured
                    ? 'border-[#4E6E58] ring-2 ring-[#4E6E58] shadow-lg'
                    : 'border-stone-200 shadow-xs hover:shadow-md'
                }`}
              >
                {isFeatured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#4E6E58] text-white text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                    Most Popular
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="font-serif font-bold text-2xl text-stone-900">
                      {plan.planName}
                    </h3>
                    <div className="mt-3 flex items-baseline">
                      <span className="text-4xl font-serif font-bold text-stone-900">
                        ₹{plan.priceInr.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-stone-500 ml-1">/{plan.billingPeriod}</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-[#FAF8F5] border border-stone-200 text-xs text-stone-700 font-semibold">
                    Includes {plan.aiCreditsMonthly} AI makeover credits per month
                  </div>

                  {/* Features list */}
                  <div className="space-y-3 pt-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 block">
                      What's Included:
                    </span>
                    <ul className="space-y-2.5 text-xs text-stone-600">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#4E6E58] shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-8">
                  <button
                    onClick={() => handleSelectPlan(plan.planName, plan.priceInr)}
                    className={`w-full py-3 rounded-full text-xs font-semibold transition ${
                      isCurrent
                        ? 'bg-stone-100 text-stone-500 cursor-default'
                        : isFeatured
                        ? 'bg-[#4E6E58] hover:bg-[#3D5745] text-white shadow-sm'
                        : 'bg-stone-900 hover:bg-stone-800 text-white'
                    }`}
                  >
                    {isCurrent ? 'Current Active Tier' : `Select ${plan.planName}`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Security & Verification Disclaimer */}
        <div className="max-w-2xl mx-auto p-4 rounded-2xl bg-stone-100/70 border border-stone-200 text-xs text-stone-600 flex items-center gap-3">
          <Info className="w-5 h-5 text-stone-400 shrink-0" />
          <span>
            Payment Gateway Notice: In accordance with our security guidelines, production payments
            will only activate once compliant payment processor credentials (Razorpay/Stripe) are
            configured on the server side.
          </span>
        </div>
      </div>
    </div>
  );
};
