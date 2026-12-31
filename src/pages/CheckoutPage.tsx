import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Banknote, CreditCard, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { CustomerDetails, PaymentMethod } from '../types';
import { formatINR } from '../utils/orders';
import { DietaryMark } from '../components/DietaryMark';

interface FormErrors {
  fullName?: string;
  phone?: string;
  address?: string;
  area?: string;
  pincode?: string;
  upiId?: string;
}

export function CheckoutPage() {
  const { cart, cartRestaurantName, pricing, cookingNote, placeOrder } = useStore();
  const navigate = useNavigate();

  const [form, setForm] = useState<CustomerDetails>({
    fullName: '',
    phone: '',
    address: '',
    area: '',
    pincode: '',
    instructions: '',
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [upiId, setUpiId] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-3xl font-medium text-[#1F1D1B]">Nothing to check out</h1>
        <p className="mt-3 text-sm text-[#5C5750]">
          Your cart is currently empty. Add dishes from a restaurant before checking out.
        </p>
        <Link
          to="/restaurants"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#C24E1E] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A63F15]"
        >
          Browse Restaurants
        </Link>
      </div>
    );
  }

  const updateField = <K extends keyof CustomerDetails>(key: K, value: CustomerDetails[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(digits)) {
      next.phone = 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
    }
    if (form.address.trim().length < 8) {
      next.address = 'Please enter your flat/house number and street address.';
    }
    if (form.area.trim().length < 2) {
      next.area = 'Please enter your neighbourhood or city.';
    }
    if (!/^\d{6}$/.test(form.pincode.trim())) {
      next.pincode = 'Enter a valid 6-digit pincode.';
    }
    if (paymentMethod === 'online_demo' && upiId.trim() && !/^[\w.-]+@[\w.-]+$/.test(upiId.trim())) {
      next.upiId = 'Enter a valid demo UPI handle (e.g. name@demo) or leave blank.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      const order = placeOrder({
        customer: {
          ...form,
          fullName: form.fullName.trim(),
          phone: form.phone.replace(/\D/g, ''),
          address: form.address.trim(),
          area: form.area.trim(),
          pincode: form.pincode.trim(),
          instructions: form.instructions.trim(),
        },
        paymentMethod,
        paymentReference:
          paymentMethod === 'online_demo'
            ? `DEMO-TXN-${Math.floor(10000000 + Math.random() * 89999999)}`
            : undefined,
      });
      setSubmitting(false);
      if (order) {
        navigate(`/orders/${order.id}`, { replace: true });
      }
    }, 450);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
      <Link
        to="/cart"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5750] transition-colors hover:text-[#C24E1E]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to cart
      </Link>

      <h1 className="mt-4 font-display text-3xl font-medium tracking-tight text-[#1F1D1B] sm:text-4xl">
        Checkout
      </h1>
      <p className="mt-1.5 text-sm text-[#5C5750]">
        Single-page demo checkout. No real payment is taken and no real order is placed.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 grid items-start gap-8 lg:grid-cols-12">
        {/* Left: Delivery Details & Payment */}
        <div className="space-y-6 lg:col-span-7">
          <section className="rounded-2xl border border-[#E5DFD5] bg-white p-6">
            <h2 className="font-display text-xl font-medium text-[#1F1D1B]">Delivery Details</h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="block text-xs font-semibold text-[#1F1D1B]">
                  Full name <span className="text-[#C24E1E]">*</span>
                </label>
                <input
                  id="fullName"
                  type="text"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                  placeholder="Aarav Nair"
                  className={`mt-1.5 w-full rounded-lg border bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1F1D1B] placeholder:text-[#8E867B] focus:outline-none ${
                    errors.fullName
                      ? 'border-[#9F3327]'
                      : 'border-[#D4CBBD] focus:border-[#C24E1E]'
                  }`}
                />
                {errors.fullName && (
                  <p id="err-fullName" className="mt-1 text-xs text-[#9F3327]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-semibold text-[#1F1D1B]">
                  Mobile number <span className="text-[#C24E1E]">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value.replace(/\D/g, ''))}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'err-phone' : undefined}
                  placeholder="9876543210"
                  className={`mt-1.5 w-full rounded-lg border bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1F1D1B] placeholder:text-[#8E867B] tabular-nums focus:outline-none ${
                    errors.phone ? 'border-[#9F3327]' : 'border-[#D4CBBD] focus:border-[#C24E1E]'
                  }`}
                />
                {errors.phone && (
                  <p id="err-phone" className="mt-1 text-xs text-[#9F3327]">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="address" className="block text-xs font-semibold text-[#1F1D1B]">
                  Delivery address <span className="text-[#C24E1E]">*</span>
                </label>
                <textarea
                  id="address"
                  rows={2}
                  autoComplete="street-address"
                  value={form.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? 'err-address' : undefined}
                  placeholder="Flat 4B, Banyan Court, 12th Main Road"
                  className={`mt-1.5 w-full rounded-lg border bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1F1D1B] placeholder:text-[#8E867B] focus:outline-none ${
                    errors.address ? 'border-[#9F3327]' : 'border-[#D4CBBD] focus:border-[#C24E1E]'
                  }`}
                />
                {errors.address && (
                  <p id="err-address" className="mt-1 text-xs text-[#9F3327]">
                    {errors.address}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="area" className="block text-xs font-semibold text-[#1F1D1B]">
                  Area / City <span className="text-[#C24E1E]">*</span>
                </label>
                <input
                  id="area"
                  type="text"
                  value={form.area}
                  onChange={(e) => updateField('area', e.target.value)}
                  aria-invalid={Boolean(errors.area)}
                  aria-describedby={errors.area ? 'err-area' : undefined}
                  placeholder="Indiranagar, Bengaluru"
                  className={`mt-1.5 w-full rounded-lg border bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1F1D1B] placeholder:text-[#8E867B] focus:outline-none ${
                    errors.area ? 'border-[#9F3327]' : 'border-[#D4CBBD] focus:border-[#C24E1E]'
                  }`}
                />
                {errors.area && (
                  <p id="err-area" className="mt-1 text-xs text-[#9F3327]">
                    {errors.area}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="pincode" className="block text-xs font-semibold text-[#1F1D1B]">
                  Pincode <span className="text-[#C24E1E]">*</span>
                </label>
                <input
                  id="pincode"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={form.pincode}
                  onChange={(e) => updateField('pincode', e.target.value.replace(/\D/g, ''))}
                  aria-invalid={Boolean(errors.pincode)}
                  aria-describedby={errors.pincode ? 'err-pincode' : undefined}
                  placeholder="560038"
                  className={`mt-1.5 w-full rounded-lg border bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1F1D1B] placeholder:text-[#8E867B] tabular-nums focus:outline-none ${
                    errors.pincode ? 'border-[#9F3327]' : 'border-[#D4CBBD] focus:border-[#C24E1E]'
                  }`}
                />
                {errors.pincode && (
                  <p id="err-pincode" className="mt-1 text-xs text-[#9F3327]">
                    {errors.pincode}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="instructions" className="block text-xs font-semibold text-[#1F1D1B]">
                  Delivery instructions (optional)
                </label>
                <input
                  id="instructions"
                  type="text"
                  value={form.instructions}
                  onChange={(e) => updateField('instructions', e.target.value)}
                  placeholder="Leave with security, call on arrival, avoid ringing bell..."
                  className="mt-1.5 w-full rounded-lg border border-[#D4CBBD] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1F1D1B] placeholder:text-[#8E867B] focus:border-[#C24E1E] focus:outline-none"
                />
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-[#E5DFD5] bg-white p-6">
            <h2 className="font-display text-xl font-medium text-[#1F1D1B]">Payment Method</h2>
            <p className="mt-1 text-xs text-[#766F66]">
              Simulated payment choice — affects how refunds display if you cancel within 60
              seconds.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                  paymentMethod === 'cod'
                    ? 'border-[#C24E1E] bg-[#FDF1EC]'
                    : 'border-[#E5DFD5] bg-[#FAF8F4] hover:border-[#D4CBBD]'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="mt-1 accent-[#C24E1E]"
                />
                <div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F1D1B]">
                    <Banknote className="h-4 w-4 text-[#C24E1E]" aria-hidden="true" />
                    Cash on Delivery
                  </span>
                  <p className="mt-1 text-xs text-[#5C5750]">
                    Pay at your doorstep. Cancelling shows “No payment was taken”.
                  </p>
                </div>
              </label>

              <label
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                  paymentMethod === 'online_demo'
                    ? 'border-[#C24E1E] bg-[#FDF1EC]'
                    : 'border-[#E5DFD5] bg-[#FAF8F4] hover:border-[#D4CBBD]'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="online_demo"
                  checked={paymentMethod === 'online_demo'}
                  onChange={() => setPaymentMethod('online_demo')}
                  className="mt-1 accent-[#C24E1E]"
                />
                <div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F1D1B]">
                    <CreditCard className="h-4 w-4 text-[#C24E1E]" aria-hidden="true" />
                    Online Payment (Demo)
                  </span>
                  <p className="mt-1 text-xs text-[#5C5750]">
                    Simulated instant pay. Cancelling shows “Refund initiated (demo)”.
                  </p>
                </div>
              </label>
            </div>

            {paymentMethod === 'online_demo' && (
              <div className="mt-4 rounded-xl border border-[#E5DFD5] bg-[#FAF8F4] p-4">
                <label htmlFor="upiId" className="block text-xs font-semibold text-[#1F1D1B]">
                  Demo UPI ID (optional)
                </label>
                <input
                  id="upiId"
                  type="text"
                  value={upiId}
                  onChange={(e) => {
                    setUpiId(e.target.value);
                    setErrors((prev) => ({ ...prev, upiId: undefined }));
                  }}
                  placeholder="guest@demo"
                  className="mt-1.5 w-full rounded-lg border border-[#D4CBBD] bg-white px-3.5 py-2 text-sm text-[#1F1D1B] placeholder:text-[#8E867B] focus:border-[#C24E1E] focus:outline-none"
                />
                {errors.upiId && <p className="mt-1 text-xs text-[#9F3327]">{errors.upiId}</p>}
                <p className="mt-2 text-[11px] text-[#766F66]">
                  Do not enter real card numbers or real banking credentials.
                </p>
              </div>
            )}
          </section>
        </div>

        {/* Right: Order Summary */}
        <aside className="rounded-2xl border border-[#E5DFD5] bg-white p-6 lg:sticky lg:top-24 lg:col-span-5">
          <h2 className="font-display text-xl font-medium text-[#1F1D1B]">Order Summary</h2>
          <p className="mt-0.5 text-xs text-[#766F66]">{cartRestaurantName}</p>

          <ul className="mt-4 divide-y divide-[#F0EAE1] border-t border-b border-[#F0EAE1]">
            {cart.map((item) => (
              <li key={item.dishId} className="flex items-center justify-between gap-3 py-3 text-sm">
                <div className="flex min-w-0 items-center gap-2">
                  <DietaryMark isVeg={item.isVeg} />
                  <span className="truncate text-[#1F1D1B]">
                    {item.name}{' '}
                    <span className="text-[#766F66] tabular-nums">× {item.quantity}</span>
                  </span>
                </div>
                <span className="shrink-0 font-medium text-[#1F1D1B] tabular-nums">
                  {formatINR(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          {cookingNote && (
            <p className="mt-3 text-xs text-[#5C5750]">
              <span className="font-semibold text-[#1F1D1B]">Note:</span> {cookingNote}
            </p>
          )}

          <dl className="mt-4 space-y-2 text-sm text-[#5C5750] tabular-nums">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd className="text-[#1F1D1B]">{formatINR(pricing.subtotal)}</dd>
            </div>
            {pricing.discount > 0 && (
              <div className="flex justify-between text-[#2C6B45]">
                <dt>Discount ({pricing.couponCode})</dt>
                <dd>−{formatINR(pricing.discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt>Delivery fee</dt>
              <dd className="text-[#1F1D1B]">
                {pricing.deliveryFee === 0 ? 'Free' : formatINR(pricing.deliveryFee)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt>Taxes (5% GST)</dt>
              <dd className="text-[#1F1D1B]">{formatINR(pricing.taxes)}</dd>
            </div>
            <div className="flex justify-between border-t border-[#E5DFD5] pt-3 text-base font-semibold text-[#1F1D1B]">
              <dt>Total</dt>
              <dd>{formatINR(pricing.total)}</dd>
            </div>
          </dl>

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 w-full rounded-xl bg-[#C24E1E] px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#A63F15] disabled:opacity-60"
          >
            {submitting
              ? 'Placing demo order...'
              : `Place Order · ${formatINR(pricing.total)}`}
          </button>

          <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#766F66]">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              Free cancellation for 60 seconds after placing.{' '}
              <Link to="/policy" className="underline hover:text-[#C24E1E]">
                Policy
              </Link>
            </span>
          </p>
        </aside>
      </form>
    </div>
  );
}
