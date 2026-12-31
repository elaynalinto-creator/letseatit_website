import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getCouponByCode } from '../data/restaurants';
import type {
  CartItem,
  CustomerDetails,
  Dish,
  Order,
  PaymentMethod,
  PricingSummary,
  Restaurant,
} from '../types';
import { calculatePricing, generateOrderId } from '../utils/orders';

const CART_STORAGE_KEY = 'lets-eat-it:cart:v1';
const ORDERS_STORAGE_KEY = 'lets-eat-it:orders:v1';
const COUPON_STORAGE_KEY = 'lets-eat-it:coupon:v1';
const NOTE_STORAGE_KEY = 'lets-eat-it:note:v1';

interface ToastState {
  id: number;
  message: string;
  tone: 'default' | 'success' | 'error';
}

interface PendingSwitchState {
  restaurant: Restaurant;
  dish: Dish;
}

interface StoreContextValue {
  cart: CartItem[];
  orders: Order[];
  couponCode: string | null;
  cookingNote: string;
  pricing: PricingSummary;
  cartCount: number;
  cartRestaurantId: string | null;
  cartRestaurantName: string | null;
  toast: ToastState | null;
  pendingSwitch: PendingSwitchState | null;
  addToCart: (restaurant: Restaurant, dish: Dish) => void;
  confirmSwitchKitchen: () => void;
  cancelSwitchKitchen: () => void;
  updateQuantity: (dishId: string, delta: number) => void;
  removeItem: (dishId: string) => void;
  clearCart: () => void;
  getItemQuantity: (dishId: string) => number;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  setCookingNote: (note: string) => void;
  placeOrder: (params: {
    customer: CustomerDetails;
    paymentMethod: PaymentMethod;
    paymentReference?: string;
  }) => Order | null;
  cancelOrder: (orderId: string, reason: string) => void;
  reorder: (order: Order) => { ok: boolean; message: string };
  showToast: (message: string, tone?: 'default' | 'success' | 'error') => void;
  dismissToast: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function sanitizeCartItem(raw: unknown): CartItem | null {
  if (!isPlainObject(raw)) return null;
  if (
    !isNonEmptyString(raw.dishId) ||
    !isNonEmptyString(raw.restaurantId) ||
    !isNonEmptyString(raw.restaurantSlug) ||
    !isNonEmptyString(raw.restaurantName) ||
    !isNonEmptyString(raw.name) ||
    !isFiniteNumber(raw.price) ||
    raw.price < 0 ||
    !isFiniteNumber(raw.quantity) ||
    raw.quantity < 1
  ) {
    return null;
  }

  return {
    dishId: raw.dishId,
    restaurantId: raw.restaurantId,
    restaurantSlug: raw.restaurantSlug,
    restaurantName: raw.restaurantName,
    name: raw.name,
    price: raw.price,
    isVeg: Boolean(raw.isVeg),
    category: typeof raw.category === 'string' ? raw.category : 'Menu',
    quantity: Math.floor(raw.quantity),
  };
}

function sanitizeCart(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw.map(sanitizeCartItem).filter((item): item is CartItem => item !== null);
}

function sanitizeOrder(raw: unknown): Order | null {
  if (!isPlainObject(raw)) return null;
  if (
    !isNonEmptyString(raw.id) ||
    !isFiniteNumber(raw.placedAt) ||
    !isNonEmptyString(raw.restaurantId) ||
    !isNonEmptyString(raw.restaurantSlug) ||
    !isNonEmptyString(raw.restaurantName)
  ) {
    return null;
  }

  const items = sanitizeCart(raw.items);
  if (items.length === 0) return null;

  if (!isPlainObject(raw.customer) || !isPlainObject(raw.pricing)) {
    return null;
  }

  const customer = raw.customer;
  const pricing = raw.pricing;
  if (
    !isFiniteNumber(pricing.subtotal) ||
    !isFiniteNumber(pricing.discount) ||
    !isFiniteNumber(pricing.deliveryFee) ||
    !isFiniteNumber(pricing.taxes) ||
    !isFiniteNumber(pricing.total)
  ) {
    return null;
  }

  const paymentMethod: PaymentMethod =
    raw.paymentMethod === 'online_demo' ? 'online_demo' : 'cod';

  return {
    id: raw.id,
    placedAt: raw.placedAt,
    restaurantId: raw.restaurantId,
    restaurantSlug: raw.restaurantSlug,
    restaurantName: raw.restaurantName,
    items,
    customer: {
      fullName: typeof customer.fullName === 'string' ? customer.fullName : 'Guest',
      phone: typeof customer.phone === 'string' ? customer.phone : '',
      address: typeof customer.address === 'string' ? customer.address : '',
      area: typeof customer.area === 'string' ? customer.area : '',
      pincode: typeof customer.pincode === 'string' ? customer.pincode : '',
      instructions: typeof customer.instructions === 'string' ? customer.instructions : '',
    },
    paymentMethod,
    paymentReference:
      typeof raw.paymentReference === 'string' ? raw.paymentReference : undefined,
    cookingNote: typeof raw.cookingNote === 'string' ? raw.cookingNote : '',
    pricing: {
      subtotal: pricing.subtotal,
      discount: pricing.discount,
      couponCode: typeof pricing.couponCode === 'string' ? pricing.couponCode : null,
      deliveryFee: pricing.deliveryFee,
      taxes: pricing.taxes,
      total: pricing.total,
    },
    cancelledAt: isFiniteNumber(raw.cancelledAt) ? raw.cancelledAt : undefined,
    cancellationReason:
      typeof raw.cancellationReason === 'string' ? raw.cancellationReason : undefined,
  };
}

function sanitizeOrders(raw: unknown): Order[] {
  if (!Array.isArray(raw)) return [];
  return raw.map(sanitizeOrder).filter((order): order is Order => order !== null);
}

function sanitizeCoupon(raw: unknown): string | null {
  return typeof raw === 'string' && raw.trim().length > 0 ? raw.trim().toUpperCase() : null;
}

function sanitizeNote(raw: unknown): string {
  return typeof raw === 'string' ? raw.slice(0, 200) : '';
}

function readStorage<T>(key: string, fallback: T, sanitize: (raw: unknown) => T): T {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return fallback;
    }
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed: unknown = JSON.parse(raw);
    return sanitize(parsed);
  } catch {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore cleanup errors in restricted browsing contexts
    }
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(CART_STORAGE_KEY, [], sanitizeCart)
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    readStorage<Order[]>(ORDERS_STORAGE_KEY, [], sanitizeOrders)
  );
  const [couponCode, setCouponCode] = useState<string | null>(() =>
    readStorage<string | null>(COUPON_STORAGE_KEY, null, sanitizeCoupon)
  );
  const [cookingNote, setCookingNoteState] = useState<string>(() =>
    readStorage<string>(NOTE_STORAGE_KEY, '', sanitizeNote)
  );
  const [toast, setToast] = useState<ToastState | null>(null);
  const [pendingSwitch, setPendingSwitch] = useState<PendingSwitchState | null>(null);

  useEffect(() => {
    writeStorage(CART_STORAGE_KEY, cart);
  }, [cart]);

  useEffect(() => {
    writeStorage(ORDERS_STORAGE_KEY, orders);
  }, [orders]);

  useEffect(() => {
    writeStorage(COUPON_STORAGE_KEY, couponCode);
  }, [couponCode]);

  useEffect(() => {
    writeStorage(NOTE_STORAGE_KEY, cookingNote);
  }, [cookingNote]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback(
    (message: string, tone: 'default' | 'success' | 'error' = 'default') => {
      setToast({ id: Date.now(), message, tone });
    },
    []
  );

  const dismissToast = useCallback(() => setToast(null), []);

  const pricing = useMemo(() => calculatePricing(cart, couponCode), [cart, couponCode]);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );

  const cartRestaurantId = cart.length > 0 ? cart[0].restaurantId : null;
  const cartRestaurantName = cart.length > 0 ? cart[0].restaurantName : null;

  const insertDish = useCallback(
    (restaurant: Restaurant, dish: Dish, replaceExisting = false) => {
      setCart((prev) => {
        if (replaceExisting) {
          return [
            {
              dishId: dish.id,
              restaurantId: restaurant.id,
              restaurantSlug: restaurant.slug,
              restaurantName: restaurant.name,
              name: dish.name,
              price: dish.price,
              isVeg: dish.isVeg,
              category: dish.category,
              quantity: 1,
            },
          ];
        }
        const existing = prev.find((item) => item.dishId === dish.id);
        if (existing) {
          return prev.map((item) =>
            item.dishId === dish.id ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [
          ...prev,
          {
            dishId: dish.id,
            restaurantId: restaurant.id,
            restaurantSlug: restaurant.slug,
            restaurantName: restaurant.name,
            name: dish.name,
            price: dish.price,
            isVeg: dish.isVeg,
            category: dish.category,
            quantity: 1,
          },
        ];
      });
      if (replaceExisting) {
        setCouponCode(null);
        setCookingNoteState('');
      }
      showToast(`Added ${dish.name} to cart`, 'success');
    },
    [showToast]
  );

  const addToCart = useCallback(
    (restaurant: Restaurant, dish: Dish) => {
      if (cart.length > 0 && cart[0].restaurantId !== restaurant.id) {
        setPendingSwitch({ restaurant, dish });
        return;
      }
      insertDish(restaurant, dish, false);
    },
    [cart, insertDish]
  );

  const confirmSwitchKitchen = useCallback(() => {
    if (!pendingSwitch) return;
    insertDish(pendingSwitch.restaurant, pendingSwitch.dish, true);
    setPendingSwitch(null);
  }, [pendingSwitch, insertDish]);

  const cancelSwitchKitchen = useCallback(() => {
    setPendingSwitch(null);
  }, []);

  const updateQuantity = useCallback(
    (dishId: string, delta: number) => {
      setCart((prev) =>
        prev
          .map((item) =>
            item.dishId === dishId ? { ...item, quantity: item.quantity + delta } : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const removeItem = useCallback(
    (dishId: string) => {
      setCart((prev) => {
        const target = prev.find((item) => item.dishId === dishId);
        if (target) {
          showToast(`Removed ${target.name}`, 'default');
        }
        return prev.filter((item) => item.dishId !== dishId);
      });
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setCouponCode(null);
    setCookingNoteState('');
  }, []);

  const getItemQuantity = useCallback(
    (dishId: string) => cart.find((item) => item.dishId === dishId)?.quantity ?? 0,
    [cart]
  );

  const applyCoupon = useCallback(
    (rawCode: string): { ok: boolean; message: string } => {
      const code = rawCode.trim().toUpperCase();
      if (!code) {
        return { ok: false, message: 'Enter a coupon code to apply.' };
      }
      const coupon = getCouponByCode(code);
      if (!coupon) {
        return { ok: false, message: `Coupon "${code}" was not recognized.` };
      }
      const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
      if (subtotal < coupon.minSubtotal) {
        return {
          ok: false,
          message: `${coupon.code} requires a minimum subtotal of ₹${coupon.minSubtotal}.`,
        };
      }
      setCouponCode(coupon.code);
      showToast(`Applied ${coupon.code} (${coupon.label})`, 'success');
      return { ok: true, message: `Applied ${coupon.code} — ${coupon.label}.` };
    },
    [cart, showToast]
  );

  const removeCoupon = useCallback(() => {
    setCouponCode(null);
    showToast('Coupon removed', 'default');
  }, [showToast]);

  const setCookingNote = useCallback((note: string) => {
    setCookingNoteState(note.slice(0, 200));
  }, []);

  const placeOrder = useCallback(
    ({
      customer,
      paymentMethod,
      paymentReference,
    }: {
      customer: CustomerDetails;
      paymentMethod: PaymentMethod;
      paymentReference?: string;
    }): Order | null => {
      if (cart.length === 0) return null;

      const currentPricing = calculatePricing(cart, couponCode);
      const newOrder: Order = {
        id: generateOrderId(),
        placedAt: Date.now(),
        restaurantId: cart[0].restaurantId,
        restaurantSlug: cart[0].restaurantSlug,
        restaurantName: cart[0].restaurantName,
        items: cart.map((item) => ({ ...item })),
        customer: { ...customer },
        paymentMethod,
        paymentReference,
        cookingNote: cookingNote.trim(),
        pricing: {
          subtotal: currentPricing.subtotal,
          discount: currentPricing.discount,
          couponCode: currentPricing.couponCode,
          deliveryFee: currentPricing.deliveryFee,
          taxes: currentPricing.taxes,
          total: currentPricing.total,
        },
      };

      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      setCouponCode(null);
      setCookingNoteState('');
      showToast(`Order ${newOrder.id} placed`, 'success');
      return newOrder;
    },
    [cart, couponCode, cookingNote, showToast]
  );

  const cancelOrder = useCallback(
    (orderId: string, reason: string) => {
      setOrders((prev) =>
        prev.map((order) => {
          if (order.id !== orderId || order.cancelledAt) return order;
          return {
            ...order,
            cancelledAt: Date.now(),
            cancellationReason: reason.trim() || 'Cancelled by customer',
          };
        })
      );
      showToast('Order cancelled', 'default');
    },
    [showToast]
  );

  const reorder = useCallback(
    (order: Order): { ok: boolean; message: string } => {
      if (!order.items.length) {
        return { ok: false, message: 'No items found in this order.' };
      }
      setCart(order.items.map((item) => ({ ...item })));
      setCouponCode(null);
      setCookingNoteState(order.cookingNote || '');
      showToast(`Loaded ${order.items.length} item(s) from ${order.restaurantName}`, 'success');
      return { ok: true, message: 'Order items added to your cart.' };
    },
    [showToast]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      orders,
      couponCode,
      cookingNote,
      pricing,
      cartCount,
      cartRestaurantId,
      cartRestaurantName,
      toast,
      pendingSwitch,
      addToCart,
      confirmSwitchKitchen,
      cancelSwitchKitchen,
      updateQuantity,
      removeItem,
      clearCart,
      getItemQuantity,
      applyCoupon,
      removeCoupon,
      setCookingNote,
      placeOrder,
      cancelOrder,
      reorder,
      showToast,
      dismissToast,
    }),
    [
      cart,
      orders,
      couponCode,
      cookingNote,
      pricing,
      cartCount,
      cartRestaurantId,
      cartRestaurantName,
      toast,
      pendingSwitch,
      addToCart,
      confirmSwitchKitchen,
      cancelSwitchKitchen,
      updateQuantity,
      removeItem,
      clearCart,
      getItemQuantity,
      applyCoupon,
      removeCoupon,
      setCookingNote,
      placeOrder,
      cancelOrder,
      reorder,
      showToast,
      dismissToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside a StoreProvider');
  }
  return ctx;
}
