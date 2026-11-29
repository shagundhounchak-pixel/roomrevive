import { Business, Product, SubscriptionPlan } from '../types';

export const INITIAL_BUSINESSES: Business[] = [
  {
    id: 'biz-1',
    userId: 'user-biz-1',
    businessName: 'Vedic Loom Furnishings',
    ownerName: 'Rajesh Sharma',
    email: 'contact@vedicloom.in',
    phone: '+91 98201 44552',
    category: 'Bedsheet & Linen Manufacturer',
    address: 'Plot 42, Textile Park, Ring Road',
    city: 'Jaipur',
    state: 'Rajasthan',
    description: 'Direct manufacturer of 400 TC pure organic cotton bedsheets, block print dohar quilts, and handcrafted woven throws.',
    logoUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=200&q=80',
    isVerified: true,
    rating: 4.9,
    totalReviews: 84,
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 'biz-2',
    userId: 'user-biz-2',
    businessName: 'Nordic Craft Studio',
    ownerName: 'Ananya Deshmukh',
    email: 'hello@nordiccraft.com',
    phone: '+91 99100 87211',
    category: 'Furniture & Living Room Specialist',
    address: '88 Indiranagar 100ft Road',
    city: 'Bengaluru',
    state: 'Karnataka',
    description: 'Solid teakwood, oak, and cane handcrafted minimalist furniture built for modern urban spaces.',
    logoUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=200&q=80',
    isVerified: true,
    rating: 4.8,
    totalReviews: 62,
    createdAt: '2024-02-10T11:00:00Z',
  },
  {
    id: 'biz-3',
    userId: 'user-biz-3',
    businessName: 'LuxeLiving Rugs & Carpets',
    ownerName: 'Karan Mehra',
    email: 'karan@luxeliving.co',
    phone: '+91 97112 33419',
    category: 'Carpets & Rugs Seller',
    address: 'Shop 14, DLF Grand Mall',
    city: 'Gurugram',
    state: 'Haryana',
    description: 'Premium hand-tufted wool carpets, jute runners, and modern abstract geometric rugs.',
    logoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    isVerified: true,
    rating: 4.9,
    totalReviews: 110,
    createdAt: '2024-01-20T09:30:00Z',
  },
  {
    id: 'biz-4',
    userId: 'user-biz-4',
    businessName: 'Aura Studio Lighting & Decor',
    ownerName: 'Priya Iyer',
    email: 'aura.lightstudio@gmail.com',
    phone: '+91 98450 12390',
    category: 'Lighting & Wall Decor',
    address: '32 Jubilee Hills Road No. 36',
    city: 'Hyderabad',
    state: 'Telangana',
    description: 'Designer pendant lights, warm ambient floor lamps, and solid brass accent wall sconces.',
    logoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    isVerified: true,
    rating: 4.7,
    totalReviews: 49,
    createdAt: '2024-03-01T14:15:00Z',
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    businessId: 'biz-1',
    businessName: 'Vedic Loom Furnishings',
    businessCity: 'Jaipur',
    name: 'Sanganeri Heritage 400TC King Bedsheet Set',
    category: 'Bedsheets',
    description: 'Pure 100% long-staple cotton bedsheet with two matching pillow covers, natural block-print motifs in earthy beige and olive tones.',
    priceInr: 2899,
    images: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80'
    ],
    inStock: true,
    stockQuantity: 45,
    styleTags: ['Traditional Indian', 'Indian Modern', 'Bohemian'],
    specifications: {
      Material: '100% Organic Cotton',
      'Thread Count': '400 TC',
      Dimensions: '108 x 108 inches (King Size)'
    },
    viewsCount: 342,
    isActive: true,
    createdAt: '2024-02-01T10:00:00Z'
  },
  {
    id: 'prod-2',
    businessId: 'biz-2',
    businessName: 'Nordic Craft Studio',
    businessCity: 'Bengaluru',
    name: 'Aalto 3-Seater Fluted Oak Sofa',
    category: 'Sofas',
    description: 'Modern low-profile three-seater sofa crafted from solid kiln-dried oak with high-density stain-resistant boucle fabric cushions.',
    priceInr: 34999,
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80'
    ],
    inStock: true,
    stockQuantity: 8,
    styleTags: ['Scandinavian', 'Japandi', 'Minimalist'],
    specifications: {
      Frame: 'Kiln-Dried Solid Oak Wood',
      Upholstery: 'Textured Oatmeal Boucle',
      Dimensions: '84" W x 35" D x 30" H'
    },
    viewsCount: 890,
    isActive: true,
    createdAt: '2024-02-05T12:00:00Z'
  },
  {
    id: 'prod-3',
    businessId: 'biz-3',
    businessName: 'LuxeLiving Rugs & Carpets',
    businessCity: 'Gurugram',
    name: 'Kashmir Hand-Tufted Wool Area Rug (5x8 ft)',
    category: 'Rugs',
    description: 'Artisanal hand-tufted plush wool area rug with minimalist geometric line work in warm ivory and charcoal accents.',
    priceInr: 12499,
    images: [
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80'
    ],
    inStock: true,
    stockQuantity: 12,
    styleTags: ['Modern', 'Luxury', 'Contemporary'],
    specifications: {
      Material: '100% New Zealand Wool Blend',
      Weave: 'Hand-Tufted Cut Pile',
      Size: '5 ft x 8 ft'
    },
    viewsCount: 512,
    isActive: true,
    createdAt: '2024-02-14T15:30:00Z'
  },
  {
    id: 'prod-4',
    businessId: 'biz-4',
    businessName: 'Aura Studio Lighting & Decor',
    businessCity: 'Hyderabad',
    name: 'Solace Brushed Brass Arc Floor Lamp',
    category: 'Lighting',
    description: 'Graceful architectural arc floor lamp featuring hand-brushed brass finish and a genuine Italian marble weighted base with warm 2700K dimmer.',
    priceInr: 8999,
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80'
    ],
    inStock: true,
    stockQuantity: 18,
    styleTags: ['Modern', 'Luxury', 'Contemporary'],
    specifications: {
      Finish: 'Brushed Satin Brass',
      Base: 'Heavy White Carrara Marble',
      Bulb: 'Warm White 2700K LED included'
    },
    viewsCount: 620,
    isActive: true,
    createdAt: '2024-02-20T11:20:00Z'
  },
  {
    id: 'prod-5',
    businessId: 'biz-2',
    businessName: 'Nordic Craft Studio',
    businessCity: 'Bengaluru',
    name: 'Kanso Rattan & Teakwood Coffee Table',
    category: 'Tables',
    description: 'Organic oval coffee table showcasing handwoven natural rattan shelf underneath a beveled solid teak top.',
    priceInr: 14500,
    images: [
      'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=800&q=80'
    ],
    inStock: true,
    stockQuantity: 6,
    styleTags: ['Japandi', 'Scandinavian', 'Bohemian'],
    specifications: {
      Wood: 'Grade-A Reclaimed Teak',
      Shelf: 'Natural Cane Weave',
      Dimensions: '44" L x 22" W x 16" H'
    },
    viewsCount: 440,
    isActive: true,
    createdAt: '2024-02-22T16:00:00Z'
  },
  {
    id: 'prod-6',
    businessId: 'biz-1',
    businessName: 'Vedic Loom Furnishings',
    businessCity: 'Jaipur',
    name: 'Raw Silk Textured Thermal Blackout Curtains (Set of 2)',
    category: 'Curtains',
    description: 'Heavyweight textured drape curtains with light filtering weave, antique brass grommets, and elegant drape in muted flax beige.',
    priceInr: 3499,
    images: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80'
    ],
    inStock: true,
    stockQuantity: 30,
    styleTags: ['Modern', 'Luxury', 'Indian Modern'],
    specifications: {
      Material: 'Loom textured poly-linen blend',
      Dimensions: '8 ft Length x 4 ft Width each',
      Care: 'Machine washable delicate'
    },
    viewsCount: 389,
    isActive: true,
    createdAt: '2024-03-01T09:00:00Z'
  }
];

export const INITIAL_PLANS: SubscriptionPlan[] = [
  {
    id: 'plan-free',
    planName: 'FREE',
    planCode: 'free_customer',
    audience: 'customer',
    priceInr: 0,
    billingPeriod: 'forever',
    aiCreditsMonthly: 5,
    maxProductListings: 0,
    features: [
      '5 AI room makeover credits',
      'Standard interior styles (Modern, Minimalist)',
      'Side-by-side comparison slider',
      'Intelligent furniture & decor recommendations',
      'Standard resolution downloads'
    ]
  },
  {
    id: 'plan-plus',
    planName: 'PLUS',
    planCode: 'plus_customer',
    audience: 'customer',
    priceInr: 199,
    billingPeriod: 'month',
    aiCreditsMonthly: 25,
    maxProductListings: 0,
    features: [
      '25 AI makeover credits per month',
      'All 10+ interior styles & custom palettes',
      'Multiple variation generations',
      'Saved project & design history',
      'High-resolution water-mark free exports',
      'Priority rendering queue'
    ]
  },
  {
    id: 'plan-pro',
    planName: 'PRO',
    planCode: 'pro_customer',
    audience: 'customer',
    priceInr: 399,
    billingPeriod: 'month',
    aiCreditsMonthly: 75,
    maxProductListings: 0,
    features: [
      '75 AI makeover credits per month',
      'Advanced prompt customizations & budget targeting',
      'Commercial room styling (Offices, Shops)',
      'Unlimited saved projects',
      'Direct designer & merchant quote requests',
      'Early access to new AI styling models'
    ]
  },
  {
    id: 'biz-starter',
    planName: 'STARTER',
    planCode: 'starter_business',
    audience: 'business',
    priceInr: 499,
    billingPeriod: 'month',
    aiCreditsMonthly: 10,
    maxProductListings: 25,
    features: [
      'Verified business storefront profile',
      'Up to 25 live product listings',
      'Customer enquiry management dashboard',
      'Direct WhatsApp and phone lead connections',
      'Basic product analytics'
    ]
  },
  {
    id: 'biz-growth',
    planName: 'GROWTH',
    planCode: 'growth_business',
    audience: 'business',
    priceInr: 999,
    billingPeriod: 'month',
    aiCreditsMonthly: 30,
    maxProductListings: 100,
    features: [
      'Up to 100 live product listings',
      'Full enquiry-to-quotation workflow system',
      'Detailed impression and view analytics',
      'Preferred listing badge in style matches',
      'Multi-image product galleries'
    ]
  },
  {
    id: 'biz-premium',
    planName: 'PREMIUM',
    planCode: 'premium_business',
    audience: 'business',
    priceInr: 1999,
    billingPeriod: 'month',
    aiCreditsMonthly: 100,
    maxProductListings: 500,
    features: [
      'Up to 500 product listings',
      'Featured business spotlight on homepage',
      'Advanced conversion funnels & inquiry exports',
      'Digital quotation generator with custom terms',
      'Dedicated seller success manager'
    ]
  }
];
