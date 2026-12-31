import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Clock, Package, RotateCcw } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  formatCountdown,
  formatDateTime,
  formatINR,
  getCancellationSecondsLeft,
  getOrderStage,
} from '../utils/orders';

type OrderFilter = 'All' | 'Active' | 'Delivered' | 'Cancelled';

export function OrdersPage() {
  const { orders, reorder } = useStore();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<OrderFilter>('All');
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const hasActive = orders.some((o) => {
      const stage = getOrderStage(o, Date.now());
      return stage !== 'Delivered' && stage !== 'Cancelled';
    });
    if (!hasActive) return;

    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [orders]);

  const filteredOrders = orders.filter((order) => {
    const stage = getOrderStage(order, nowMs);
    if (filter === 'All') return true;
    if (filter === 'Active') return stage !== 'Delivered' && stage !== 'Cancelled';
    if (filter === 'Delivered') return stage === 'Delivered';
    return stage === 'Cancelled';
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-14">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium tracking-wide text-[#766F66]">Saved in your browser</p>
        <h1 className="font-display text-3xl font-medium tracking-tight text-[#1F1D1B] sm:text-4xl">
          My Orders
        </h1>
        <p className="max-w-2xl text-sm text-[#5C5750]">
          Track live demo orders, review past receipts, or reorder your favourites in one click.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#E5DFD5] bg-white px-6 py-16 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F2EEE7] text-[#C24E1E]">
            <Package className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-medium text-[#1F1D1B]">No orders yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#5C5750]">
            Once you place a demo order, it will appear here with live tracking and one-click
            reorder.
          </p>
          <Link
            to="/restaurants"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#C24E1E] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A63F15]"
          >
            Explore Restaurants
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <>
          <div
            className="mt-8 flex items-center gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Filter orders by status"
          >
            {(['All', 'Active', 'Delivered', 'Cancelled'] as OrderFilter[]).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={filter === tab}
                onClick={() => setFilter(tab)}
                className={`rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  filter === tab
                    ? 'bg-[#1F1D1B] text-white'
                    : 'bg-[#F2EEE7] text-[#5C5750] hover:bg-[#E7E0D5] hover:text-[#1F1D1B]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {filteredOrders.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-[#E5DFD5] bg-white p-12 text-center text-sm text-[#5C5750]">
              No {filter.toLowerCase()} orders found.
            </div>
          ) : (
            <div className="mt-6 space-y-5">
              {filteredOrders.map((order) => {
                const stage = getOrderStage(order, nowMs);
                const isActive = stage !== 'Delivered' && stage !== 'Cancelled';
                const cancelSecs = getCancellationSecondsLeft(order, nowMs);

                return (
                  <article
                    key={order.id}
                    className="rounded-2xl border border-[#E5DFD5] bg-white p-6 transition-shadow hover:shadow-soft"
                  >
                    <div className="flex flex-col gap-3 border-b border-[#F0EAE1] pb-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#766F66] tabular-nums">
                          <span className="font-semibold text-[#1F1D1B]">{order.id}</span>
                          <span aria-hidden="true">·</span>
                          <span>{formatDateTime(order.placedAt)}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`font-semibold ${
                              stage === 'Cancelled'
                                ? 'text-[#9F3327]'
                                : stage === 'Delivered'
                                ? 'text-[#2C6B45]'
                                : 'text-[#C24E1E]'
                            }`}
                          >
                            {stage}
                          </span>
                        </div>
                        <h2 className="mt-1.5 font-display text-2xl font-medium text-[#1F1D1B]">
                          {order.restaurantName}
                        </h2>
                        <p className="mt-1 text-sm text-[#5C5750]">
                          {order.items
                            .map((item) => `${item.name} × ${item.quantity}`)
                            .join(', ')}
                        </p>
                      </div>

                      <div className="text-left sm:text-right">
                        <p className="text-lg font-semibold text-[#1F1D1B] tabular-nums">
                          {formatINR(order.pricing.total)}
                        </p>
                        <p className="text-xs text-[#766F66]">
                          {order.paymentMethod === 'online_demo'
                            ? 'Online Payment (Demo)'
                            : 'Cash on Delivery'}
                        </p>
                      </div>
                    </div>

                    {stage === 'Cancelled' && (
                      <p className="mt-3 text-xs text-[#9F3327]">
                        Cancelled: {order.cancellationReason} ·{' '}
                        <span className="font-medium">
                          {order.paymentMethod === 'online_demo'
                            ? 'Refund initiated (demo)'
                            : 'No payment was taken'}
                        </span>
                      </p>
                    )}

                    {isActive && cancelSecs > 0 && (
                      <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#C24E1E] tabular-nums">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        Cancellation window open for {formatCountdown(cancelSecs)}
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <Link
                        to={`/orders/${order.id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#1F1D1B] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#C24E1E]"
                      >
                        <span>{isActive ? 'Track Order' : 'View Details'}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          const res = reorder(order);
                          if (res.ok) navigate('/cart');
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4CBBD] bg-white px-4 py-2 text-xs font-medium text-[#1F1D1B] transition-colors hover:border-[#C24E1E] hover:text-[#C24E1E]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Reorder
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
