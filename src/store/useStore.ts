import { create } from 'zustand';

export interface CartItem {
  id: string;
  title: string;
  price: number; // in INR
  quantity: number;
  positioning: string;
  image: string;
  selectedBloodGroup?: string;
  selectedCareTier?: string;
}

export interface AssessmentAnswers {
  concern: string[];
  bloodGroup: string;
  lifestyle: string;
  goals: string[];
}

export interface RecommendationData {
  blueprint: string;
  recommendedStackName: string;
  recommendedProducts: string[];
  lifestyleTips: string[];
  suggestedCareTier?: string;
}

interface AJAVEDAState {
  // UI States
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  toggleCart: () => void;
 
  // Cart States
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeFromCart: (uniqueId: string) => void;
  updateQuantity: (uniqueId: string, quantity: number) => void;
  clearCart: () => void;
  
  // Pricing Calculations
  getSubtotal: () => number;
  getDiscount: () => { amount: number; name: string };
  getTotal: () => number;

  // Assessment States
  answers: AssessmentAnswers | null;
  setAnswers: (answers: AssessmentAnswers) => void;
  recommendation: RecommendationData | null;
  setRecommendation: (recommendation: RecommendationData | null) => void;
  isLoadingRec: boolean;
  setLoadingRec: (loading: boolean) => void;
}

export const useStore = create<AJAVEDAState>((set, get) => ({
  // UI
  isCartOpen: false,
  setCartOpen: (open) => set({ isCartOpen: open }),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),

  // Cart
  cart: [],
  addToCart: (newItem) => {
    set((state) => {
      // Find matching item by base ID AND selected variants
      const existingIndex = state.cart.findIndex(
        (item) => 
          item.id === newItem.id && 
          item.selectedBloodGroup === newItem.selectedBloodGroup &&
          item.selectedCareTier === newItem.selectedCareTier
      );
      
      const qtyToAdd = newItem.quantity || 1;

      if (existingIndex > -1) {
        const updatedCart = [...state.cart];
        updatedCart[existingIndex].quantity += qtyToAdd;
        return { cart: updatedCart, isCartOpen: true };
      }
      
      return { 
        cart: [...state.cart, { ...newItem, quantity: qtyToAdd }], 
        isCartOpen: true 
      };
    });
  },
  removeFromCart: (uniqueId) => {
    set((state) => ({
      // Remove item matching unique combination (we can match both id, bloodGroup, and careTier, or check if the exact item matches)
      cart: state.cart.filter((item) => {
        // If uniqueId is composite like p1-A+-IntegratedCare, we match that, otherwise match exact item
        const itemKey = `${item.id}-${item.selectedBloodGroup || ''}-${item.selectedCareTier || ''}`;
        return itemKey !== uniqueId && item.id !== uniqueId;
      }),
    }));
  },
  updateQuantity: (uniqueId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(uniqueId);
      return;
    }
    set((state) => ({
      cart: state.cart.map((item) => {
        const itemKey = `${item.id}-${item.selectedBloodGroup || ''}-${item.selectedCareTier || ''}`;
        if (itemKey === uniqueId || item.id === uniqueId) {
          return { ...item, quantity };
        }
        return item;
      }),
    }));
  },
  clearCart: () => set({ cart: [] }),

  // Pricing Calculations with Auto-applied Stacks
  getSubtotal: () => {
    return get().cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  },

  getDiscount: () => {
    const cart = get().cart;
    
    // Check for Metabolic Wellness Stack:
    // Metabolic Supplement (p1), Fasting Powder (p3), Diabetes Sample Kit (p2)
    const hasP1 = cart.some(item => item.id === 'p1' && item.quantity >= 1);
    const hasP2 = cart.some(item => item.id === 'p2' && item.quantity >= 1);
    const hasP3 = cart.some(item => item.id === 'p3' && item.quantity >= 1);

    if (hasP1 && hasP2 && hasP3) {
      return { amount: 799, name: 'Metabolic Stack Bundle Discount' };
    }

    // Check for Digestive Wellness Stack:
    // Constipation Medicine (p4), Fasting Powder (p3)
    const hasP4 = cart.some(item => item.id === 'p4' && item.quantity >= 1);
    if (hasP4 && hasP3) {
      return { amount: 499, name: 'Digestive Stack Bundle Discount' };
    }

    // Check for Mobility Recovery Stack:
    // Joint Pain Relief Oil (p5), Metabolic Supplement (p1)
    const hasP5 = cart.some(item => item.id === 'p5' && item.quantity >= 1);
    if (hasP5 && hasP1) {
      return { amount: 699, name: 'Mobility Stack Bundle Discount' };
    }

    return { amount: 0, name: '' };
  },

  getTotal: () => {
    const subtotal = get().getSubtotal();
    const discount = get().getDiscount().amount;
    return Math.max(0, subtotal - discount);
  },

  // Assessment
  answers: null,
  setAnswers: (answers) => set({ answers }),
  recommendation: null,
  setRecommendation: (recommendation) => set({ recommendation }),
  isLoadingRec: false,
  setLoadingRec: (isLoadingRec) => set({ isLoadingRec }),
}));
