import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserProfile,
  RoomProject,
  GeneratedDesign,
  Product,
  Business,
  CustomerEnquiry,
  Quotation,
  SubscriptionPlan
} from '../types';
import {
  INITIAL_BUSINESSES,
  INITIAL_PRODUCTS,
  INITIAL_PLANS
} from '../data/initialData';

interface AppContextType {
  currentUser: UserProfile;
  setCurrentUser: (user: UserProfile) => void;
  projects: RoomProject[];
  addProject: (project: RoomProject) => void;
  generatedDesigns: GeneratedDesign[];
  addGeneratedDesign: (design: GeneratedDesign) => void;
  toggleFavouriteDesign: (designId: string) => void;
  favouriteProductIds: string[];
  toggleFavouriteProduct: (productId: string) => void;
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  businesses: Business[];
  addBusiness: (business: Business) => void;
  updateBusiness: (business: Business) => void;
  enquiries: CustomerEnquiry[];
  addEnquiry: (enquiry: CustomerEnquiry) => void;
  updateEnquiryStatus: (enquiryId: string, status: CustomerEnquiry['status']) => void;
  quotations: Quotation[];
  addQuotation: (quotation: Quotation) => void;
  plans: SubscriptionPlan[];
  updatePlanPrice: (planId: string, newPrice: number) => void;
  activeView: string;
  setActiveView: (view: string) => void;
  selectedProductIdForModal: string | null;
  setSelectedProductIdForModal: (id: string | null) => void;
  enquiryModalProduct: Product | null;
  setEnquiryModalProduct: (product: Product | null) => void;
  notification: string | null;
  showNotification: (msg: string) => void;
  deductCredit: () => boolean;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  logoutUser: () => void;
}

const DEFAULT_USER: UserProfile = {
  id: 'user-demo-1',
  email: 'client@roomrevive.ai',
  fullName: 'Arjun Mehta',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
  role: 'customer',
  phone: '+91 98200 12345',
  aiCreditsRemaining: 5,
  subscriptionTier: 'FREE'
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Persistence state setup
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('rr_user');
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });

  const [projects, setProjects] = useState<RoomProject[]>(() => {
    const saved = localStorage.getItem('rr_projects');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'proj-demo-1',
        userId: 'user-demo-1',
        title: 'Primary Master Bedroom Refresh',
        roomType: 'Bedroom',
        originalImageUrl: 'https://images.unsplash.com/photo-1540518614846-7ede433c4ef0?auto=format&fit=crop&w=1200&q=80',
        notes: 'Needs warm lighting and modern minimalist vibe',
        createdAt: new Date().toISOString()
      }
    ];
  });

  const [generatedDesigns, setGeneratedDesigns] = useState<GeneratedDesign[]>(() => {
    const saved = localStorage.getItem('rr_designs');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'des-demo-1',
        projectId: 'proj-demo-1',
        userId: 'user-demo-1',
        originalImageUrl: 'https://images.unsplash.com/photo-1540518614846-7ede433c4ef0?auto=format&fit=crop&w=1200&q=80',
        transformedImageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
        styleApplied: 'Modern',
        colorPaletteApplied: 'White and Beige',
        budgetConsidered: '₹15,000–₹30,000',
        userPromptInstructions: 'Make the room feel spacious, clean, and warm.',
        aiProvider: 'RoomRevive Smart Engine',
        aiModel: 'RoomRevive-Stylizer-v2.1',
        generationTimeMs: 2400,
        isFavourite: true,
        createdAt: new Date().toISOString(),
        disclaimer: 'AI-generated visual concept for interior styling inspiration.'
      }
    ];
  });

  const [favouriteProductIds, setFavouriteProductIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('rr_fav_products');
    return saved ? JSON.parse(saved) : ['prod-1', 'prod-4'];
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('rr_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [businesses, setBusinesses] = useState<Business[]>(() => {
    const saved = localStorage.getItem('rr_businesses');
    return saved ? JSON.parse(saved) : INITIAL_BUSINESSES;
  });

  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>(() => {
    const saved = localStorage.getItem('rr_enquiries');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'enq-1',
        customerId: 'user-demo-1',
        businessId: 'biz-1',
        productId: 'prod-1',
        productName: 'Sanganeri Heritage 400TC King Bedsheet Set',
        customerName: 'Arjun Mehta',
        customerPhone: '+91 98200 12345',
        customerEmail: 'client@roomrevive.ai',
        shareContactPermission: true,
        message: 'Hi, do you deliver to Mumbai within 3 days? Looking for 2 sets.',
        status: 'Contacted',
        createdAt: new Date(Date.now() - 86400000).toISOString()
      }
    ];
  });

  const [quotations, setQuotations] = useState<Quotation[]>(() => {
    const saved = localStorage.getItem('rr_quotations');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'quote-1',
        enquiryId: 'enq-1',
        businessId: 'biz-1',
        customerId: 'user-demo-1',
        items: [{ name: 'Sanganeri Heritage 400TC King Bedsheet Set', quantity: 2, unitPriceInr: 2899 }],
        totalAmountInr: 5798,
        validUntil: '2026-12-15',
        notes: 'Includes free courier shipping to Mumbai.',
        status: 'Sent',
        createdAt: new Date().toISOString()
      }
    ];
  });

  const [plans, setPlans] = useState<SubscriptionPlan[]>(() => {
    const saved = localStorage.getItem('rr_plans');
    return saved ? JSON.parse(saved) : INITIAL_PLANS;
  });

  const [activeView, setActiveView] = useState<string>('home');
  const [selectedProductIdForModal, setSelectedProductIdForModal] = useState<string | null>(null);
  const [enquiryModalProduct, setEnquiryModalProduct] = useState<Product | null>(null);
  const [notification, setNotification] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  const logoutUser = () => {
    setCurrentUser(DEFAULT_USER);
    setActiveView('home');
    showNotification('Logged out successfully.');
  };

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('rr_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('rr_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('rr_designs', JSON.stringify(generatedDesigns));
  }, [generatedDesigns]);

  useEffect(() => {
    localStorage.setItem('rr_fav_products', JSON.stringify(favouriteProductIds));
  }, [favouriteProductIds]);

  useEffect(() => {
    localStorage.setItem('rr_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('rr_businesses', JSON.stringify(businesses));
  }, [businesses]);

  useEffect(() => {
    localStorage.setItem('rr_enquiries', JSON.stringify(enquiries));
  }, [enquiries]);

  useEffect(() => {
    localStorage.setItem('rr_quotations', JSON.stringify(quotations));
  }, [quotations]);

  useEffect(() => {
    localStorage.setItem('rr_plans', JSON.stringify(plans));
  }, [plans]);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const deductCredit = (): boolean => {
    if (currentUser.aiCreditsRemaining <= 0) {
      showNotification('You have reached your AI makeover credits limit. Upgrade your plan to continue.');
      return false;
    }
    setCurrentUser({
      ...currentUser,
      aiCreditsRemaining: currentUser.aiCreditsRemaining - 1
    });
    return true;
  };

  const addProject = (project: RoomProject) => {
    setProjects([project, ...projects]);
  };

  const addGeneratedDesign = (design: GeneratedDesign) => {
    setGeneratedDesigns([design, ...generatedDesigns]);
  };

  const toggleFavouriteDesign = (designId: string) => {
    setGeneratedDesigns(
      generatedDesigns.map((d) =>
        d.id === designId ? { ...d, isFavourite: !d.isFavourite } : d
      )
    );
  };

  const toggleFavouriteProduct = (productId: string) => {
    setFavouriteProductIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
    showNotification('Favourites updated.');
  };

  const addProduct = (product: Product) => {
    setProducts([product, ...products]);
    showNotification(`Product "${product.name}" added to catalogue.`);
  };

  const updateProduct = (product: Product) => {
    setProducts(products.map((p) => (p.id === product.id ? product : p)));
    showNotification('Product details updated.');
  };

  const deleteProduct = (productId: string) => {
    setProducts(products.filter((p) => p.id !== productId));
    showNotification('Product removed from catalogue.');
  };

  const addBusiness = (business: Business) => {
    setBusinesses([business, ...businesses]);
    showNotification(`Business "${business.businessName}" registered successfully!`);
  };

  const updateBusiness = (business: Business) => {
    setBusinesses(businesses.map((b) => (b.id === business.id ? business : b)));
    showNotification('Business profile updated.');
  };

  const addEnquiry = (enquiry: CustomerEnquiry) => {
    setEnquiries([enquiry, ...enquiries]);
    showNotification('Your enquiry has been delivered to the business!');
  };

  const updateEnquiryStatus = (enquiryId: string, status: CustomerEnquiry['status']) => {
    setEnquiries(
      enquiries.map((e) => (e.id === enquiryId ? { ...e, status } : e))
    );
    showNotification(`Enquiry status updated to ${status}`);
  };

  const addQuotation = (quotation: Quotation) => {
    setQuotations([quotation, ...quotations]);
    showNotification('Quotation successfully dispatched to customer.');
  };

  const updatePlanPrice = (planId: string, newPrice: number) => {
    setPlans(
      plans.map((p) => (p.id === planId ? { ...p, priceInr: newPrice } : p))
    );
    showNotification('Plan pricing updated successfully.');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        projects,
        addProject,
        generatedDesigns,
        addGeneratedDesign,
        toggleFavouriteDesign,
        favouriteProductIds,
        toggleFavouriteProduct,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        businesses,
        addBusiness,
        updateBusiness,
        enquiries,
        addEnquiry,
        updateEnquiryStatus,
        quotations,
        addQuotation,
        plans,
        updatePlanPrice,
        activeView,
        setActiveView,
        selectedProductIdForModal,
        setSelectedProductIdForModal,
        enquiryModalProduct,
        setEnquiryModalProduct,
        notification,
        showNotification,
        deductCredit,
        isAuthModalOpen,
        setIsAuthModalOpen,
        logoutUser
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
