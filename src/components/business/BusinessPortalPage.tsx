import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Business } from '../../types';
import { Building2, ShieldCheck, Check, ArrowRight, Store, Send } from 'lucide-react';

export const BusinessPortalPage: React.FC = () => {
  const { addBusiness, setActiveView, currentUser, setCurrentUser, showNotification } = useApp();

  const [bizName, setBizName] = useState('');
  const [ownerName, setOwnerName] = useState(currentUser.fullName || '');
  const [email, setEmail] = useState(currentUser.email || '');
  const [phone, setPhone] = useState(currentUser.phone || '');
  const [category, setCategory] = useState('Furniture shop');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [state, setState] = useState('Karnataka');
  const [description, setDescription] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bizName || !email || !phone) return;

    const newBizId = `biz-${Date.now()}`;
    const newBiz: Business = {
      id: newBizId,
      userId: currentUser.id,
      businessName: bizName,
      ownerName,
      email,
      phone,
      category,
      address: address || 'High Street Commercial Complex',
      city,
      state,
      description: description || 'Specialist home decor and artisan furnishing studio.',
      logoUrl:
        'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=200&q=80',
      isVerified: true,
      rating: 5.0,
      totalReviews: 1,
      createdAt: new Date().toISOString()
    };

    addBusiness(newBiz);

    // Switch current user persona to business
    setCurrentUser({
      ...currentUser,
      role: 'business',
      businessId: newBizId,
      fullName: ownerName
    });

    setActiveView('business-dashboard');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4E6E58]/10 text-[#4E6E58] text-xs font-semibold uppercase tracking-wider">
            <Store className="w-3.5 h-3.5" />
            Partner With RoomRevive AI
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900">
            Connect Your Furnishing Business With Homeowners
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Put your real sofas, beds, fabrics, carpets, and lights inside customer room makeovers.
            Receive inquiries and send official digital quotations.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-2">
            <h4 className="font-serif font-bold text-stone-900 text-base">Direct Customer Inquiries</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Customers styling rooms can enquire directly on products with phone & email
              permissions.
            </p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-2">
            <h4 className="font-serif font-bold text-stone-900 text-base">Verified Badge</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Stand out against unverified listings with a trusted supplier identity and official
              store profile.
            </p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-2">
            <h4 className="font-serif font-bold text-stone-900 text-base">Quotation Generator</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Issue itemized proposals with shipping fees and terms directly from your business
              portal.
            </p>
          </div>
        </div>

        {/* Registration Form */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-stone-200 shadow-sm max-w-2xl mx-auto space-y-6">
          <div>
            <h3 className="font-serif font-bold text-2xl text-stone-900">
              Register Your Business Storefront
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Complete your verification profile to start listing products.
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                Business Name
              </label>
              <input
                type="text"
                required
                value={bizName}
                onChange={(e) => setBizName(e.target.value)}
                placeholder="e.g. Malabar Teak & Decor"
                className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#4E6E58]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                  Owner / Representative Name
                </label>
                <input
                  type="text"
                  required
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="e.g. Ramesh Varma"
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                  Business Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm bg-white"
                >
                  <option value="Furniture shop">Furniture shop</option>
                  <option value="Bedsheet manufacturer">Bedsheet manufacturer</option>
                  <option value="Curtain seller">Curtain seller</option>
                  <option value="Home decor shop">Home decor shop</option>
                  <option value="Lighting store">Lighting store</option>
                  <option value="Interior designer">Interior designer</option>
                  <option value="Carpet and rug seller">Carpet & rug seller</option>
                  <option value="Home furnishing business">Home furnishing business</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="sales@business.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                  Phone (WhatsApp Active)
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98000 00000"
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                  City
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                  State
                </label>
                <input
                  type="text"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                Storefront Address
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Shop number, street, locality"
                className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                Business Description & Speciality
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your manufacturing heritage, materials used, custom fabrication capabilities, etc."
                className="w-full p-4 rounded-xl border border-stone-300 text-sm"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-[#4E6E58] hover:bg-[#3D5745] text-white py-3 rounded-full text-sm font-semibold transition shadow-md flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Submit Registration & Enter Dashboard</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
