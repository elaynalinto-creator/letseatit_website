export type CuisineCategory =
  | 'All'
  | 'North Indian'
  | 'South Indian'
  | 'Japanese'
  | 'Italian'
  | 'Pan-Asian'
  | 'Mediterranean'
  | 'Bakery'
  | 'Healthy Bowls';

export type OrderStage =
  | 'Placed'
  | 'Accepted'
  | 'Preparing'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export type PaymentMethod = 'cod' | 'online_demo';

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number; // INR (₹)
  category: string;
  isVeg: boolean;
  isBestseller?: boolean;
  spiceLevel?: 'Mild' | 'Medium' | 'Hot';
  image?: string;
}

export type PosterMotif = 'wok' | 'bakery' | 'bowl';

export interface Restaurant {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  cuisine: Exclude<CuisineCategory, 'All'>;
  tags: string[];
  rating: number;
  reviewCount: number;
  deliveryTimeMin: number;
  deliveryTimeMax: number;
  costForTwo: number;
  distanceKm: number;
  isPureVeg: boolean;
  isFeatured?: boolean;
  neighborhood: string;
  hours: string;
  image?: string;
  posterMotif?: PosterMotif;
  dishes: Dish[];
}

export interface CartItem {
  dishId: string;
  restaurantId: string;
  restaurantSlug: string;
  restaurantName: string;
  name: string;
  price: number;
  isVeg: boolean;
  category: string;
  quantity: number;
}

export interface Coupon {
  code: string;
  label: string;
  description: string;
  minSubtotal: number;
  type: 'percent' | 'flat' | 'free_delivery';
  value: number;
  maxDiscount?: number;
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  address: string;
  area: string;
  pincode: string;
  instructions: string;
}

export interface OrderPricing {
  subtotal: number;
  discount: number;
  couponCode: string | null;
  deliveryFee: number;
  taxes: number;
  total: number;
}

export interface Order {
  id: string;
  placedAt: number; // epoch ms
  restaurantId: string;
  restaurantSlug: string;
  restaurantName: string;
  items: CartItem[];
  customer: CustomerDetails;
  paymentMethod: PaymentMethod;
  paymentReference?: string;
  cookingNote: string;
  pricing: OrderPricing;
  cancelledAt?: number;
  cancellationReason?: string;
}

export interface PricingSummary extends OrderPricing {
  freeDeliveryRemaining: number;
}
