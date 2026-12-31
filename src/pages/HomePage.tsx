import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Clock, Search, ShieldCheck, Utensils } from 'lucide-react';
import { CUISINE_CATEGORIES, HERO_IMAGE, RESTAURANTS } from '../data/restaurants';
import { RestaurantCard } from '../components/RestaurantCard';
import { RestaurantMedia } from '../components/RestaurantMedia';

export function HomePage() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const featuredRestaurants = RESTAURANTS.filter((r) => r.isFeatured).slice(0, 6);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/restaurants?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/restaurants');
    }
  };

  return (
    <div>
      {/* Hero section */}
      <section className="border-b border-[#E5DFD5] bg-[#FAF8F4]">
        <div className="mx-auto grid max-w-6xl items-stretch gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-[#C24E1E]">
              Eight independent kitchens · Delivered fresh in ₹
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.4rem,4.4vw,3.85rem)] font-medium leading-[1.08] tracking-tight text-[#1F1D1B] [text-wrap:balance]">
              Good food, ordered without the noise.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C5750] sm:text-lg">
              Browse thoughtfully curated local kitchens, add dishes in a single click, and track
              every meal cleanly from hearth to doorstep.
            </p>

            <form
              onSubmit={handleHeroSearch}
              role="search"
              className="mt-8 flex max-w-lg flex-col gap-2.5 sm:flex-row"
            >
              <div className="flex flex-1 items-center rounded-xl border border-[#D4CBBD] bg-white px-4 py-3 shadow-soft transition-colors focus-within:border-[#C24E1E]">
                <Search className="h-4 w-4 shrink-0 text-[#766F66]" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Try butter chicken, sushi, or pizza..."
                  aria-label="Search restaurants or dishes"
                  className="w-full bg-transparent pl-2.5 text-sm text-[#1F1D1B] placeholder:text-[#8E867B] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C24E1E] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#A63F15]"
              >
                <span>Explore Menus</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            {/* Quick category filters */}
            <div className="mt-6 flex flex-wrap gap-2" aria-label="Quick cuisine filters">
              {CUISINE_CATEGORIES.filter((c) => c !== 'All').map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => navigate(`/restaurants?cuisine=${encodeURIComponent(category)}`)}
                  className="rounded-lg border border-[#E5DFD5] bg-white px-3 py-1.5 text-xs font-medium text-[#5C5750] whitespace-nowrap transition-colors hover:border-[#C24E1E] hover:text-[#C24E1E]"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E5DFD5] shadow-lift lg:aspect-auto lg:h-full lg:min-h-[420px]">
              <RestaurantMedia
                src={HERO_IMAGE}
                alt="Editorial table spread featuring wood-fired pizza, saffron curry with garlic naan, sushi platter, and roasted grain salad"
                title="Lets Eat It"
                cuisine="Curated local kitchens"
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Kitchens */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#766F66]">Curated selection</p>
            <h2 className="mt-1.5 font-display text-3xl font-medium tracking-tight text-[#1F1D1B] sm:text-4xl">
              Featured Kitchens
            </h2>
          </div>
          <Link
            to="/restaurants"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C24E1E] transition-colors hover:text-[#A63F15] whitespace-nowrap shrink-0"
          >
            <span>View all {RESTAURANTS.length} restaurants</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      </section>

      {/* Quiet Editorial Promise Band */}
      <section className="border-t border-[#E5DFD5] bg-[#F2EEE7]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <Utensils className="h-5 w-5 text-[#C24E1E]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-medium text-[#1F1D1B]">
                Eight kitchens, 64 dishes
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5750]">
                Every menu is concise, fairly priced in ₹, and marked clearly for vegetarian and
                non-vegetarian diners so you decide faster.
              </p>
            </div>

            <div>
              <Clock className="h-5 w-5 text-[#C24E1E]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-medium text-[#1F1D1B]">
                Fast single-page checkout
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5750]">
                One-click add, clear coupons (try <span className="font-semibold text-[#1F1D1B]">WELCOME15</span>),
                live GST and delivery fee breakdown, and instant reorder from past meals.
              </p>
            </div>

            <div>
              <ShieldCheck className="h-5 w-5 text-[#C24E1E]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-medium text-[#1F1D1B]">
                Honest 60-second cancellation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5750]">
                Cancel freely during Placed or Accepted stages with a reason and confirmation.{' '}
                <Link
                  to="/policy"
                  className="font-medium text-[#C24E1E] underline underline-offset-2 hover:text-[#A63F15]"
                >
                  Read policy
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
