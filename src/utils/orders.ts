import { getCouponByCode } from '../data/restaurants';
import type { CartItem, Order, OrderStage, PricingSummary } from '../types';

export const DELIVERY_FEE_FLAT = 39;
export const FREE_DELIVERY_THRESHOLD = 399;
export const TAX_RATE = 0.05; // 5% GST

// Total order tracking timeline (in seconds)
// Cancellation is allowed ONLY during 'Placed' and 'Accepted' (first 60 seconds total)
export const STAGE_TIMELINE: Array<{
  stage: Exclude<OrderStage, 'Cancelled'>;
  startsAtSec: number;
  summary: string;
}> = [
  {
    stage: 'Placed',
    startsAtSec: 0,
    summary: 'Your order has been received and sent to the kitchen.',
  },
  {
    stage: 'Accepted',
    startsAtSec: 25,
    summary: 'The kitchen has confirmed your order and queued preparation.',
  },
  {
    stage: 'Preparing',
    startsAtSec: 60,
    summary: 'Chefs are freshly preparing and packing your dishes.',
  },
  {
    stage: 'Out for Delivery',
    startsAtSec: 110,
    summary: 'A delivery partner has picked up your order and is on the way.',
  },
  {
    stage: 'Delivered',
    startsAtSec: 165,
    summary: 'Delivered to your doorstep. Enjoy your meal.',
  },
];

export const CANCELLATION_WINDOW_SEC = 60;

export const CANCELLATION_REASONS = [
  'Changed my mind',
  'Ordered by mistake',
  'Entered the wrong delivery address',
  'Forgot to add an item or coupon',
  'Estimated delivery time is too long',
  'Other',
];

export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return `₹${Math.round(safe).toLocaleString('en-IN')}`;
}

export function calculatePricing(
  items: CartItem[],
  couponCode: string | null
): PricingSummary {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (subtotal === 0) {
    return {
      subtotal: 0,
      discount: 0,
      couponCode: null,
      deliveryFee: 0,
      taxes: 0,
      total: 0,
      freeDeliveryRemaining: FREE_DELIVERY_THRESHOLD,
    };
  }

  let discount = 0;
  let validCoupon: string | null = null;
  let freeDeliveryFromCoupon = false;

  if (couponCode) {
    const coupon = getCouponByCode(couponCode);
    if (coupon && subtotal >= coupon.minSubtotal) {
      validCoupon = coupon.code;
      if (coupon.type === 'percent') {
        const raw = Math.round((subtotal * coupon.value) / 100);
        discount = coupon.maxDiscount ? Math.min(raw, coupon.maxDiscount) : raw;
      } else if (coupon.type === 'flat') {
        discount = coupon.value;
      } else if (coupon.type === 'free_delivery') {
        freeDeliveryFromCoupon = true;
      }
    }
  }

  const baseDeliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE_FLAT;
  const deliveryFee = freeDeliveryFromCoupon ? 0 : baseDeliveryFee;
  const taxableAmount = Math.max(0, subtotal - discount);
  const taxes = Math.round(taxableAmount * TAX_RATE);
  const total = taxableAmount + deliveryFee + taxes;
  const freeDeliveryRemaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  return {
    subtotal,
    discount,
    couponCode: validCoupon,
    deliveryFee,
    taxes,
    total,
    freeDeliveryRemaining,
  };
}

export function getOrderElapsedSeconds(order: Order, nowMs: number = Date.now()): number {
  return Math.max(0, Math.floor((nowMs - order.placedAt) / 1000));
}

export function getOrderStage(order: Order, nowMs: number = Date.now()): OrderStage {
  if (order.cancelledAt) {
    return 'Cancelled';
  }
  const elapsed = getOrderElapsedSeconds(order, nowMs);
  let current: Exclude<OrderStage, 'Cancelled'> = 'Placed';
  for (const step of STAGE_TIMELINE) {
    if (elapsed >= step.startsAtSec) {
      current = step.stage;
    }
  }
  return current;
}

export function canCancelOrder(order: Order, nowMs: number = Date.now()): boolean {
  if (order.cancelledAt) return false;
  const stage = getOrderStage(order, nowMs);
  return stage === 'Placed' || stage === 'Accepted';
}

export function getCancellationSecondsLeft(order: Order, nowMs: number = Date.now()): number {
  if (order.cancelledAt) return 0;
  const elapsed = getOrderElapsedSeconds(order, nowMs);
  return Math.max(0, CANCELLATION_WINDOW_SEC - elapsed);
}

export function generateOrderId(): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `LEI-${num}`;
}

export function formatDateTime(timestamp: number): string {
  const date = new Date(timestamp);
  if (!Number.isFinite(date.getTime())) {
    return 'Date unavailable';
  }
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

export function formatCountdown(seconds: number): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins > 0) {
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
  return `${secs}s`;
}
