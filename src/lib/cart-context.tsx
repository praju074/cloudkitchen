import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type CartItem = {
  menuItemId: number;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
};

interface CartState {
  restaurantId: number | null;
  restaurantName: string | null;
  restaurantSlug: string | null;
  items: CartItem[];
}

interface CartContextValue extends CartState {
  addItem: (restaurant: { id: number; name: string; slug: string }, item: Omit<CartItem, "quantity">) => void;
  removeItem: (menuItemId: number) => void;
  updateQuantity: (menuItemId: number, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  itemCount: number;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "cloudcraves_cart";

function loadInitial(): CartState {
  if (typeof window === "undefined") return { restaurantId: null, restaurantName: null, restaurantSlug: null, items: [] };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { restaurantId: null, restaurantName: null, restaurantSlug: null, items: [] };
    return JSON.parse(raw);
  } catch {
    return { restaurantId: null, restaurantName: null, restaurantSlug: null, items: [] };
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CartState>({ restaurantId: null, restaurantName: null, restaurantSlug: null, items: [] });

  useEffect(() => {
    setState(loadInitial());
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state]);

  const addItem: CartContextValue["addItem"] = (restaurant, item) => {
    setState((prev) => {
      const sameRestaurant = prev.restaurantId === null || prev.restaurantId === restaurant.id;
      const base = sameRestaurant ? prev.items : [];
      const existing = base.find((i) => i.menuItemId === item.menuItemId);
      const items = existing
        ? base.map((i) => (i.menuItemId === item.menuItemId ? { ...i, quantity: i.quantity + 1 } : i))
        : [...base, { ...item, quantity: 1 }];
      return { restaurantId: restaurant.id, restaurantName: restaurant.name, restaurantSlug: restaurant.slug, items };
    });
  };

  const removeItem = (menuItemId: number) => {
    setState((prev) => {
      const items = prev.items.filter((i) => i.menuItemId !== menuItemId);
      return { ...prev, items, ...(items.length === 0 ? { restaurantId: null, restaurantName: null, restaurantSlug: null } : {}) };
    });
  };

  const updateQuantity = (menuItemId: number, quantity: number) => {
    if (quantity <= 0) return removeItem(menuItemId);
    setState((prev) => ({ ...prev, items: prev.items.map((i) => (i.menuItemId === menuItemId ? { ...i, quantity } : i)) }));
  };

  const clearCart = () => setState({ restaurantId: null, restaurantName: null, restaurantSlug: null, items: [] });

  const subtotal = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ ...state, addItem, removeItem, updateQuantity, clearCart, subtotal, itemCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
