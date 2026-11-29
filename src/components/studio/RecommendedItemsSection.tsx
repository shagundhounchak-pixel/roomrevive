import React, { useState } from 'react';
import { AIItemRecommendation, InteriorStyle, RoomType } from '../../types';
import {
  Sparkles,
  Info,
  DollarSign,
  Maximize2,
  Tag,
  Palette,
  CheckCircle2,
  Filter,
  ExternalLink
} from 'lucide-react';

interface RecommendedItemsSectionProps {
  recommendations: AIItemRecommendation[];
  roomType: RoomType;
  style: InteriorStyle;
}

export const RecommendedItemsSection: React.FC<RecommendedItemsSectionProps> = ({
  recommendations,
  roomType,
  style
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Furniture',
    'Seating',
    'Beds & Wardrobes',
    'Lighting',
    'Curtains & Blinds',
    'Carpets & Rugs',
    'Wall Art & Decor',
    'Indoor Plants',
    'Storage & Space Savers'
  ];

  const filteredItems = selectedCategory === 'All'
    ? recommendations
    : recommendations.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-8 pt-8 border-t border-stone-200">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4E6E58]/10 text-[#4E6E58] text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Curated Stylist Intelligence
          </div>
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
            Recommended Items for Your New Room
          </h3>
          <p className="text-xs sm:text-sm text-stone-500 mt-1 max-w-2xl">
            Selected by our design engine to recreate the {style} aesthetic seen in your makeover. 
            Use these specifications to explore options at your favorite local or online home decor stores.
          </p>
        </div>

        <span className="text-xs font-semibold text-stone-500 bg-white px-3 py-1.5 rounded-xl border border-stone-200 shrink-0">
          {recommendations.length} AI Recommendations
        </span>
      </div>

      {/* Mandatory Customer Disclaimer Box */}
      <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200 text-xs sm:text-sm text-amber-950 flex items-start gap-3 shadow-xs">
        <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="block font-semibold mb-0.5 text-amber-900">
            Independent Advisory Disclaimer:
          </strong>
          RoomRevive AI provides AI-generated interior design inspiration and product recommendations.
          We do not sell, stock, or deliver products. Customers can independently explore and purchase
          recommended items from their preferred online or offline retailers.
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full font-medium whitespace-nowrap transition ${
              selectedCategory === cat
                ? 'bg-[#4E6E58] text-white shadow-xs font-semibold'
                : 'bg-white hover:bg-stone-100 text-stone-700 border border-stone-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Recommendation Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between group"
          >
            {/* Visual Illustrative Reference */}
            <div>
              <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-xs text-white text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {item.category}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 space-y-4">
                <div>
                  <h4 className="font-serif font-bold text-lg text-stone-900 group-hover:text-[#4E6E58] transition leading-snug">
                    {item.name}
                  </h4>
                  <p className="text-xs text-stone-600 mt-2 leading-relaxed bg-[#FAF8F5] p-3 rounded-xl border border-stone-100">
                    <strong className="text-stone-800 block text-[11px] uppercase tracking-wider mb-0.5">
                      Why it suits this room:
                    </strong>
                    {item.whyItSuits}
                  </p>
                </div>

                {/* Material & Colors */}
                <div className="space-y-1.5 text-xs text-stone-700">
                  <div className="flex items-start gap-2">
                    <Palette className="w-4 h-4 text-[#4E6E58] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-stone-900">Suggested Tone & Texture: </span>
                      <span>{item.suggestedColorAndMaterial}</span>
                    </div>
                  </div>

                  {item.recommendedDimensions && (
                    <div className="flex items-start gap-2 pt-1">
                      <Maximize2 className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-stone-900">Recommended Size: </span>
                        <span>{item.recommendedDimensions}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Budget Alternative Advice */}
                <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-100 text-xs text-emerald-900">
                  <span className="font-bold block text-[10px] uppercase tracking-wider text-emerald-800">
                    💡 Budget-Friendly Alternative:
                  </span>
                  <p className="mt-0.5 text-[11px] leading-relaxed">{item.budgetAlternative}</p>
                </div>
              </div>
            </div>

            {/* Estimated Price Range Footer (Advisory Only) */}
            <div className="p-5 pt-3 border-t border-stone-100 bg-[#FAF8F5]/50 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">
                  Estimated Market Cost
                </span>
                <span className="font-serif font-bold text-base text-stone-900">
                  {item.estimatedPriceRangeInr}
                </span>
              </div>

              <span className="text-[11px] text-stone-500 font-medium bg-white px-2.5 py-1 rounded-lg border border-stone-200">
                Independent retail
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
