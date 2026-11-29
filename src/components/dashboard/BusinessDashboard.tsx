import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Product, CustomerEnquiry, Quotation } from '../../types';
import {
  Store,
  Package,
  Plus,
  Trash2,
  Edit,
  MessageSquare,
  BarChart3,
  Send,
  Eye,
  CheckCircle,
  Clock,
  TrendingUp,
  FileText
} from 'lucide-react';

export const BusinessDashboard: React.FC = () => {
  const {
    currentUser,
    businesses,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    enquiries,
    updateEnquiryStatus,
    quotations,
    addQuotation,
    showNotification
  } = useApp();

  // Find business owned by user or default to first verified
  const business = businesses.find((b) => b.id === currentUser.businessId) || businesses[0];
  const businessProducts = products.filter((p) => p.businessId === business.id);
  const businessEnquiries = enquiries.filter((e) => e.businessId === business.id);

  const [activeTab, setActiveTab] = useState<
    'catalogue' | 'add-product' | 'enquiries' | 'quotations' | 'analytics'
  >('catalogue');

  // New Product Form State
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState<Product['category']>('Sofas');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdImage, setNewProdImage] = useState(
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80'
  );

  // New Quotation Modal State
  const [activeQuotationEnquiry, setActiveQuotationEnquiry] = useState<CustomerEnquiry | null>(null);
  const [quoteAmount, setQuoteAmount] = useState('5000');
  const [quoteNotes, setQuoteNotes] = useState('Includes 18% GST and standard express logistics.');

  // Edit Product Modal State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editPrice, setEditPrice] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editStock, setEditStock] = useState(true);

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newProdPrice) return;

    const prod: Product = {
      id: `prod-${Date.now()}`,
      businessId: business.id,
      businessName: business.businessName,
      businessCity: business.city,
      name: newProdName,
      category: newProdCategory,
      description: newProdDesc || 'Authentic home furnishing piece handcrafted with premium materials.',
      priceInr: Number(newProdPrice),
      images: [newProdImage],
      inStock: true,
      stockQuantity: 10,
      styleTags: ['Modern', 'Contemporary'],
      viewsCount: 1,
      isActive: true,
      createdAt: new Date().toISOString()
    };

    addProduct(prod);
    setNewProdName('');
    setNewProdPrice('');
    setNewProdDesc('');
    setActiveTab('catalogue');
  };

  const handleSendQuotation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeQuotationEnquiry) return;

    const quote: Quotation = {
      id: `quote-${Date.now()}`,
      enquiryId: activeQuotationEnquiry.id,
      businessId: business.id,
      customerId: activeQuotationEnquiry.customerId,
      items: [
        {
          name: activeQuotationEnquiry.productName || 'Custom Furnishing Package',
          quantity: 1,
          unitPriceInr: Number(quoteAmount)
        }
      ],
      totalAmountInr: Number(quoteAmount),
      validUntil: '2026-12-30',
      notes: quoteNotes,
      status: 'Sent',
      createdAt: new Date().toISOString()
    };

    addQuotation(quote);
    updateEnquiryStatus(activeQuotationEnquiry.id, 'Quotation Sent');
    setActiveQuotationEnquiry(null);
  };

  // Analytics calculation based strictly on real DB state
  const totalViews = businessProducts.reduce((sum, p) => sum + p.viewsCount, 0);
  const convertedEnquiries = businessEnquiries.filter((e) => e.status === 'Converted').length;

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Business Hero Banner */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#4E6E58] text-white flex items-center justify-center font-serif text-2xl font-bold shadow-xs">
              {business.businessName.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif font-bold text-2xl text-stone-900">
                  {business.businessName}
                </h1>
                <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-semibold">
                  Verified Partner
                </span>
              </div>
              <p className="text-xs text-stone-500 mt-0.5">
                {business.category} • {business.city}, {business.state} • {business.phone}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('add-product')}
              className="flex items-center gap-2 bg-[#4E6E58] hover:bg-[#3D5745] text-white text-xs font-semibold px-4 py-2.5 rounded-full transition shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Product</span>
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 border-b border-stone-200 overflow-x-auto pb-1 text-xs">
          {[
            { id: 'catalogue', label: 'Product Catalogue', icon: Package, count: businessProducts.length },
            { id: 'add-product', label: 'Add Product', icon: Plus },
            { id: 'enquiries', label: 'Customer Enquiries', icon: MessageSquare, count: businessEnquiries.length },
            { id: 'analytics', label: 'Real Analytics', icon: BarChart3 }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 border-b-2 font-medium whitespace-nowrap transition ${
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

        {/* TAB 1: Product Catalogue */}
        {activeTab === 'catalogue' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-xl text-stone-900">
                Live Products ({businessProducts.length})
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {businessProducts.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-3xl overflow-hidden border border-stone-200 p-4 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="w-full h-44 object-cover rounded-2xl"
                    />
                    <div className="mt-3">
                      <span className="text-[10px] bg-stone-100 text-stone-600 px-2 py-0.5 rounded-md font-semibold">
                        {p.category}
                      </span>
                      <h4 className="font-serif font-bold text-stone-900 text-base mt-1">
                        {p.name}
                      </h4>
                      <p className="text-xs text-stone-500 line-clamp-2 mt-1">{p.description}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-stone-100 mt-4 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 uppercase block">Price</span>
                      <span className="font-serif font-bold text-stone-900 text-base">
                        ₹{p.priceInr.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditingProduct(p);
                          setEditPrice(String(p.priceInr));
                          setEditDesc(p.description);
                          setEditStock(p.inStock);
                        }}
                        className="p-2 text-stone-400 hover:text-stone-700 rounded-xl hover:bg-stone-100 transition"
                        title="Edit Product Details"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteProduct(p.id)}
                        className="p-2 text-stone-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 transition"
                        title="Delete Product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: Add Product */}
        {activeTab === 'add-product' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm max-w-2xl mx-auto space-y-6">
            <div>
              <h3 className="font-serif font-bold text-xl text-stone-900">
                List New Product in Storefront
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Only genuine products with authentic pricing will be showcased across AI design
                matches.
              </p>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                  Product Title
                </label>
                <input
                  type="text"
                  required
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  placeholder="e.g. Teakwood Curved Accent Armchair"
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#4E6E58]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                    Category
                  </label>
                  <select
                    value={newProdCategory}
                    onChange={(e) => setNewProdCategory(e.target.value as any)}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#4E6E58] bg-white"
                  >
                    <option value="Sofas">Sofas</option>
                    <option value="Bedsheets">Bedsheets</option>
                    <option value="Curtains">Curtains</option>
                    <option value="Beds">Beds</option>
                    <option value="Tables">Tables</option>
                    <option value="Chairs">Chairs</option>
                    <option value="Rugs">Rugs</option>
                    <option value="Lighting">Lighting</option>
                    <option value="Wall Decor">Wall Decor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                    Price in INR (₹)
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(e.target.value)}
                    placeholder="e.g. 18500"
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#4E6E58]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                  Product Image URL
                </label>
                <input
                  type="url"
                  required
                  value={newProdImage}
                  onChange={(e) => setNewProdImage(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#4E6E58]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                  Description & Specifications
                </label>
                <textarea
                  rows={3}
                  value={newProdDesc}
                  onChange={(e) => setNewProdDesc(e.target.value)}
                  placeholder="Material, finish, care instructions and dimensions."
                  className="w-full p-4 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#4E6E58]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#4E6E58] hover:bg-[#3D5745] text-white py-3 rounded-full text-sm font-semibold transition shadow-md"
                >
                  Publish Product Listing
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 3: Customer Enquiries */}
        {activeTab === 'enquiries' && (
          <div className="space-y-6">
            <h3 className="font-serif font-bold text-xl text-stone-900">
              Inbound Customer Leads ({businessEnquiries.length})
            </h3>

            {businessEnquiries.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-stone-200">
                <MessageSquare className="w-10 h-10 text-stone-300 mx-auto mb-2" />
                <p className="text-sm font-semibold text-stone-700">No customer enquiries yet</p>
                <p className="text-xs text-stone-400 mt-1">
                  Customers who generate matching room styles will see your products and contact you.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {businessEnquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 max-w-xl">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-stone-900 text-sm">{enq.customerName}</span>
                        <span className="text-xs text-stone-500">• {enq.customerEmail}</span>
                        {enq.customerPhone && (
                          <span className="text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-medium">
                            📞 {enq.customerPhone}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-stone-700 font-medium">
                        Product: {enq.productName || 'Direct Request'}
                      </p>
                      <p className="text-xs text-stone-600 bg-[#FAF8F5] p-3 rounded-xl border border-stone-200">
                        "{enq.message}"
                      </p>
                      <span className="text-[10px] text-stone-400">
                        Received on {new Date(enq.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-2 w-full md:w-auto">
                      <select
                        value={enq.status}
                        onChange={(e) => updateEnquiryStatus(enq.id, e.target.value as any)}
                        className="text-xs font-semibold px-3 py-2 rounded-xl border border-stone-200 bg-stone-50"
                      >
                        <option value="New">Status: New</option>
                        <option value="Contacted">Status: Contacted</option>
                        <option value="Quotation Sent">Status: Quotation Sent</option>
                        <option value="Converted">Status: Converted</option>
                        <option value="Closed">Status: Closed</option>
                      </select>

                      <button
                        onClick={() => setActiveQuotationEnquiry(enq)}
                        className="w-full sm:w-auto flex items-center justify-center gap-1.5 bg-[#4E6E58] text-white text-xs font-semibold px-3.5 py-2 rounded-xl shadow-xs"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Send Quote</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: Real Database Analytics */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <h3 className="font-serif font-bold text-xl text-stone-900">
              Store Performance & Inquiries
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-3xl p-5 border border-stone-200 shadow-xs">
                <span className="text-xs text-stone-400 uppercase font-semibold">Total Products</span>
                <span className="text-3xl font-serif font-bold text-stone-900 block mt-2">
                  {businessProducts.length}
                </span>
                <span className="text-[10px] text-emerald-600 mt-1 block font-medium">
                  Verified in catalogue
                </span>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-stone-200 shadow-xs">
                <span className="text-xs text-stone-400 uppercase font-semibold">Total Impressions</span>
                <span className="text-3xl font-serif font-bold text-stone-900 block mt-2">
                  {totalViews}
                </span>
                <span className="text-[10px] text-stone-500 mt-1 block">Customer catalog views</span>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-stone-200 shadow-xs">
                <span className="text-xs text-stone-400 uppercase font-semibold">Customer Inquiries</span>
                <span className="text-3xl font-serif font-bold text-stone-900 block mt-2">
                  {businessEnquiries.length}
                </span>
                <span className="text-[10px] text-stone-500 mt-1 block">Direct lead messages</span>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-stone-200 shadow-xs">
                <span className="text-xs text-stone-400 uppercase font-semibold">
                  Converted Sales
                </span>
                <span className="text-3xl font-serif font-bold text-[#4E6E58] block mt-2">
                  {convertedEnquiries}
                </span>
                <span className="text-[10px] text-emerald-600 mt-1 block font-medium">
                  Direct conversions
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Quotation Dispatch Modal */}
        {activeQuotationEnquiry && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-stone-200">
              <h3 className="font-serif font-bold text-lg text-stone-900 mb-1">
                Dispatch Formal Quotation
              </h3>
              <p className="text-xs text-stone-500 mb-4">
                To: {activeQuotationEnquiry.customerName} ({activeQuotationEnquiry.customerEmail})
              </p>

              <form onSubmit={handleSendQuotation} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                    Total Amount in INR (₹)
                  </label>
                  <input
                    type="number"
                    required
                    value={quoteAmount}
                    onChange={(e) => setQuoteAmount(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                    Logistics & Warranty Notes
                  </label>
                  <textarea
                    rows={3}
                    value={quoteNotes}
                    onChange={(e) => setQuoteNotes(e.target.value)}
                    className="w-full p-3 rounded-xl border border-stone-300 text-xs"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveQuotationEnquiry(null)}
                    className="flex-1 py-2.5 rounded-xl border border-stone-200 text-xs font-semibold text-stone-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-[#4E6E58] text-white text-xs font-semibold shadow-xs"
                  >
                    Send Quotation
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Product Editing Modal */}
        {editingProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-stone-200">
              <h3 className="font-serif font-bold text-lg text-stone-900 mb-1">
                Edit Product Listing
              </h3>
              <p className="text-xs text-stone-500 mb-4">
                Updating: {editingProduct.name}
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  updateProduct({
                    ...editingProduct,
                    priceInr: Number(editPrice),
                    description: editDesc,
                    inStock: editStock
                  });
                  setEditingProduct(null);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                    Price in INR (₹)
                  </label>
                  <input
                    type="number"
                    required
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                    className="w-full p-3 rounded-xl border border-stone-300 text-xs"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="stockCheck"
                    checked={editStock}
                    onChange={(e) => setEditStock(e.target.checked)}
                    className="rounded border-stone-300 text-[#4E6E58]"
                  />
                  <label htmlFor="stockCheck" className="text-xs font-medium text-stone-700">
                    Product is In Stock & Available for Delivery
                  </label>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingProduct(null)}
                    className="flex-1 py-2.5 rounded-xl border border-stone-200 text-xs font-semibold text-stone-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-[#4E6E58] text-white text-xs font-semibold shadow-xs"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
