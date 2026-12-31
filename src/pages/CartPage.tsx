import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from 'lucide-react';
import { COUPONS } from '../data/restaurants';
import { useStore } from '../context/StoreContext';
import { FREE_DELIVERY_THRESHOLD, formatINR } from '../utils/orders';
import { DietaryMark } from '../components/DietaryMark';

export function CartPage() {
  const {
    cart,
    cartRestaurantName,
    cartRestaurantId,
    pricing,
    couponCode,
    cookingNote,
    setCookingNote,
    updateQuantity,
    removeItem,
    clearCart,
    applyCoupon,
    removeCoupon,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const restaurantSlug = cart.length > 0 ? cart[0].restaurantSlug : null;

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
    if (res.ok) setCouponInput('');
  };

  const handleQuickApply = (code: string) => {
    const res = applyCoupon(code);
    setCouponFeedback(res);
  };

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F2EEE7] text-[#C24E1E]">
          <ShoppingBag className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="mt-5 font-display text-3xl font-medium text-[#1F1D1B]">
          Your cart is empty
        </h1>
        <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#5C5750]">
          Explore our eight partner kitchens and add dishes in one click to build your meal.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/restaurants"
            className="inline-flex items-center gap-2 rounded-lg bg-[#C24E1E] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#A63F15]"
          >
            Browse Restaurants
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/orders"
            className="inline-flex items-center gap-2 rounded-lg border border-[#D4CBBD] bg-white px-6 py-3 text-sm font-medium text-[#1F1D1B] transition-colors hover:bg-[#F2EEE7]"
          >
            Reorder from Past Orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-[#766F66]">Review your order</p>
          <h1 className="mt-1 font-display text-3xl font-medium tracking-tight text-[#1F1D1B] sm:text-4xl">
            Your Cart
          </h1>
          <p className="mt-1 text-sm text-[#5C5750]">
            Ordering from{' '}
            {restaurantSlug ? (
              <Link
                to={`/restaurants/${restaurantSlug}`}
                className="font-semibold text-[#1F1D1B] underline decoration-[#D4CBBD] underline-offset-4 hover:text-[#C24E1E]"
              >
                {cartRestaurantName}
              </Link>
            ) : (
              <span className="font-semibold text-[#1F1D1B]">{cartRestaurantName}</span>
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={clearCart}
          className="inline-flex items-center gap-1.5 self-start text-xs font-medium text-[#766F66] transition-colors hover:text-[#9F3327] sm:self-auto"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          Clear cart
        </button>
      </div>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
        {/* Left: Items & cooking note */}
        <div className="space-y-6 lg:col-span-7">
          {pricing.freeDeliveryRemaining > 0 ? (
            <div className="rounded-xl border border-[#E5DFD5] bg-[#FDF1EC] px-4 py-3 text-sm text-[#7A3516]">
              Add <span className="font-semibold tabular-nums">{formatINR(pricing.freeDeliveryRemaining)}</span>{' '}
              more to unlock free delivery (free above ₹{FREE_DELIVERY_THRESHOLD}), or apply coupon{' '}
              <span className="font-semibold">FREEDEL</span>.
            </div>
          ) : (
            <div className="rounded-xl border border-[#D4E2D8] bg-[#F1F6F2] px-4 py-3 text-sm text-[#2C6B45]">
              Free delivery unlocked on this order.
            </div>
          )}

          <div className="divide-y divide-[#ECE6DC] rounded-2xl border border-[#E5DFD5] bg-white">
            {cart.map((item) => (
              <div key={item.dishId} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs text-[#766F66]">
                    <DietaryMark isVeg={item.isVeg} />
                    <span>{item.category}</span>
                  </div>
                  <h2 className="mt-1 font-display text-lg font-medium text-[#1F1D1B]">
                    {item.name}
                  </h2>
                  <p className="mt-0.5 text-sm text-[#5C5750] tabular-nums">
                    {formatINR(item.price)} each
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="inline-flex items-center rounded-lg border border-[#D4CBBD] bg-[#FAF8F4]">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.dishId, -1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-l-lg text-[#1F1D1B] transition-colors hover:bg-[#EFEAE2]"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="min-w-[2rem] text-center text-sm font-semibold text-[#1F1D1B] tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.dishId, 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-r-lg text-[#1F1D1B] transition-colors hover:bg-[#EFEAE2]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <span className="w-20 text-right text-sm font-semibold text-[#1F1D1B] tabular-nums">
                    {formatINR(item.price * item.quantity)}
                  </span>

                  <button
                    type="button"
                    onClick={() => removeItem(item.dishId)}
                    aria-label={`Remove ${item.name}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#766F66] transition-colors hover:bg-[#FBEAE8] hover:text-[#9F3327]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#E5DFD5] bg-white p-5">
            <label htmlFor="cooking-note" className="block text-sm font-semibold text-[#1F1D1B]">
              Kitchen note (optional)
            </label>
            <textarea
              id="cooking-note"
              rows={2}
              value={cookingNote}
              onChange={(e) => setCookingNote(e.target.value)}
              placeholder="Less spicy, extra cutlery, or allergies..."
              maxLength={200}
              className="mt-2 w-full rounded-lg border border-[#D4CBBD] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1F1D1B] placeholder:text-[#8E867B] focus:border-[#C24E1E] focus:outline-none"
            />
            {restaurantSlug && cartRestaurantId && (
              <Link
                to={`/restaurants/${restaurantSlug}`}
                className="mt-3 inline-block text-xs font-medium text-[#C24E1E] hover:text-[#A63F15]"
              >
                + Add more dishes from {cartRestaurantName}
              </Link>
            )}
          </div>
        </div>

        {/* Right: Coupons & Bill Summary */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
          {/* Coupons */}
          <div className="rounded-2xl border border-[#E5DFD5] bg-white p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1F1D1B]">
              <Tag className="h-4 w-4 text-[#C24E1E]" aria-hidden="true" />
              <h2>Apply Coupon</h2>
            </div>

            {couponCode && pricing.couponCode ? (
              <div className="mt-3 flex items-center justify-between rounded-xl border border-[#D4E2D8] bg-[#F1F6F2] px-3.5 py-2.5 text-sm">
                <div>
                  <span className="font-semibold text-[#2C6B45]">{pricing.couponCode}</span>
                  <span className="ml-2 text-[#5C5750]">applied</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    removeCoupon();
                    setCouponFeedback(null);
                  }}
                  className="text-xs font-medium text-[#9F3327] hover:underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleCouponSubmit} className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="Enter code (e.g. WELCOME15)"
                  aria-label="Coupon code"
                  className="min-w-0 flex-1 rounded-lg border border-[#D4CBBD] bg-[#FAF8F4] px-3 py-2 text-sm text-[#1F1D1B] placeholder:text-[#8E867B] focus:border-[#C24E1E] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-[#1F1D1B] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#C24E1E]"
                >
                  Apply
                </button>
              </form>
            )}

            {couponFeedback && (
              <p
                role="status"
                className={`mt-2 text-xs ${
                  couponFeedback.ok ? 'text-[#2C6B45]' : 'text-[#9F3327]'
                }`}
              >
                {couponFeedback.message}
              </p>
            )}

            <div className="mt-4 space-y-2 border-t border-[#F0EAE1] pt-3">
              <p className="text-xs font-medium text-[#766F66]">Available offers</p>
              {COUPONS.map((coupon) => {
                const eligible = pricing.subtotal >= coupon.minSubtotal;
                const active = pricing.couponCode === coupon.code;
                return (
                  <div
                    key={coupon.code}
                    className="flex items-center justify-between gap-3 py-1 text-xs"
                  >
                    <div>
                      <span className="font-semibold text-[#1F1D1B]">{coupon.code}</span>
                      <span className="mx-1.5 text-[#C5BCB0]">·</span>
                      <span className="text-[#5C5750]">{coupon.label}</span>
                      <p className="text-[11px] text-[#766F66]">{coupon.description}</p>
                    </div>
                    <button
                      type="button"
                      disabled={!eligible || active}
                      onClick={() => handleQuickApply(coupon.code)}
                      className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#F1F6F2] text-[#2C6B45]'
                          : eligible
                          ? 'text-[#C24E1E] hover:bg-[#FDF1EC]'
                          : 'cursor-not-allowed text-[#A8A095]'
                      }`}
                    >
                      {active ? 'Applied' : 'Apply'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bill Details */}
          <div className="rounded-2xl border border-[#E5DFD5] bg-white p-5">
            <h2 className="text-sm font-semibold text-[#1F1D1B]">Bill Summary</h2>
            <dl className="mt-4 space-y-2.5 text-sm text-[#5C5750] tabular-nums">
              <div className="flex justify-between">
                <dt>Item subtotal</dt>
                <dd className="text-[#1F1D1B]">{formatINR(pricing.subtotal)}</dd>
              </div>
              {pricing.discount > 0 && (
                <div className="flex justify-between text-[#2C6B45]">
                  <dt>Coupon discount ({pricing.couponCode})</dt>
                  <dd>−{formatINR(pricing.discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt>Delivery fee</dt>
                <dd className="text-[#1F1D1B]">
                  {pricing.deliveryFee === 0 ? (
                    <span className="text-[#2C6B45]">Free</span>
                  ) : (
                    formatINR(pricing.deliveryFee)
                  )}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt>Taxes & GST (5%)</dt>
                <dd className="text-[#1F1D1B]">{formatINR(pricing.taxes)}</dd>
              </div>
              <div className="flex justify-between border-t border-[#E5DFD5] pt-3 text-base font-semibold text-[#1F1D1B]">
                <dt>Total payable</dt>
                <dd>{formatINR(pricing.total)}</dd>
              </div>
            </dl>

            <Link
              to="/checkout"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C24E1E] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#A63F15]"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <p className="mt-3 text-center text-[11px] text-[#766F66]">
              Demo checkout — no real payment is processed.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
