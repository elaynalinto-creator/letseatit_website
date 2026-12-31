import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, RESTAURANTS } from '../data/restaurants';
import { RestaurantMedia } from '../components/RestaurantMedia';

export function AboutPage() {
  const totalDishes = RESTAURANTS.reduce((sum, r) => sum + r.dishes.length, 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-medium tracking-wide text-[#C24E1E]">About Lets Eat It</p>
        <h1 className="mt-2 font-display text-4xl font-medium tracking-tight text-[#1F1D1B] sm:text-5xl [text-wrap:balance]">
          Designed to make ordering dinner feel calm and effortless.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[#5C5750]">
          Lets Eat It is a curated food delivery showcase created around a simple belief: good food
          deserves clear menus, honest pricing, and zero clutter. Instead of overwhelming you with
          hundreds of banners and flashing countdowns, we highlight eight thoughtful fictional
          kitchens and let the dishes speak for themselves.
        </p>
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border border-[#E5DFD5] aspect-[16/8]">
        <RestaurantMedia
          src={HERO_IMAGE}
          alt="Curated spread of dishes from Lets Eat It partner kitchens"
          title="Lets Eat It"
          cuisine="Editorial culinary spread"
          className="h-full w-full"
        />
      </div>

      <div className="mt-12 grid gap-8 border-t border-b border-[#E5DFD5] py-10 sm:grid-cols-3 tabular-nums">
        <div>
          <p className="font-display text-4xl font-medium text-[#1F1D1B]">{RESTAURANTS.length}</p>
          <p className="mt-1 text-sm text-[#5C5750]">Fictional partner kitchens</p>
        </div>
        <div>
          <p className="font-display text-4xl font-medium text-[#1F1D1B]">{totalDishes}</p>
          <p className="mt-1 text-sm text-[#5C5750]">Crafted dishes priced in ₹</p>
        </div>
        <div>
          <p className="font-display text-4xl font-medium text-[#1F1D1B]">60s</p>
          <p className="mt-1 text-sm text-[#5C5750]">Transparent cancellation window</p>
        </div>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-medium text-[#1F1D1B]">What we prioritise</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C5750]">
            Every screen is structured to reduce clicks: jump straight into categories from the
            header or home page, add items without modal detours, apply coupons cleanly, and finish
            checkout on a single validated page. Your cart and order history persist locally in
            your browser via <code className="rounded bg-[#F2EEE7] px-1 py-0.5 text-xs">localStorage</code>.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-medium text-[#1F1D1B]">Demo storefront note</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C5750]">
            Lets Eat It is a static front-end demonstration application. There is no live backend,
            real payment gateway, or courier network behind this site. Orders placed here are
            simulated solely to demonstrate menu browsing, checkout validation, stage tracking, and
            cancellation rules.
          </p>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link
          to="/restaurants"
          className="inline-flex items-center gap-2 rounded-lg bg-[#C24E1E] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#A63F15]"
        >
          <span>Explore Restaurants</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          to="/policy"
          className="inline-flex items-center gap-2 rounded-lg border border-[#D4CBBD] bg-white px-5 py-3 text-sm font-medium text-[#1F1D1B] transition-colors hover:bg-[#F2EEE7]"
        >
          Cancellation & Refund Policy
        </Link>
      </div>
    </div>
  );
}
