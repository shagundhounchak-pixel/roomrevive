import { RoomType, InteriorStyle, ColorPalette, AIItemRecommendation } from '../types';

export function generateRoomRecommendations(
  roomType: RoomType,
  style: InteriorStyle,
  palette: ColorPalette | string,
  budgetTier: string
): AIItemRecommendation[] {
  // Comprehensive styling knowledge base mapped dynamically to Room, Style, Palette, and Budget
  const items: AIItemRecommendation[] = [];

  // 1. Core Primary Furniture (Bed, Sofa, or Desk based on RoomType)
  if (roomType === 'Bedroom' || roomType === 'Kids Room') {
    items.push({
      id: 'rec-1',
      name: style === 'Minimalist' || style === 'Japandi'
        ? 'Low-Profile Platform Bed with Floating Headboard'
        : style === 'Luxury'
        ? 'Channel-Tufted Velvet Upholstered King Bed'
        : 'Solid Oak Wood Queen Bed Frame with Cane Inlay',
      category: 'Beds & Wardrobes',
      imageUrl: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
      whyItSuits: `Anchors the ${style} aesthetic, maximizing visual airiness and harmonizing with the ${palette} color scheme.`,
      suggestedColorAndMaterial: style === 'Luxury' ? 'Champagne Beige or Charcoal Velvet' : 'Natural Muted Ash or Teakwood',
      estimatedPriceRangeInr: budgetTier.includes('5,000') || budgetTier.includes('15,000') ? '₹14,000 – ₹22,000' : '₹28,000 – ₹55,000',
      recommendedDimensions: '78" L x 72" W x 40" H (Standard King/Queen)',
      budgetAlternative: 'Plywood core platform bed frame with neutral upholstered headboard DIY wrap (approx. ₹9,000 – ₹12,000).'
    });
  } else if (roomType === 'Living Room' || roomType === 'Commercial Office') {
    items.push({
      id: 'rec-1',
      name: style === 'Scandinavian' || style === 'Minimalist'
        ? 'Oatmeal Bouclé Curved 3-Seater Low Sofa'
        : style === 'Luxury'
        ? 'Deep Emerald Velvet Chesterfield Sofa'
        : 'Clean-Lined Modular Linen Sectional Sofa',
      category: 'Seating',
      imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
      whyItSuits: `Acts as the central social focal point while retaining floor clearance to make the ${roomType} feel expansive.`,
      suggestedColorAndMaterial: 'Textured Oatmeal Bouclé or Natural Linen with oak tapered legs',
      estimatedPriceRangeInr: budgetTier.includes('5,000') || budgetTier.includes('15,000') ? '₹18,000 – ₹26,000' : '₹38,000 – ₹65,000',
      recommendedDimensions: '84" W x 36" D x 32" H',
      budgetAlternative: 'Streamlined fabric 3-seater with detachable washable linen slipcovers (approx. ₹15,000 – ₹19,000).'
    });
  } else {
    items.push({
      id: 'rec-1',
      name: 'Fluted Wood Oval Dining Table / Workstation',
      category: 'Furniture',
      imageUrl: 'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=800&q=80',
      whyItSuits: `Organic oval edges eliminate harsh corners, improving circulation and reflecting ${style} proportions.`,
      suggestedColorAndMaterial: 'Bleached Oak or Matte Walnut with solid wood fluted pedestal',
      estimatedPriceRangeInr: '₹12,000 – ₹28,000',
      recommendedDimensions: '60" L x 36" W x 30" H',
      budgetAlternative: 'MDF core table with natural wood veneer and minimalist hairpin metal legs (approx. ₹7,500 – ₹10,000).'
    });
  }

  // 2. Lighting & Ambiance
  items.push({
    id: 'rec-2',
    name: style === 'Industrial'
      ? 'Matte Black Iron Multi-Arm Chandelier'
      : style === 'Japandi' || style === 'Scandinavian'
      ? 'Wabi-Sabi Pleated Rice Paper Drum Pendant'
      : 'Brushed Brass Architectural Floor Lamp with Marble Base',
    category: 'Lighting',
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    whyItSuits: `Provides warm ambient layered illumination (2700K warm white) that elevates ${palette} finishes without harsh glare.`,
    suggestedColorAndMaterial: 'Satin Brass or Textured Ceramic base with linen or rice paper shade',
    estimatedPriceRangeInr: '₹3,500 – ₹9,500',
    recommendedDimensions: '62" Height (Floor Lamp) or 18" Diameter (Pendant)',
    budgetAlternative: 'Slender tripod standing lamp with bamboo or woven paper shade (approx. ₹1,800 – ₹2,500).'
  });

  // 3. Textiles / Curtains & Rugs
  items.push({
    id: 'rec-3',
    name: style === 'Bohemian' || style === 'Traditional Indian'
      ? 'Hand-Knotted Organic Jute & Wool Textured Area Rug'
      : 'High-Pile Minimalist Geometric Line Wool Rug',
    category: 'Carpets & Rugs',
    imageUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80',
    whyItSuits: `Defines the seating zone, softens footfall acoustics, and grounds the room in warm earthy undertones.`,
    suggestedColorAndMaterial: 'Natural undyed New Zealand wool blend or braided jute in ivory/sand',
    estimatedPriceRangeInr: '₹5,500 – ₹14,000',
    recommendedDimensions: '5 ft x 8 ft (or 6 ft x 9 ft for larger spaces)',
    budgetAlternative: 'Flat-weave cotton dhurrie in monochrome geometric weave (approx. ₹2,200 – ₹3,800).'
  });

  // 4. Window Treatments / Curtains
  items.push({
    id: 'rec-4',
    name: 'Floor-to-Ceiling Semi-Sheer Textured Flax Linen Curtains',
    category: 'Curtains & Blinds',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    whyItSuits: `Hanging curtains right below the ceiling visually elevates ceiling height and diffuses direct sunlight into soft glow.`,
    suggestedColorAndMaterial: 'Natural Flax Beige or Warm Off-White Open-Weave Linen Blend',
    estimatedPriceRangeInr: '₹2,500 – ₹6,000 (Set of 2 Panels)',
    recommendedDimensions: '8 ft or 9 ft Length x 4 ft Width per panel',
    budgetAlternative: 'Slub textured polyester-cotton blend curtains with concealed tab top (approx. ₹1,200 – ₹1,800).'
  });

  // 5. Wall Art & Decor
  items.push({
    id: 'rec-5',
    name: style === 'Traditional Indian' || style === 'Indian Modern'
      ? 'Handcrafted Brass Wall Plates & Carved Teak Jharokha Accents'
      : 'Textured Plaster Minimalist Monochrome Canvas Art (Set of 2)',
    category: 'Wall Art & Decor',
    imageUrl: 'https://images.unsplash.com/photo-1582561424760-0321d75e81fa?auto=format&fit=crop&w=800&q=80',
    whyItSuits: `Creates an engaging focal point on the primary wall that ties together the ${palette} color story.`,
    suggestedColorAndMaterial: 'Heavy acrylic texture on stretched canvas with slim natural oak wood gallery frames',
    estimatedPriceRangeInr: '₹3,000 – ₹8,500',
    recommendedDimensions: '24" x 36" each (Diptych layout)',
    budgetAlternative: 'Framed architectural printable photography in IKEA Ribba wood frames (approx. ₹1,500 – ₹2,200).'
  });

  // 6. Indoor Botanicals & Biophilic Decor
  items.push({
    id: 'rec-6',
    name: 'Fiddle Leaf Fig or Areca Palm in Fluted Terracotta Planter',
    category: 'Indoor Plants',
    imageUrl: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80',
    whyItSuits: `Injects organic vibrancy, softens architectural edges, and improves perceived freshness in the redesigned ${roomType}.`,
    suggestedColorAndMaterial: 'Natural matte terracotta or white ribbed ceramic pot with elevated wooden tripod stand',
    estimatedPriceRangeInr: '₹1,500 – ₹3,500 (Plant + Planter)',
    recommendedDimensions: '4 to 5 ft height for corner placement',
    budgetAlternative: 'Snake Plant (Sansevieria) in locally sourced clay matka pot (approx. ₹600 – ₹1,000).'
  });

  // 7. Space-Saving Storage Solution
  items.push({
    id: 'rec-7',
    name: 'Floating Ash Wood Wall Ledges & Modular Storage Console',
    category: 'Storage & Space Savers',
    imageUrl: 'https://images.unsplash.com/photo-1594040226829-7f251ab46d80?auto=format&fit=crop&w=800&q=80',
    whyItSuits: `Keeps floor surfaces clutter-free while displaying ceramic accents, books, and ambient candles.`,
    suggestedColorAndMaterial: 'Solid Ash Wood or Matte White Melamine with concealed mounting brackets',
    estimatedPriceRangeInr: '₹4,000 – ₹11,000',
    recommendedDimensions: '48" L x 10" D x 8" H',
    budgetAlternative: 'Pre-laminated engineered wood floating shelves (approx. ₹1,400 – ₹2,200).'
  });

  return items;
}
