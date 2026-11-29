import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, Heart, MessageSquare, Building2, MapPin, CheckCircle2 } from 'lucide-react';

export const ProductDetailsModal: React.FC = () => {
  const {
    products,
    selectedProductIdForModal,
    setSelectedProductIdForModal,
    favouriteProductIds,
    toggleFavouriteProduct,
    setEnquiryModalProduct
  } = useApp();

  if (!selectedProductIdForModal) return null;

  const product = products.find((p) => p.id === selectedProductIdForModal);
  if (!product) return null;

  const isFav = favouriteProductIds.includes(product.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#FAF8F5] border-b border-stone-200 p-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-stone-500">
            <Building2 className="w-4 h-4 text-[#4E6E58]" />
            <span className="font-semibold text-stone-800">{product.businessName}</span>
            <span>•</span>
            <span>{product.businessCity}</span>
          </div>
          <button
            onClick={() => setSelectedProductIdForModal(null)}
            className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-200/50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Main Gallery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {product.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`${product.name} preview ${i + 1}`}
                className="w-full h-52 object-cover rounded-2xl border border-stone-200"
              />
            ))}
          </div>

          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs text-[#4E6E58] bg-[#EBF1ED] px-2.5 py-0.5 rounded-full font-semibold">
                  {product.category}
                </span>
                <h2 className="font-serif font-bold text-2xl text-stone-900 mt-1">
                  {product.name}
                </h2>
              </div>
              <div className="text-right">
                <span className="text-xs text-stone-400 uppercase tracking-wider block">Price</span>
                <span className="text-2xl font-serif font-bold text-stone-900">
                  ₹{product.priceInr.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <p className="text-sm text-stone-600 mt-3 leading-relaxed">{product.description}</p>
          </div>

          {/* Specifications */}
          {product.specifications && Object.keys(product.specifications).length > 0 && (
            <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200">
              <h4 className="text-xs font-semibold uppercase text-stone-500 tracking-wider mb-2">
                Verified Product Specifications
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {Object.entries(product.specifications).map(([key, val]) => (
                  <div key={key} className="flex justify-between py-1 border-b border-stone-200/60">
                    <span className="text-stone-500">{key}:</span>
                    <span className="font-semibold text-stone-800">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[#FAF8F5] border-t border-stone-200 flex items-center justify-between">
          <button
            onClick={() => toggleFavouriteProduct(product.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition ${
              isFav
                ? 'bg-rose-50 border-rose-200 text-rose-600'
                : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500' : ''}`} />
            <span>{isFav ? 'Saved in Favourites' : 'Add to Favourites'}</span>
          </button>

          <button
            onClick={() => {
              setSelectedProductIdForModal(null);
              setEnquiryModalProduct(product);
            }}
            className="flex items-center gap-2 bg-[#4E6E58] hover:bg-[#3D5745] text-white px-6 py-2.5 rounded-full text-xs font-semibold shadow-sm transition"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Enquire with Seller</span>
          </button>
        </div>
      </div>
    </div>
  );
};
