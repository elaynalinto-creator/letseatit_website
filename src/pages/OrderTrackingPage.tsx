import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  MapPin,
  RotateCcw,
  X,
  XCircle,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  CANCELLATION_REASONS,
  STAGE_TIMELINE,
  canCancelOrder,
  formatCountdown,
  formatDateTime,
  formatINR,
  getCancellationSecondsLeft,
  getOrderStage,
} from '../utils/orders';
import { DietaryMark } from '../components/DietaryMark';

export function OrderTrackingPage() {
  const { id } = useParams<{ id: string }>();
  const { orders, cancelOrder, reorder } = useStore();
  const navigate = useNavigate();

  const order = orders.find((o) => o.id === id);

  const [nowMs, setNowMs] = useState(() => Date.now());
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedReason, setSelectedReason] = useState(CANCELLATION_REASONS[0]);
  const [customReason, setCustomReason] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [modalError, setModalError] = useState('');

  useEffect(() => {
    if (!order || order.cancelledAt) return;
    const stage = getOrderStage(order, Date.now());
    if (stage === 'Delivered') return;

    const interval = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);

    return () => window.clearInterval(interval);
  }, [order]);

  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-3xl font-medium text-[#1F1D1B]">Order not found</h1>
        <p className="mt-3 text-sm text-[#5C5750]">
          We couldn’t find order <span className="font-semibold">{id}</span> in your browser history.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/orders"
            className="rounded-lg bg-[#C24E1E] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#A63F15]"
          >
            View My Orders
          </Link>
          <Link
            to="/restaurants"
            className="rounded-lg border border-[#D4CBBD] bg-white px-5 py-2.5 text-sm font-medium text-[#1F1D1B] hover:bg-[#F2EEE7]"
          >
            Browse Restaurants
          </Link>
        </div>
      </div>
    );
  }

  const stage = getOrderStage(order, nowMs);
  const isCancelled = stage === 'Cancelled';
  const cancellable = canCancelOrder(order, nowMs);
  const secondsLeft = getCancellationSecondsLeft(order, nowMs);
  const activeStepIndex = isCancelled
    ? -1
    : STAGE_TIMELINE.findIndex((step) => step.stage === stage);

  const handleOpenCancel = () => {
    setModalError('');
    setConfirmed(false);
    setModalOpen(true);
  };

  const handleConfirmCancel = () => {
    if (!canCancelOrder(order, Date.now())) {
      setModalError('The 60-second cancellation window has just closed.');
      return;
    }
    const finalReason = selectedReason === 'Other' ? customReason.trim() : selectedReason;
    if (!finalReason) {
      setModalError('Please enter a short reason for cancelling.');
      return;
    }
    if (!confirmed) {
      setModalError('Please confirm that you want to cancel this order.');
      return;
    }
    cancelOrder(order.id, finalReason);
    setModalOpen(false);
  };

  const handleReorder = () => {
    const res = reorder(order);
    if (res.ok) navigate('/cart');
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-14">
      <Link
        to="/orders"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5750] transition-colors hover:text-[#C24E1E]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to My Orders
      </Link>

      <div className="mt-4 flex flex-col gap-4 border-b border-[#E5DFD5] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs text-[#766F66] tabular-nums">
            Order {order.id} · Placed {formatDateTime(order.placedAt)}
          </p>
          <h1 className="mt-1 font-display text-3xl font-medium tracking-tight text-[#1F1D1B] sm:text-4xl">
            {isCancelled ? 'Order Cancelled' : stage === 'Delivered' ? 'Order Delivered' : 'Tracking Your Order'}
          </h1>
          <p className="mt-1 text-sm text-[#5C5750]">
            From{' '}
            <Link
              to={`/restaurants/${order.restaurantSlug}`}
              className="font-semibold text-[#1F1D1B] underline decoration-[#D4CBBD] underline-offset-4 hover:text-[#C24E1E]"
            >
              {order.restaurantName}
            </Link>
          </p>
        </div>

        <button
          type="button"
          onClick={handleReorder}
          className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-[#D4CBBD] bg-white px-4 py-2.5 text-sm font-medium text-[#1F1D1B] transition-colors hover:border-[#C24E1E] hover:text-[#C24E1E] sm:self-auto"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reorder items
        </button>
      </div>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
        {/* Left: Progress or Cancelled state + Cancellation Control */}
        <div className="space-y-6 lg:col-span-7">
          {isCancelled ? (
            <section className="rounded-2xl border border-[#E5C9C5] bg-[#FDF5F4] p-6">
              <div className="flex items-start gap-3">
                <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-[#9F3327]" aria-hidden="true" />
                <div>
                  <h2 className="font-display text-2xl font-medium text-[#1F1D1B]">
                    Cancelled — tracking stopped
                  </h2>
                  <p className="mt-1.5 text-sm text-[#5C5750]">
                    This order was cancelled and will not be prepared or delivered.
                  </p>

                  <dl className="mt-5 space-y-2.5 border-t border-[#EED9D6] pt-4 text-sm">
                    <div className="flex flex-col sm:flex-row sm:justify-between">
                      <dt className="text-[#766F66]">Reason</dt>
                      <dd className="font-medium text-[#1F1D1B]">{order.cancellationReason}</dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between">
                      <dt className="text-[#766F66]">Cancelled at</dt>
                      <dd className="font-medium text-[#1F1D1B] tabular-nums">
                        {order.cancelledAt ? formatDateTime(order.cancelledAt) : '—'}
                      </dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between">
                      <dt className="text-[#766F66]">Payment status</dt>
                      <dd className="font-semibold text-[#1F1D1B]">
                        {order.paymentMethod === 'online_demo'
                          ? 'Refund initiated (demo)'
                          : 'No payment was taken'}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </section>
          ) : (
            <section className="rounded-2xl border border-[#E5DFD5] bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#C24E1E]">Current stage</p>
                  <h2 className="mt-0.5 font-display text-2xl font-medium text-[#1F1D1B]">
                    {stage}
                  </h2>
                </div>
                {stage !== 'Delivered' && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#5C5750]">
                    <Clock className="h-3.5 w-3.5 text-[#C24E1E]" aria-hidden="true" />
                    Live demo progression
                  </span>
                )}
              </div>

              <ol className="mt-6 space-y-5" aria-label="Order progress">
                {STAGE_TIMELINE.map((step, index) => {
                  const completed = index < activeStepIndex || stage === 'Delivered';
                  const current = index === activeStepIndex && stage !== 'Delivered';
                  return (
                    <li key={step.stage} className="relative flex gap-4">
                      {index < STAGE_TIMELINE.length - 1 && (
                        <span
                          aria-hidden="true"
                          className={`absolute top-7 left-[11px] h-[calc(100%-6px)] w-[2px] ${
                            completed ? 'bg-[#C24E1E]' : 'bg-[#EAE3D8]'
                          }`}
                        />
                      )}
                      <div className="relative mt-0.5 shrink-0">
                        {completed ? (
                          <CheckCircle2 className="h-6 w-6 text-[#C24E1E]" aria-hidden="true" />
                        ) : current ? (
                          <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#C24E1E] bg-[#FDF1EC]">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#C24E1E]" />
                          </span>
                        ) : (
                          <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#D4CBBD] bg-white" />
                        )}
                      </div>
                      <div className="pb-1">
                        <p
                          className={`text-sm font-semibold ${
                            completed || current ? 'text-[#1F1D1B]' : 'text-[#8E867B]'
                          }`}
                        >
                          {step.stage}
                          {current && (
                            <span className="ml-2 text-xs font-medium text-[#C24E1E]">In progress</span>
                          )}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#5C5750]">
                          {step.summary}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>

              {/* Cancellation Section */}
              <div className="mt-8 border-t border-[#ECE6DC] pt-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-[#1F1D1B]">Need to cancel?</h3>
                    {cancellable ? (
                      <p className="mt-0.5 text-xs text-[#5C5750] tabular-nums">
                        Available during Placed and Accepted stages ·{' '}
                        <span className="font-semibold text-[#C24E1E]">
                          {formatCountdown(secondsLeft)} left
                        </span>
                      </p>
                    ) : (
                      <p className="mt-0.5 flex items-start gap-1.5 text-xs text-[#766F66]">
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          {stage === 'Delivered'
                            ? 'This order has already been delivered and cannot be cancelled.'
                            : `Orders cannot be cancelled once they reach ${stage} (after the 60-second window).`}
                        </span>
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={!cancellable}
                    onClick={handleOpenCancel}
                    className={`rounded-lg px-4 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                      cancellable
                        ? 'border border-[#9F3327] bg-white text-[#9F3327] hover:bg-[#9F3327] hover:text-white'
                        : 'cursor-not-allowed border border-[#E5DFD5] bg-[#F2EEE7] text-[#9A9288]'
                    }`}
                  >
                    Cancel Order
                  </button>
                </div>
                <p className="mt-2 text-[11px] text-[#766F66]">
                  View full terms in our{' '}
                  <Link to="/policy" className="underline hover:text-[#C24E1E]">
                    Cancellation and Refund Policy
                  </Link>
                  .
                </p>
              </div>
            </section>
          )}
        </div>

        {/* Right: Receipt & Delivery Info */}
        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#E5DFD5] bg-white p-6">
            <h2 className="font-display text-xl font-medium text-[#1F1D1B]">Order Receipt</h2>

            <ul className="mt-4 divide-y divide-[#F0EAE1] border-t border-b border-[#F0EAE1]">
              {order.items.map((item) => (
                <li
                  key={item.dishId}
                  className="flex items-center justify-between gap-3 py-3 text-sm"
                >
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

            <dl className="mt-4 space-y-2 text-sm text-[#5C5750] tabular-nums">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="text-[#1F1D1B]">{formatINR(order.pricing.subtotal)}</dd>
              </div>
              {order.pricing.discount > 0 && (
                <div className="flex justify-between text-[#2C6B45]">
                  <dt>Discount ({order.pricing.couponCode})</dt>
                  <dd>−{formatINR(order.pricing.discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt>Delivery fee</dt>
                <dd className="text-[#1F1D1B]">
                  {order.pricing.deliveryFee === 0 ? 'Free' : formatINR(order.pricing.deliveryFee)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt>Taxes (5% GST)</dt>
                <dd className="text-[#1F1D1B]">{formatINR(order.pricing.taxes)}</dd>
              </div>
              <div className="flex justify-between border-t border-[#E5DFD5] pt-3 text-base font-semibold text-[#1F1D1B]">
                <dt>Total</dt>
                <dd>{formatINR(order.pricing.total)}</dd>
              </div>
            </dl>

            <div className="mt-5 border-t border-[#F0EAE1] pt-4 text-xs text-[#5C5750]">
              <p>
                <span className="font-semibold text-[#1F1D1B]">Payment:</span>{' '}
                {order.paymentMethod === 'online_demo'
                  ? 'Online Payment (Demo)'
                  : 'Cash on Delivery'}
              </p>
              {order.paymentReference && (
                <p className="mt-1 tabular-nums">
                  <span className="font-semibold text-[#1F1D1B]">Reference:</span>{' '}
                  {order.paymentReference}
                </p>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5DFD5] bg-white p-6">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-[#1F1D1B]">
              <MapPin className="h-4 w-4 text-[#C24E1E]" aria-hidden="true" />
              Delivery Address
            </h2>
            <p className="mt-2.5 text-sm font-medium text-[#1F1D1B]">{order.customer.fullName}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-[#5C5750]">
              {order.customer.address}, {order.customer.area} – {order.customer.pincode}
            </p>
            <p className="mt-1 text-sm text-[#5C5750] tabular-nums">
              Phone: +91 {order.customer.phone}
            </p>
            {order.customer.instructions && (
              <p className="mt-2 text-xs text-[#766F66]">
                Instructions: {order.customer.instructions}
              </p>
            )}
            {order.cookingNote && (
              <p className="mt-1 text-xs text-[#766F66]">Kitchen note: {order.cookingNote}</p>
            )}
          </div>
        </aside>
      </div>

      {/* Cancel Order Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1D1B]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cancel-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E5DFD5] bg-white p-6 shadow-lift animate-fade-up">
            <div className="flex items-start justify-between gap-4">
              <h2
                id="cancel-modal-title"
                className="font-display text-2xl font-medium text-[#1F1D1B]"
              >
                Cancel this order?
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close cancellation dialog"
                className="text-[#766F66] hover:text-[#1F1D1B]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-2 text-sm text-[#5C5750]">
              Order <span className="font-semibold text-[#1F1D1B]">{order.id}</span> from{' '}
              {order.restaurantName}. Please select a reason to proceed.
            </p>

            <fieldset className="mt-4 space-y-2">
              <legend className="text-xs font-semibold text-[#1F1D1B]">Reason for cancellation</legend>
              {CANCELLATION_REASONS.map((reason) => (
                <label
                  key={reason}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-[#ECE6DC] px-3 py-2 text-sm text-[#1F1D1B] transition-colors hover:bg-[#FAF8F4]"
                >
                  <input
                    type="radio"
                    name="cancelReason"
                    value={reason}
                    checked={selectedReason === reason}
                    onChange={() => {
                      setSelectedReason(reason);
                      setModalError('');
                    }}
                    className="accent-[#C24E1E]"
                  />
                  <span>{reason}</span>
                </label>
              ))}
            </fieldset>

            {selectedReason === 'Other' && (
              <div className="mt-3">
                <label htmlFor="custom-reason" className="sr-only">
                  Enter your cancellation reason
                </label>
                <input
                  id="custom-reason"
                  type="text"
                  value={customReason}
                  onChange={(e) => {
                    setCustomReason(e.target.value);
                    setModalError('');
                  }}
                  placeholder="Tell us why you’re cancelling..."
                  className="w-full rounded-lg border border-[#D4CBBD] bg-[#FAF8F4] px-3.5 py-2 text-sm text-[#1F1D1B] placeholder:text-[#8E867B] focus:border-[#C24E1E] focus:outline-none"
                />
              </div>
            )}

            <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-xs text-[#5C5750]">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => {
                  setConfirmed(e.target.checked);
                  setModalError('');
                }}
                className="mt-0.5 accent-[#C24E1E]"
              />
              <span>
                I understand this action stops order tracking immediately.{' '}
                {order.paymentMethod === 'online_demo'
                  ? 'A demo refund will be marked as initiated.'
                  : 'No payment was taken for this Cash on Delivery order.'}
              </span>
            </label>

            {modalError && <p className="mt-3 text-xs font-medium text-[#9F3327]">{modalError}</p>}

            <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-[#D4CBBD] bg-white px-4 py-2.5 text-sm font-medium text-[#1F1D1B] hover:bg-[#F2EEE7]"
              >
                Keep Order
              </button>
              <button
                type="button"
                onClick={handleConfirmCancel}
                className="rounded-lg bg-[#9F3327] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#82281E]"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
