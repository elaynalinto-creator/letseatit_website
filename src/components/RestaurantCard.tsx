import { Link } from 'react-router-dom';
import { Clock, Star } from 'lucide-react';
import type { Restaurant } from '../types';
import { RestaurantMedia } from './RestaurantMedia';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link
      to={`/restaurants/${restaurant.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E5DFD5] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4CBBD] hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C24E1E]"
    >
      <div className="aspect-[4/3] w-full overflow-hidden">
        <RestaurantMedia
          src={restaurant.image}
          alt={`${restaurant.name} — ${restaurant.cuisine}`}
          title={restaurant.name}
          cuisine={restaurant.cuisine}
          posterMotif={restaurant.posterMotif}
          className="h-full w-full"
          imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3 text-xs text-[#5C5750]">
          <span className="truncate">
            {restaurant.cuisine}
            {restaurant.isPureVeg ? ' · Pure Veg' : ''}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 font-medium text-[#1F1D1B] tabular-nums">
            <Star className="h-3.5 w-3.5 fill-[#C24E1E] text-[#C24E1E]" aria-hidden="true" />
            {restaurant.rating.toFixed(1)}
          </span>
        </div>

        <h3 className="mt-1.5 font-display text-xl font-medium tracking-tight text-[#1F1D1B] group-hover:text-[#C24E1E] transition-colors">
          {restaurant.name}
        </h3>

        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#5C5750]">
          {restaurant.tagline}
        </p>

        <div className="mt-auto flex items-center gap-2 border-t border-[#F0EAE1] pt-3.5 text-xs text-[#5C5750] tabular-nums mt-4">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-[#766F66]" aria-hidden="true" />
            {restaurant.deliveryTimeMin}–{restaurant.deliveryTimeMax} min
          </span>
          <span aria-hidden="true">·</span>
          <span>₹{restaurant.costForTwo} for two</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{restaurant.neighborhood}</span>
        </div>
      </div>
    </Link>
  );
}
