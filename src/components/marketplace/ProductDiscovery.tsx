import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../types';
import {
  Search,
  Filter,
  Heart,
  MessageSquare,
  ShieldCheck,
  ChevronRight,
  SlidersHorizontal,
  X,
  MapPin,
  Building2,
  Check
} from 'lucide-react';

export const ProductDiscovery: React.FC = () => {
  const {
    products,
    businesses,
    favouriteProductIds,
    toggleFavouriteProduct,
    setEnquiryModalProduct,
    setSelectedProductIdForModal
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedLocation, setSelectedLocation] = useState<string>('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('All');
  const [selectedStyle, setSelectedStyle] = useState<string>('All');

  const categories = [
    'All',
    'Bedsheets',
    'Sofas',
    'Tables',
    'Curtains',
    'Rugs',
    'Lighting',
    'Wall Decor',
    'Chairs'
  ];

  const locations = ['All', 'Jaipur', 'Bengaluru', 'Gurugram', 'Hyderabad', 'Mumbai'];

  // Filter products based on real verified catalog data only
  const filteredProducts = products.filter((prod) => {
    if (selectedCategory !== 'All' && prod.category !== selectedCategory) return false;
    if (selectedLocation !== 'All' && prod.businessCity !== selectedLocation) return false;
    if (selectedStyle !== 'All' && !prod.styleTags.includes(selectedStyle as any)) return false;

    if (selectedPriceRange === 'Under ₹5,000' && prod.priceInr >= 5000) return false;
    if (
      selectedPriceRange === '₹5,000–₹15,000' &&
      (prod.priceInr < 5000 || prod.priceInr > 15000)
    )
      return false;
    if (selectedPriceRange === 'Above ₹15,000' && prod.priceInr <= 15000) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = prod.name.toLowerCase().includes(q);
      const matchDesc = prod.description.toLowerCase().includes(q);
      const matchBiz = prod.businessName.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchBiz) return false;
    }

    return true;
  });

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Marketplace Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4E6E58]/10 text-[#4E6E58] text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            Verified Artisan & Business Catalogue
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900">
            Curated Home Furnishings & Decor
          </h1>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Real products sourced directly from verified Indian manufacturers, furniture studios, and
            local artisans. No fabricated listings.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-200 space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sofas, hand-tufted rugs, brass lighting, bedsheets..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4E6E58] bg-[#FAF8F5]/30"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-3 text-stone-400 hover:text-stone-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Location Filter */}
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="px-3 py-2.5 rounded-xl border border-stone-200 text-xs font-medium text-stone-700 bg-white focus:outline-none focus:ring-1 focus:ring-[#4E6E58]"
              >
                <option value="All">All Cities</option>
                {locations.filter((l) => l !== 'All').map((loc) => (
                  <option key={loc} value={loc}>
                    📍 {loc}
                  </option>
                ))}
              </select>

              {/* Price Filter */}
              <select
                value={selectedPriceRange}
                onChange={(e) => setSelectedPriceRange(e.target.value)}
                className="px-3 py-2.5 rounded-xl border border-stone-200 text-xs font-medium text-stone-700 bg-white focus:outline-none focus:ring-1 focus:ring-[#4E6E58]"
              >
                <option value="All">All Price Tiers</option>
                <option value="Under ₹5,000">Under ₹5,000</option>
                <option value="₹5,000–₹15,000">₹5,000–₹15,000</option>
                <option value="Above ₹15,000">Above ₹15,000</option>
              </select>
            </div>
          </div>

          {/* Category Quick Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            <span className="text-stone-400 font-semibold uppercase text-[11px] shrink-0 mr-1">
              Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full font-medium transition shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#4E6E58] text-white shadow-xs'
                    : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div>
          <div className="flex items-center justify-between text-xs text-stone-500 mb-4 px-1">
            <span>
              Showing <strong>{filteredProducts.length}</strong> verified products
            </span>
            <span className="text-stone-400">All prices in Indian Rupees (INR ₹)</span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-stone-200">
              <Building2 className="w-12 h-12 text-stone-300 mx-auto mb-3" />
              <h3 className="text-lg font-serif font-bold text-stone-800">No products match your filter</h3>
              <p className="text-sm text-stone-500 mt-1 max-w-sm mx-auto">
                Try selecting 'All' for category or city to browse our full registered business catalogue.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => {
                const isFav = favouriteProductIds.includes(product.id);
                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-xs hover:shadow-lg transition-all flex flex-col group"
                  >
                    {/* Image Container */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <button
                        onClick={() => toggleFavouriteProduct(product.id)}
                        className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md shadow-xs transition ${
                          isFav
                            ? 'bg-rose-50 text-rose-500'
                            : 'bg-white/80 text-stone-600 hover:text-stone-900'
                        }`}
                        title="Save to favourites"
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500' : ''}`} />
                      </button>

                      <div className="absolute bottom-3 left-3 bg-stone-900/80 backdrop-blur-xs text-white text-[11px] px-2.5 py-1 rounded-full font-medium">
                        {product.category}
                      </div>

                      {product.inStock ? (
                        <div className="absolute top-3 left-3 bg-emerald-600/90 text-white text-[10px] px-2 py-0.5 rounded-md font-semibold tracking-wide">
                          In Stock
                        </div>
                      ) : (
                        <div className="absolute top-3 left-3 bg-stone-600/90 text-white text-[10px] px-2 py-0.5 rounded-md font-semibold">
                          Out of Stock
                        </div>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 text-xs text-stone-500">
                          <Building2 className="w-3.5 h-3.5 text-stone-400" />
                          <span className="font-medium text-stone-700">{product.businessName}</span>
                          <span>•</span>
                          <span className="flex items-center gap-0.5">
                            <MapPin className="w-3 h-3 text-stone-400" />
                            {product.businessCity}
                          </span>
                        </div>

                        <h3 className="font-serif font-bold text-stone-900 text-base leading-snug group-hover:text-[#4E6E58] transition">
                          {product.name}
                        </h3>

                        <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                          {product.description}
                        </p>
                      </div>

                      {/* Style tags */}
                      {product.styleTags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {product.styleTags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] bg-stone-100 text-stone-600 px-2 py-0.5 rounded-md"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Pricing & Actions */}
                      <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-stone-400 uppercase tracking-wider block">
                            Direct Price
                          </span>
                          <span className="text-lg font-serif font-bold text-stone-900">
                            ₹{product.priceInr.toLocaleString('en-IN')}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedProductIdForModal(product.id)}
                            className="px-3 py-1.5 rounded-xl border border-stone-200 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                          >
                            Details
                          </button>
                          <button
                            onClick={() => setEnquiryModalProduct(product)}
                            className="flex items-center gap-1.5 bg-[#4E6E58] hover:bg-[#3D5745] text-white px-3.5 py-1.5 rounded-xl text-xs font-semibold shadow-xs transition"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>Enquire Now</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
