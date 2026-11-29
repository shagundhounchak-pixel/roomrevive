import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  User,
  FolderOpen,
  Sparkles,
  Heart,
  MessageSquare,
  CreditCard,
  Settings,
  Download,
  Calendar,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

export const CustomerDashboard: React.FC = () => {
  const {
    currentUser,
    projects,
    generatedDesigns,
    products,
    favouriteProductIds,
    enquiries,
    quotations,
    setActiveView,
    setSelectedProductIdForModal,
    showNotification
  } = useApp();

  const [activeTab, setActiveTab] = useState<
    'projects' | 'designs' | 'favourites' | 'enquiries' | 'quotations' | 'account'
  >('designs');

  const favouriteProducts = products.filter((p) => favouriteProductIds.includes(p.id));

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Profile Card Summary Banner */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
              alt={currentUser.fullName}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-[#4E6E58]/30 shadow-xs"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif font-bold text-2xl text-stone-900">
                  {currentUser.fullName}
                </h1>
                <span className="text-xs bg-[#4E6E58] text-white px-2.5 py-0.5 rounded-full font-semibold">
                  {currentUser.subscriptionTier} PLAN
                </span>
              </div>
              <p className="text-xs text-stone-500 mt-0.5">{currentUser.email}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="bg-[#FAF8F5] px-4 py-2.5 rounded-2xl border border-stone-200 text-center">
              <span className="text-[10px] text-stone-400 uppercase tracking-wider block font-semibold">
                AI Credits Remaining
              </span>
              <span className="text-xl font-serif font-bold text-[#4E6E58]">
                {currentUser.aiCreditsRemaining}
              </span>
            </div>

            <button
              onClick={() => setActiveView('pricing')}
              className="bg-[#4E6E58] hover:bg-[#3D5745] text-white text-xs font-semibold px-4 py-3 rounded-full transition shadow-xs"
            >
              Get More Credits
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-stone-200 overflow-x-auto pb-1">
          {[
            { id: 'designs', label: 'Generated Designs', icon: Sparkles, count: generatedDesigns.length },
            { id: 'projects', label: 'Room Projects', icon: FolderOpen, count: projects.length },
            { id: 'favourites', label: 'Saved Products', icon: Heart, count: favouriteProducts.length },
            { id: 'enquiries', label: 'My Enquiries', icon: MessageSquare, count: enquiries.length },
            { id: 'quotations', label: 'Quotations', icon: CreditCard, count: quotations.length },
            { id: 'account', label: 'Settings', icon: Settings }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 border-b-2 font-medium text-xs whitespace-nowrap transition ${
                  isActive
                    ? 'border-[#4E6E58] text-[#4E6E58] font-bold'
                    : 'border-transparent text-stone-500 hover:text-stone-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span className="bg-stone-100 text-stone-600 px-1.5 py-0.2 rounded-full text-[10px]">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB 1: Generated Designs */}
        {activeTab === 'designs' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-xl text-stone-900">
                Your AI-Transformed Spaces
              </h3>
              <button
                onClick={() => setActiveView('makeover')}
                className="text-xs bg-[#4E6E58] text-white font-semibold px-3.5 py-2 rounded-xl"
              >
                + New Room Makeover
              </button>
            </div>

            {generatedDesigns.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-stone-200">
                <Sparkles className="w-10 h-10 text-stone-300 mx-auto mb-2" />
                <p className="text-sm font-semibold text-stone-700">No generated designs yet</p>
                <p className="text-xs text-stone-400 mt-1">
                  Upload a photo in the Studio to generate your first AI redesign.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {generatedDesigns.map((design) => (
                  <div
                    key={design.id}
                    className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-xs hover:shadow-md transition flex flex-col"
                  >
                    <div className="relative aspect-video">
                      <img
                        src={design.transformedImageUrl}
                        alt="Transformed Room"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3 bg-[#4E6E58] text-white text-[11px] px-2.5 py-0.5 rounded-full font-semibold">
                        {design.styleApplied} Style
                      </div>
                      <div className="absolute bottom-3 right-3 bg-stone-900/80 backdrop-blur-xs text-white text-[10px] px-2 py-0.5 rounded-full">
                        {design.aiModel}
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center justify-between text-xs text-stone-500">
                          <span>Palette: {design.colorPaletteApplied}</span>
                          <span>Budget: {design.budgetConsidered}</span>
                        </div>
                        {design.userPromptInstructions && (
                          <p className="text-xs text-stone-700 italic mt-2 bg-stone-50 p-2 rounded-xl border border-stone-100">
                            "{design.userPromptInstructions}"
                          </p>
                        )}
                      </div>

                      <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
                        <span className="text-[10px] text-stone-400">
                          {new Date(design.createdAt).toLocaleDateString()}
                        </span>
                        <div className="flex items-center gap-2">
                          <a
                            href={design.transformedImageUrl}
                            download="room-design.jpg"
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 rounded-xl text-stone-600 hover:bg-stone-100"
                            title="Download Design"
                          >
                            <Download className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Room Projects */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <h3 className="font-serif font-bold text-xl text-stone-900">Registered Room Spaces</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="bg-white rounded-3xl p-5 border border-stone-200 shadow-xs flex gap-4 items-center"
                >
                  <img
                    src={proj.originalImageUrl}
                    alt={proj.title}
                    className="w-24 h-24 object-cover rounded-2xl border border-stone-200 shrink-0"
                  />
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-semibold text-[#4E6E58] bg-[#EBF1ED] px-2 py-0.5 rounded-md">
                      {proj.roomType}
                    </span>
                    <h4 className="font-serif font-bold text-stone-900 text-base">{proj.title}</h4>
                    <p className="text-xs text-stone-500 line-clamp-1">{proj.notes || 'No notes'}</p>
                    <span className="text-[10px] text-stone-400 block pt-1">
                      Created: {new Date(proj.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Saved Products */}
        {activeTab === 'favourites' && (
          <div className="space-y-6">
            <h3 className="font-serif font-bold text-xl text-stone-900">Bookmarked Furnishings</h3>
            {favouriteProducts.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-stone-200">
                <Heart className="w-10 h-10 text-stone-300 mx-auto mb-2" />
                <p className="text-sm font-semibold text-stone-700">No saved products yet</p>
                <p className="text-xs text-stone-400 mt-1">
                  Browse the marketplace and heart items to bookmark them for room remodels.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {favouriteProducts.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white rounded-2xl overflow-hidden border border-stone-200 p-4 shadow-xs flex flex-col justify-between"
                  >
                    <div>
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-full h-40 object-cover rounded-xl"
                      />
                      <h4 className="font-semibold text-stone-900 text-sm mt-3">{p.name}</h4>
                      <p className="text-xs text-stone-500">{p.businessName}</p>
                    </div>
                    <div className="pt-3 border-t border-stone-100 mt-3 flex items-center justify-between">
                      <span className="font-bold text-stone-900 text-sm">
                        ₹{p.priceInr.toLocaleString('en-IN')}
                      </span>
                      <button
                        onClick={() => setSelectedProductIdForModal(p.id)}
                        className="text-xs text-[#4E6E58] font-semibold hover:underline"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: Enquiries */}
        {activeTab === 'enquiries' && (
          <div className="space-y-6">
            <h3 className="font-serif font-bold text-xl text-stone-900">Your Seller Enquiries</h3>
            <div className="space-y-3">
              {enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="bg-white rounded-2xl p-5 border border-stone-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-stone-800">
                        Product: {enq.productName || 'General Decor Enquiry'}
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          enq.status === 'New'
                            ? 'bg-blue-50 text-blue-700'
                            : enq.status === 'Contacted'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {enq.status}
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 bg-stone-50 p-2 rounded-lg border border-stone-100">
                      "{enq.message}"
                    </p>
                    <span className="text-[10px] text-stone-400">
                      Sent on {new Date(enq.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: Quotations */}
        {activeTab === 'quotations' && (
          <div className="space-y-6">
            <h3 className="font-serif font-bold text-xl text-stone-900">Quotations Received</h3>
            <div className="space-y-4">
              {quotations.map((quote) => (
                <div
                  key={quote.id}
                  className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                    <div>
                      <span className="text-[10px] font-semibold text-stone-400 uppercase">
                        Quotation #{quote.id}
                      </span>
                      <h4 className="font-serif font-bold text-lg text-stone-900">
                        ₹{quote.totalAmountInr.toLocaleString('en-IN')} Total
                      </h4>
                    </div>
                    <span className="text-xs bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full font-semibold">
                      Status: {quote.status}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-semibold text-stone-700">Line Items:</span>
                    {quote.items.map((it, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between text-xs text-stone-600 py-1 border-b border-dashed border-stone-100"
                      >
                        <span>
                          {it.quantity}x {it.name}
                        </span>
                        <span className="font-semibold text-stone-800">
                          ₹{(it.quantity * it.unitPriceInr).toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))}
                  </div>

                  {quote.notes && (
                    <p className="text-xs text-stone-500 italic bg-[#FAF8F5] p-3 rounded-xl border border-stone-200">
                      Seller Notes: "{quote.notes}"
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: Settings */}
        {activeTab === 'account' && (
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs max-w-xl space-y-4">
            <h3 className="font-serif font-bold text-lg text-stone-900">Account Preferences</h3>
            <div>
              <label className="block text-xs font-semibold text-stone-600 mb-1">Full Name</label>
              <input
                type="text"
                disabled
                value={currentUser.fullName}
                className="w-full px-3 py-2 bg-stone-100 rounded-xl text-sm text-stone-600 border border-stone-200"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-stone-600 mb-1">
                Email Address
              </label>
              <input
                type="email"
                disabled
                value={currentUser.email}
                className="w-full px-3 py-2 bg-stone-100 rounded-xl text-sm text-stone-600 border border-stone-200"
              />
            </div>
            <div className="pt-2">
              <button
                onClick={() => showNotification('Data export generated.')}
                className="text-xs font-semibold text-stone-700 border border-stone-200 px-4 py-2 rounded-xl hover:bg-stone-50"
              >
                Download My Roomrevive Data (JSON)
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
