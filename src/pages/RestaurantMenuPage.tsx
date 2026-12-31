import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  MapPin,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { getRestaurantBySlug } from '../data/restaurants';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/orders';
import { DietaryMark } from '../components/DietaryMark';
import { RestaurantMedia } from '../components/RestaurantMedia';

export function RestaurantMenuPage() {
  const { slug } = useParams<{ slug: string }>();
  const restaurant = slug ? getRestaurantBySlug(slug) : undefined;
  const { addToCart, updateQuantity, getItemQuantity, cart, cartCount, pricing, cartRestaurantId } =
    useStore();

  const [menuQuery, setMenuQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [vegOnly, setVegOnly] = useState(false);

  const categories = useMemo(() => {
    if (!restaurant) return ['All'];
    const unique = Array.from(new Set(restaurant.dishes.map((d) => d.category)));
    return ['All', ...unique];
  }, [restaurant]);

  const filteredDishes = useMemo(() => {
    if (!restaurant) return [];
    const normalized = menuQuery.trim().toLowerCase();
    return restaurant.dishes.filter((dish) => {
      if (selectedCategory !== 'All' && dish.category !== selectedCategory) return false;
      if (vegOnly && !dish.isVeg) return false;
      if (!normalized) return true;
      return (
        dish.name.toLowerCase().includes(normalized) ||
        dish.description.toLowerCase().includes(normalized) ||
        dish.category.toLowerCase().includes(normalized)
      );
    });
  }, [restaurant, menuQuery, selectedCategory, vegOnly]);

  if (!restaurant) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-3xl font-medium text-[#1F1D1B]">Restaurant not found</h1>
        <p className="mt-3 text-sm text-[#5C5750]">
          We couldn’t find the kitchen you were looking for. It may have moved or the link may be
          incomplete.
        </p>
        <Link
          to="/restaurants"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#C24E1E] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A63F15]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Browse all restaurants
        </Link>
      </div>
    );
  }

  const showFloatingCart = cart.length > 0 && cartRestaurantId === restaurant.id;

  return (
    <div className="pb-24">
      <div className="border-b border-[#E5DFD5] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-10">
          <Link
            to="/restaurants"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5750] transition-colors hover:text-[#C24E1E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All restaurants
          </Link>

          <div className="mt-5 grid items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5750]">
                <span className="font-medium text-[#C24E1E]">{restaurant.cuisine}</span>
                {restaurant.isPureVeg && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#2C6B45]">Pure Vegetarian</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span>{restaurant.hours}</span>
              </div>

              <h1 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#1F1D1B] sm:text-5xl">
                {restaurant.name}
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5C5750] sm:text-base">
                {restaurant.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#F0EAE1] pt-4 text-sm text-[#1F1D1B] tabular-nums">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Star className="h-4 w-4 fill-[#C24E1E] text-[#C24E1E]" aria-hidden="true" />
                  {restaurant.rating.toFixed(1)}
                  <span className="font-normal text-[#766F66]">
                    ({restaurant.reviewCount} reviews)
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#5C5750]">
                  <Clock className="h-4 w-4 text-[#766F66]" aria-hidden="true" />
                  {restaurant.deliveryTimeMin}–{restaurant.deliveryTimeMax} min
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#5C5750]">
                  <MapPin className="h-4 w-4 text-[#766F66]" aria-hidden="true" />
                  {restaurant.neighborhood} · {restaurant.distanceKm.toFixed(1)} km
                </span>
                <span className="text-[#5C5750]">₹{restaurant.costForTwo} for two</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E5DFD5] lg:h-full lg:aspect-auto lg:min-h-[240px]">
                <RestaurantMedia
                  src={restaurant.image}
                  alt={restaurant.name}
                  title={restaurant.name}
                  cuisine={restaurant.cuisine}
                  posterMotif={restaurant.posterMotif}
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu filter controls */}
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 items-center rounded-xl border border-[#D4CBBD] bg-white px-3.5 py-2.5 focus-within:border-[#C24E1E] sm:max-w-sm">
            <Search className="h-4 w-4 shrink-0 text-[#766F66]" aria-hidden="true" />
            <input
              type="search"
              value={menuQuery}
              onChange={(e) => setMenuQuery(e.target.value)}
              placeholder={`Search in ${restaurant.name}...`}
              aria-label={`Search menu for ${restaurant.name}`}
              className="w-full bg-transparent pl-2 text-sm text-[#1F1D1B] placeholder:text-[#8E867B] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {!restaurant.isPureVeg && (
              <button
                type="button"
                onClick={() => setVegOnly((v) => !v)}
                aria-pressed={vegOnly}
                className={`rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  vegOnly
                    ? 'border-[#2C6B45] bg-[#2C6B45] text-white'
                    : 'border-[#D4CBBD] bg-white text-[#1F1D1B] hover:border-[#2C6B45]'
                }`}
              >
                Veg Only
              </button>
            )}
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  selectedCategory === category
                    ? 'bg-[#1F1D1B] text-white'
                    : 'bg-[#F2EEE7] text-[#5C5750] hover:bg-[#E7E0D5] hover:text-[#1F1D1B]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Dish list */}
        <div className="mt-8">
          <div className="flex items-baseline justify-between border-b border-[#E5DFD5] pb-3">
            <h2 className="font-display text-2xl font-medium text-[#1F1D1B]">
              {selectedCategory === 'All' ? 'Full Menu' : selectedCategory}
            </h2>
            <span className="text-xs text-[#766F66] tabular-nums">
              {filteredDishes.length} dish{filteredDishes.length === 1 ? '' : 'es'}
            </span>
          </div>

          {filteredDishes.length === 0 ? (
            <div className="mt-6 rounded-xl border border-[#E5DFD5] bg-white p-10 text-center">
              <p className="text-sm text-[#5C5750]">No dishes match your current filter.</p>
              <button
                type="button"
                onClick={() => {
                  setMenuQuery('');
                  setSelectedCategory('All');
                  setVegOnly(false);
                }}
                className="mt-4 text-sm font-medium text-[#C24E1E] hover:text-[#A63F15]"
              >
                Reset menu filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {filteredDishes.map((dish) => {
                const qty = getItemQuantity(dish.id);
                return (
                  <article
                    key={dish.id}
                    className="flex flex-col justify-between rounded-xl border border-[#E5DFD5] bg-white p-5 transition-shadow duration-200 hover:shadow-soft"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#766F66]">
                        <div className="flex items-center gap-2">
                          <DietaryMark isVeg={dish.isVeg} />
                          <span>{dish.category}</span>
                          {dish.isBestseller && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-medium text-[#C24E1E]">Bestseller</span>
                            </>
                          )}
                          {dish.spiceLevel && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{dish.spiceLevel} spice</span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="mt-2 flex items-start justify-between gap-4">
                        <h3 className="font-display text-xl font-medium leading-snug text-[#1F1D1B]">
                          {dish.name}
                        </h3>
                        <span className="shrink-0 text-base font-semibold text-[#1F1D1B] tabular-nums">
                          {formatINR(dish.price)}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-[#5C5750]">
                        {dish.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-end border-t border-[#F2ECE3] pt-4">
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => addToCart(restaurant, dish)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#C24E1E] bg-[#FDF1EC] px-4 py-2 text-sm font-medium text-[#C24E1E] transition-colors hover:bg-[#C24E1E] hover:text-white"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                          Add
                        </button>
                      ) : (
                        <div
                          className="inline-flex items-center rounded-lg bg-[#1F1D1B] text-white"
                          aria-label={`Quantity controls for ${dish.name}`}
                        >
                          <button
                            type="button"
                            onClick={() => updateQuantity(dish.id, -1)}
                            aria-label={`Decrease quantity of ${dish.name}`}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-l-lg transition-colors hover:bg-[#3A3531]"
                          >
                            <Minus className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <span className="min-w-[2.25rem] text-center text-sm font-semibold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(dish.id, 1)}
                            aria-label={`Increase quantity of ${dish.name}`}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-r-lg transition-colors hover:bg-[#3A3531]"
                          >
                            <Plus className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Compact sticky bottom bar when cart has items from this kitchen */}
      {showFloatingCart && (
        <div className="fixed right-0 bottom-0 left-0 z-30 border-t border-[#E5DFD5] bg-[#1F1D1B] text-[#FAF8F4]">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3 text-sm tabular-nums">
              <ShoppingBag className="h-4 w-4 shrink-0 text-[#E6A081]" aria-hidden="true" />
              <span>
                <span className="font-semibold">
                  {cartCount} item{cartCount === 1 ? '' : 's'}
                </span>{' '}
                · {formatINR(pricing.subtotal)} subtotal
              </span>
            </div>
            <Link
              to="/cart"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C24E1E] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#A63F15]"
            >
              <span>View Cart</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
