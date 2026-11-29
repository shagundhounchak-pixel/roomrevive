import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../types';
import { X, Send, ShieldCheck, MapPin, Building2, Phone, Mail, CheckCircle } from 'lucide-react';

export const EnquiryModal: React.FC = () => {
  const {
    enquiryModalProduct,
    setEnquiryModalProduct,
    currentUser,
    addEnquiry,
    showNotification
  } = useApp();

  if (!enquiryModalProduct) return null;

  const [message, setMessage] = useState(
    `Hello! I am interested in "${enquiryModalProduct.name}" listed at ₹${enquiryModalProduct.priceInr.toLocaleString(
      'en-IN'
    )}. Please share availability and delivery timeframe.`
  );
  const [phone, setPhone] = useState(currentUser.phone || '');
  const [shareContactPermission, setShareContactPermission] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      addEnquiry({
        id: `enq-${Date.now()}`,
        customerId: currentUser.id,
        businessId: enquiryModalProduct.businessId,
        productId: enquiryModalProduct.id,
        productName: enquiryModalProduct.name,
        customerName: currentUser.fullName,
        customerEmail: currentUser.email,
        customerPhone: phone,
        shareContactPermission,
        message,
        status: 'New',
        createdAt: new Date().toISOString()
      });

      setIsSubmitting(false);
      setEnquiryModalProduct(null);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95">
        {/* Header */}
        <div className="bg-[#FAF8F5] border-b border-stone-200 p-5 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold text-[#4E6E58] uppercase tracking-wider">
              Direct Business Enquiry
            </span>
            <h3 className="font-serif font-bold text-lg text-stone-900">
              Enquire with {enquiryModalProduct.businessName}
            </h3>
          </div>
          <button
            onClick={() => setEnquiryModalProduct(null)}
            className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-200/50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product mini summary */}
        <div className="p-4 bg-stone-50 border-b border-stone-100 flex items-center gap-3">
          <img
            src={enquiryModalProduct.images[0]}
            alt={enquiryModalProduct.name}
            className="w-14 h-14 object-cover rounded-xl border border-stone-200 shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-semibold text-stone-900 truncate">
              {enquiryModalProduct.name}
            </h4>
            <div className="text-xs text-stone-500 flex items-center gap-2 mt-0.5">
              <span className="font-bold text-stone-800">
                ₹{enquiryModalProduct.priceInr.toLocaleString('en-IN')}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {enquiryModalProduct.businessCity}
              </span>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
              Your Name
            </label>
            <input
              type="text"
              disabled
              value={currentUser.fullName}
              className="w-full px-3 py-2 bg-stone-100 rounded-xl text-sm text-stone-600 border border-stone-200 cursor-not-allowed"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                Email Address
              </label>
              <input
                type="email"
                disabled
                value={currentUser.email}
                className="w-full px-3 py-2 bg-stone-100 rounded-xl text-sm text-stone-600 border border-stone-200 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98000 00000"
                className="w-full px-3 py-2 rounded-xl text-sm text-stone-800 border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#4E6E58]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
              Message or Specific Requirements
            </label>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-3 rounded-xl text-sm text-stone-800 border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#4E6E58]"
            />
          </div>

          <div className="flex items-start gap-2.5 pt-1">
            <input
              type="checkbox"
              id="shareContact"
              checked={shareContactPermission}
              onChange={(e) => setShareContactPermission(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-stone-300 text-[#4E6E58] focus:ring-[#4E6E58]"
            />
            <label htmlFor="shareContact" className="text-xs text-stone-600">
              I authorize {enquiryModalProduct.businessName} to contact me directly with quotations
              and product specifications.
            </label>
          </div>

          <div className="pt-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 bg-[#4E6E58] hover:bg-[#3D5745] text-white py-3 rounded-full text-sm font-semibold shadow-md transition disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? 'Sending Enquiry...' : 'Submit Enquiry to Seller'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
