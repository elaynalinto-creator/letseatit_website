import { useState } from 'react';
import { Utensils } from 'lucide-react';
import type { PosterMotif } from '../types';

interface RestaurantMediaProps {
  src?: string;
  alt: string;
  title: string;
  cuisine?: string;
  posterMotif?: PosterMotif;
  className?: string;
  imgClassName?: string;
}

function EditorialPoster({
  motif,
  title,
  cuisine,
}: {
  motif?: PosterMotif;
  title: string;
  cuisine?: string;
}) {
  if (motif === 'wok') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#26211E] p-6 text-[#FAF8F4]">
        <svg
          viewBox="0 0 320 200"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
          aria-hidden="true"
        >
          <circle cx="245" cy="108" r="78" fill="none" stroke="#C24E1E" strokeWidth="1.5" />
          <circle cx="245" cy="108" r="56" fill="none" stroke="#E5DFD5" strokeWidth="0.9" />
          <path d="M180 155 Q245 45 305 140" fill="none" stroke="#C24E1E" strokeWidth="1.5" />
          <path d="M196 42 L268 174" stroke="#E5DFD5" strokeWidth="1" strokeDasharray="3 5" />
          <path d="M214 34 L286 166" stroke="#E5DFD5" strokeWidth="1" strokeDasharray="3 5" />
          <circle cx="222" cy="88" r="4" fill="#C24E1E" />
          <circle cx="264" cy="122" r="3" fill="#FAF8F4" />
        </svg>
        <span className="relative text-xs tracking-wide text-[#D8CFC3]">
          {cuisine ?? 'Pan-Asian Kitchen'}
        </span>
        <div className="relative">
          <p className="font-display text-2xl font-medium tracking-tight text-[#FAF8F4]">
            {title}
          </p>
          <p className="mt-1 text-xs text-[#C7BCAE]">Wok hei · Dim sum · Aromatic broths</p>
        </div>
      </div>
    );
  }

  if (motif === 'bakery') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#EFE6D8] p-6 text-[#1F1D1B]">
        <svg
          viewBox="0 0 320 200"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          aria-hidden="true"
        >
          <ellipse cx="242" cy="112" rx="72" ry="50" fill="#E3D2BA" />
          <path
            d="M196 108 C215 80, 265 80, 286 112"
            fill="none"
            stroke="#C24E1E"
            strokeWidth="1.5"
          />
          <path
            d="M212 126 C228 104, 256 104, 274 128"
            fill="none"
            stroke="#7A5D3B"
            strokeWidth="1.2"
          />
          <path d="M236 52 L248 168" stroke="#7A5D3B" strokeWidth="0.9" strokeDasharray="4 6" />
          <circle cx="220" cy="70" r="3" fill="#C24E1E" />
          <circle cx="268" cy="82" r="2.5" fill="#7A5D3B" />
        </svg>
        <span className="relative text-xs tracking-wide text-[#5C5750]">
          {cuisine ?? 'Artisanal Bakery'}
        </span>
        <div className="relative">
          <p className="font-display text-2xl font-medium tracking-tight text-[#1F1D1B]">
            {title}
          </p>
          <p className="mt-1 text-xs text-[#5C5750]">Sourdough · Viennoiserie · Tarts</p>
        </div>
      </div>
    );
  }

  if (motif === 'bowl') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#E7ECE5] p-6 text-[#1F1D1B]">
        <svg
          viewBox="0 0 320 200"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
          aria-hidden="true"
        >
          <circle cx="242" cy="108" r="68" fill="#D5E0D1" />
          <path
            d="M242 52 C270 72, 276 118, 242 152 C208 118, 214 72, 242 52 Z"
            fill="none"
            stroke="#2C6B45"
            strokeWidth="1.5"
          />
          <path d="M242 52 L242 154" stroke="#2C6B45" strokeWidth="1" />
          <path d="M242 86 L260 72" stroke="#2C6B45" strokeWidth="1" />
          <path d="M242 108 L222 92" stroke="#2C6B45" strokeWidth="1" />
          <path d="M242 126 L262 114" stroke="#2C6B45" strokeWidth="1" />
          <circle cx="195" cy="146" r="4" fill="#C24E1E" />
        </svg>
        <span className="relative text-xs tracking-wide text-[#425445]">
          {cuisine ?? 'Healthy Bowls'}
        </span>
        <div className="relative">
          <p className="font-display text-2xl font-medium tracking-tight text-[#1F1D1B]">
            {title}
          </p>
          <p className="mt-1 text-xs text-[#425445]">Harvest grains · Fresh greens · Pure veg</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F2EEE7] via-[#EAE2D6] to-[#E2D6C5] p-6 text-center text-[#5C5750]">
      <Utensils className="mb-3 h-7 w-7 text-[#C24E1E]" aria-hidden="true" />
      <p className="font-display text-lg font-medium text-[#1F1D1B]">{title}</p>
      {cuisine && <p className="mt-1 text-xs text-[#5C5750]">{cuisine}</p>}
    </div>
  );
}

export function RestaurantMedia({
  src,
  alt,
  title,
  cuisine,
  posterMotif,
  className = '',
  imgClassName = '',
}: RestaurantMediaProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <EditorialPoster motif={posterMotif} title={title} cuisine={cuisine} />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFEAE2] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
