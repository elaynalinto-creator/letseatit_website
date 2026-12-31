import { Link } from 'react-router-dom';
import { CANCELLATION_WINDOW_SEC, STAGE_TIMELINE } from '../utils/orders';

export function PolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 md:py-16">
      <p className="text-xs font-medium tracking-wide text-[#C24E1E]">Policies</p>
      <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-[#1F1D1B]">
        Cancellation and Refund Policy
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#5C5750] sm:text-base">
        Because every kitchen begins preparing dishes fresh after confirming an order, we keep our
        cancellation window clear, fair, and visible on your tracking screen.
      </p>

      <div className="mt-10 space-y-10">
        <section>
          <h2 className="font-display text-2xl font-medium text-[#1F1D1B]">
            1. When you can cancel
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5C5750]">
            You may cancel an order during the <strong className="text-[#1F1D1B]">Placed</strong>{' '}
            and <strong className="text-[#1F1D1B]">Accepted</strong> stages — a total window of{' '}
            <strong className="text-[#1F1D1B]">{CANCELLATION_WINDOW_SEC} seconds</strong> from the
            moment your order is submitted. A live countdown is shown directly on the Order Tracking
            page and inside My Orders.
          </p>

          <div className="mt-5 overflow-x-auto rounded-xl border border-[#E5DFD5] bg-white">
            <table className="w-full min-w-[460px] text-left text-sm">
              <thead className="border-b border-[#E5DFD5] bg-[#F2EEE7] text-xs font-semibold text-[#1F1D1B]">
                <tr>
                  <th className="px-4 py-3">Order stage</th>
                  <th className="px-4 py-3">Demo timing</th>
                  <th className="px-4 py-3">Can cancel?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EAE1] text-[#5C5750] tabular-nums">
                {STAGE_TIMELINE.map((step, i) => {
                  const next = STAGE_TIMELINE[i + 1];
                  const eligible = step.stage === 'Placed' || step.stage === 'Accepted';
                  return (
                    <tr key={step.stage}>
                      <td className="px-4 py-3 font-medium text-[#1F1D1B]">{step.stage}</td>
                      <td className="px-4 py-3">
                        {next ? `${step.startsAtSec}s – ${next.startsAtSec}s` : `${step.startsAtSec}s+`}
                      </td>
                      <td
                        className={`px-4 py-3 font-medium ${
                          eligible ? 'text-[#2C6B45]' : 'text-[#9F3327]'
                        }`}
                      >
                        {eligible ? 'Yes' : 'No — locked'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl font-medium text-[#1F1D1B]">
            2. Why cancellation locks after Accepted
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5C5750]">
            Once an order moves into <strong className="text-[#1F1D1B]">Preparing</strong>,{' '}
            <strong className="text-[#1F1D1B]">Out for Delivery</strong>, or{' '}
            <strong className="text-[#1F1D1B]">Delivered</strong>, ingredients have already been
            cooked or handed to a courier. The Cancel Order button is disabled and explains why so
            there are no surprises.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-medium text-[#1F1D1B]">
            3. Reason, confirmation, and tracking
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5C5750]">
            Before cancelling within the eligible window, you will be asked to choose a reason and
            confirm your decision. Upon confirmation, the order is marked{' '}
            <strong className="text-[#1F1D1B]">Cancelled</strong>, live stage progression stops
            immediately, and the exact reason and timestamp are saved to your order receipt.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-medium text-[#1F1D1B]">
            4. Refund handling (demo simulation)
          </h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E5DFD5] bg-white p-5">
              <h3 className="text-sm font-semibold text-[#1F1D1B]">Online Payment (Demo)</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5C5750]">
                Cancelled eligible orders display{' '}
                <strong className="text-[#1F1D1B]">“Refund initiated (demo)”</strong>. Because no
                real card or UPI charge occurs, no real bank transfer is needed.
              </p>
            </div>
            <div className="rounded-xl border border-[#E5DFD5] bg-white p-5">
              <h3 className="text-sm font-semibold text-[#1F1D1B]">Cash on Delivery</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5C5750]">
                Cancelled eligible orders display{' '}
                <strong className="text-[#1F1D1B]">“No payment was taken”</strong>.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-[#E5DFD5] bg-[#F2EEE7] p-5 text-sm text-[#5C5750]">
          <strong className="text-[#1F1D1B]">Demo Site Notice:</strong> Lets Eat It is a
          demonstration web application with no real orders, real payments, or physical deliveries.
          Need to test the flow?{' '}
          <Link to="/restaurants" className="font-medium text-[#C24E1E] underline hover:text-[#A63F15]">
            Place a demo order
          </Link>{' '}
          and visit{' '}
          <Link to="/orders" className="font-medium text-[#C24E1E] underline hover:text-[#A63F15]">
            My Orders
          </Link>
          .
        </section>
      </div>
    </div>
  );
}
