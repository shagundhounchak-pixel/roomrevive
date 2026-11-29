export type UserRole = 'customer' | 'business' | 'admin';

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  avatarUrl?: string;
  role: UserRole;
  phone?: string;
  aiCreditsRemaining: number;
  subscriptionTier: string;
  businessId?: string;
}

export type RoomType =
  | 'Bedroom'
  | 'Living Room'
  | 'Kitchen'
  | 'Bathroom'
  | 'Dining Room'
  | 'Study Room'
  | 'Home Office'
  | 'Kids Room'
  | 'Shop'
  | 'Commercial Office'
  | 'Other';

export type InteriorStyle =
  | 'Modern'
  | 'Minimalist'
  | 'Luxury'
  | 'Scandinavian'
  | 'Bohemian'
  | 'Industrial'
  | 'Indian Modern'
  | 'Japandi'
  | 'Contemporary'
  | 'Traditional Indian'
  | 'Mediterranean';

export type ColorPalette =
  | 'Neutral'
  | 'White and Beige'
  | 'Brown and Cream'
  | 'Pastel'
  | 'Earthy'
  | 'Black and Gold'
  | 'Green and Natural'
  | 'Blue and White'
  | 'Custom';

export type BudgetRange =
  | 'Under ₹5,000'
  | '₹5,000–₹15,000'
  | '₹15,000–₹30,000'
  | '₹30,000–₹50,000'
  | 'Above ₹50,000'
  | 'Custom Budget';

export interface RoomProject {
  id: string;
  userId: string;
  title: string;
  roomType: RoomType;
  originalImageUrl: string;
  notes?: string;
  createdAt: string;
}

export interface AIItemRecommendation {
  id: string;
  name: string;
  category:
    | 'Furniture'
    | 'Seating'
    | 'Beds & Wardrobes'
    | 'Lighting'
    | 'Curtains & Blinds'
    | 'Carpets & Rugs'
    | 'Wall Art & Decor'
    | 'Indoor Plants'
    | 'Storage & Space Savers'
    | 'Accessories';
  imageUrl: string;
  whyItSuits: string;
  suggestedColorAndMaterial: string;
  estimatedPriceRangeInr: string;
  recommendedDimensions?: string;
  budgetAlternative: string;
}

export interface GeneratedDesign {
  id: string;
  projectId: string;
  userId: string;
  originalImageUrl: string;
  transformedImageUrl: string;
  styleApplied: InteriorStyle;
  colorPaletteApplied: ColorPalette | string;
  budgetConsidered: string;
  userPromptInstructions?: string;
  aiProvider: string;
  aiModel: string;
  generationTimeMs: number;
  isFavourite?: boolean;
  createdAt: string;
  disclaimer: string;
  recommendations?: AIItemRecommendation[];
}

export interface Product {
  id: string;
  businessId: string;
  businessName: string;
  businessCity: string;
  name: string;
  category:
    | 'Bedsheets'
    | 'Curtains'
    | 'Sofas'
    | 'Beds'
    | 'Tables'
    | 'Chairs'
    | 'Carpets'
    | 'Rugs'
    | 'Lighting'
    | 'Wall Decor'
    | 'Cushions'
    | 'Storage Furniture'
    | 'Home Accessories';
  description: string;
  priceInr: number;
  images: string[];
  inStock: boolean;
  stockQuantity: number;
  styleTags: InteriorStyle[];
  specifications?: Record<string, string>;
  viewsCount: number;
  isActive: boolean;
  createdAt: string;
}

export interface Business {
  id: string;
  userId: string;
  businessName: string;
  ownerName: string;
  email: string;
  phone: string;
  category: string;
  address: string;
  city: string;
  state: string;
  description: string;
  logoUrl?: string;
  isVerified: boolean;
  rating: number;
  totalReviews: number;
  createdAt: string;
}

export interface CustomerEnquiry {
  id: string;
  customerId: string;
  businessId: string;
  productId?: string;
  productName?: string;
  customerName: string;
  customerPhone?: string;
  customerEmail: string;
  shareContactPermission: boolean;
  message: string;
  status: 'New' | 'Contacted' | 'Quotation Sent' | 'Converted' | 'Closed';
  createdAt: string;
}

export interface Quotation {
  id: string;
  enquiryId: string;
  businessId: string;
  customerId: string;
  items: Array<{ name: string; quantity: number; unitPriceInr: number }>;
  totalAmountInr: number;
  validUntil: string;
  notes?: string;
  status: 'Draft' | 'Sent' | 'Accepted' | 'Rejected' | 'Expired';
  createdAt: string;
}

export interface SubscriptionPlan {
  id: string;
  planName: string;
  planCode: string;
  audience: 'customer' | 'business';
  priceInr: number;
  billingPeriod: string;
  aiCreditsMonthly: number;
  maxProductListings: number;
  features: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggestedActions?: string[];
}
