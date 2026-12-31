import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-medium tracking-wide text-[#C24E1E] tabular-nums">404</p>
      <h1 className="mt-2 font-display text-4xl font-medium text-[#1F1D1B]">Page not found</h1>
      <p className="mt-3 text-sm text-[#5C5750]">
        The page you’re looking for doesn’t exist or may have moved.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg bg-[#C24E1E] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#A63F15]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          to="/restaurants"
          className="rounded-lg border border-[#D4CBBD] bg-white px-5 py-2.5 text-sm font-medium text-[#1F1D1B] hover:bg-[#F2EEE7]"
        >
          Explore Restaurants
        </Link>
      </div>
    </div>
  );
}
