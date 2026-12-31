import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpDown, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { CUISINE_CATEGORIES, RESTAURANTS } from '../data/restaurants';
import type { CuisineCategory } from '../types';
import { RestaurantCard } from '../components/RestaurantCard';
import { RestaurantGridSkeleton } from '../components/LoadingSkeleton';

type SortOption = 'recommended' | 'rating' | 'delivery' | 'cost_asc' | 'cost_desc';

export function RestaurantsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const initialCuisineParam = searchParams.get('cuisine') as CuisineCategory | null;
  const initialCuisine: CuisineCategory =
    initialCuisineParam && CUISINE_CATEGORIES.includes(initialCuisineParam)
      ? initialCuisineParam
      : 'All';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCuisine, setSelectedCuisine] = useState<CuisineCategory>(initialCuisine);
  const [pureVegOnly, setPureVegOnly] = useState(false);
  const [topRatedOnly, setTopRatedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setQuery(searchParams.get('q') ?? '');
    const paramCuisine = searchParams.get('cuisine') as CuisineCategory | null;
    if (paramCuisine && CUISINE_CATEGORIES.includes(paramCuisine)) {
      setSelectedCuisine(paramCuisine);
    } else if (!paramCuisine) {
      setSelectedCuisine('All');
    }
  }, [searchParams]);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 260);
    return () => window.clearTimeout(timer);
  }, []);

  const updateCuisine = (cuisine: CuisineCategory) => {
    setSelectedCuisine(cuisine);
    const next = new URLSearchParams(searchParams);
    if (cuisine === 'All') {
      next.delete('cuisine');
    } else {
      next.set('cuisine', cuisine);
    }
    setSearchParams(next, { replace: true });
  };

  const updateQuery = (value: string) => {
    setQuery(value);
    const next = new URLSearchParams(searchParams);
    if (value.trim()) {
      next.set('q', value);
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const clearAllFilters = () => {
    setQuery('');
    setSelectedCuisine('All');
    setPureVegOnly(false);
    setTopRatedOnly(false);
    setSortBy('recommended');
    setSearchParams({}, { replace: true });
  };

  const filteredRestaurants = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    const matches = RESTAURANTS.filter((restaurant) => {
      if (selectedCuisine !== 'All' && restaurant.cuisine !== selectedCuisine) {
        return false;
      }
      if (pureVegOnly && !restaurant.isPureVeg) {
        return false;
      }
      if (topRatedOnly && restaurant.rating < 4.7) {
        return false;
      }
      if (!normalized) return true;

      const inMeta =
        restaurant.name.toLowerCase().includes(normalized) ||
        restaurant.cuisine.toLowerCase().includes(normalized) ||
        restaurant.neighborhood.toLowerCase().includes(normalized) ||
        restaurant.tagline.toLowerCase().includes(normalized) ||
        restaurant.tags.some((t) => t.toLowerCase().includes(normalized));

      const inDishes = restaurant.dishes.some(
        (d) =>
          d.name.toLowerCase().includes(normalized) ||
          d.description.toLowerCase().includes(normalized)
      );

      return inMeta || inDishes;
    });

    const sorted = [...matches];
    if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'delivery') {
      sorted.sort((a, b) => a.deliveryTimeMin - b.deliveryTimeMin);
    } else if (sortBy === 'cost_asc') {
      sorted.sort((a, b) => a.costForTwo - b.costForTwo);
    } else if (sortBy === 'cost_desc') {
      sorted.sort((a, b) => b.costForTwo - a.costForTwo);
    } else {
      sorted.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
    }

    return sorted;
  }, [query, selectedCuisine, pureVegOnly, topRatedOnly, sortBy]);

  const hasActiveFilters =
    query.trim().length > 0 || selectedCuisine !== 'All' || pureVegOnly || topRatedOnly;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium tracking-wide text-[#766F66]">All partner kitchens</p>
        <h1 className="font-display text-3xl font-medium tracking-tight text-[#1F1D1B] sm:text-4xl">
          Restaurants
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[#5C5750] sm:text-base">
          Search by kitchen name, cuisine, neighbourhood, or dish. Filter to pure vegetarian
          kitchens or sort by rating, speed, and cost.
        </p>
      </div>

      {/* Controls Bar */}
      <div className="mt-8 space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-1 items-center rounded-xl border border-[#D4CBBD] bg-white px-4 py-2.5 focus-within:border-[#C24E1E] md:max-w-md">
            <Search className="h-4 w-4 shrink-0 text-[#766F66]" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => updateQuery(e.target.value)}
              placeholder="Search kitchens or dishes..."
              aria-label="Filter restaurants or dishes"
              className="w-full bg-transparent pl-2.5 text-sm text-[#1F1D1B] placeholder:text-[#8E867B] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => updateQuery('')}
                aria-label="Clear search query"
                className="ml-1 text-[#766F66] hover:text-[#1F1D1B]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setPureVegOnly((v) => !v)}
              aria-pressed={pureVegOnly}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                pureVegOnly
                  ? 'border-[#2C6B45] bg-[#2C6B45] text-white'
                  : 'border-[#D4CBBD] bg-white text-[#1F1D1B] hover:border-[#2C6B45]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Pure Veg
            </button>

            <button
              type="button"
              onClick={() => setTopRatedOnly((v) => !v)}
              aria-pressed={topRatedOnly}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                topRatedOnly
                  ? 'border-[#1F1D1B] bg-[#1F1D1B] text-white'
                  : 'border-[#D4CBBD] bg-white text-[#1F1D1B] hover:border-[#1F1D1B]'
              }`}
            >
              Rated 4.7+
            </button>

            <div className="relative inline-flex items-center">
              <ArrowUpDown
                className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#766F66]"
                aria-hidden="true"
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort restaurants"
                className="appearance-none rounded-lg border border-[#D4CBBD] bg-white py-2 pr-8 pl-8 text-xs font-medium text-[#1F1D1B] transition-colors hover:border-[#1F1D1B] focus:border-[#C24E1E] focus:outline-none"
              >
                <option value="recommended">Sort: Recommended</option>
                <option value="rating">Sort: Highest rated</option>
                <option value="delivery">Sort: Fastest delivery</option>
                <option value="cost_asc">Sort: Cost low to high</option>
                <option value="cost_desc">Sort: Cost high to low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Filter by cuisine"
        >
          {CUISINE_CATEGORIES.map((category) => {
            const active = selectedCuisine === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => updateCuisine(category)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#C24E1E] text-white'
                    : 'bg-[#F2EEE7] text-[#5C5750] hover:bg-[#E7E0D5] hover:text-[#1F1D1B]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div className="mt-6 flex items-center justify-between border-b border-[#E5DFD5] pb-3 text-sm text-[#5C5750]">
        <p className="tabular-nums">
          Showing <span className="font-semibold text-[#1F1D1B]">{filteredRestaurants.length}</span>{' '}
          of {RESTAURANTS.length} kitchens
          {query.trim() ? (
            <>
              {' '}
              for <span className="font-medium text-[#1F1D1B]">“{query.trim()}”</span>
            </>
          ) : null}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearAllFilters}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C24E1E] hover:text-[#A63F15]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset filters
          </button>
        )}
      </div>

      {/* Grid / Loading / Empty states */}
      <div className="mt-8">
        {isLoading ? (
          <RestaurantGridSkeleton count={6} />
        ) : filteredRestaurants.length === 0 ? (
          <div className="rounded-2xl border border-[#E5DFD5] bg-white px-6 py-16 text-center">
            <h2 className="font-display text-2xl font-medium text-[#1F1D1B]">
              No matching kitchens found
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#5C5750]">
              Try clearing a filter or searching for a broader dish name like “biryani”, “pizza”,
              “noodles”, or “hummus”.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#C24E1E] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A63F15]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Show all restaurants
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 animate-fade-up">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
