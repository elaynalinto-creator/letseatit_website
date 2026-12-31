import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Check, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { to: '/restaurants', label: 'Restaurants' },
  { to: '/orders', label: 'My Orders' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const {
    cartCount,
    orders,
    toast,
    dismissToast,
    pendingSwitch,
    confirmSwitchKitchen,
    cancelSwitchKitchen,
    cartRestaurantName,
  } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
  }, [location.pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/restaurants?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/restaurants');
    }
    setMobileSearchOpen(false);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F4] text-[#1F1D1B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#1F1D1B] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-[#E5DFD5] bg-[#FAF8F4]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
          {/* Zone 1: Brand wordmark */}
          <Link
            to="/"
            className="font-display text-2xl font-medium tracking-tight text-[#1F1D1B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C24E1E]"
          >
            Lets Eat It
          </Link>

          {/* Zone 2: Primary navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5C5750]"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1F1D1B] ${
                    isActive
                      ? 'text-[#1F1D1B] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:bg-[#C24E1E]'
                      : ''
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Compact search + primary Cart action */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              className="hidden lg:flex items-center rounded-lg border border-[#E5DFD5] bg-white px-3 py-1.5 transition-colors focus-within:border-[#C24E1E]"
            >
              <Search className="h-4 w-4 shrink-0 text-[#766F66]" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes or kitchens"
                aria-label="Search dishes or kitchens"
                className="w-44 bg-transparent pl-2 text-sm text-[#1F1D1B] placeholder:text-[#8E867B] focus:outline-none"
              />
            </form>

            <button
              type="button"
              onClick={() => {
                setMobileSearchOpen((v) => !v);
                setMobileMenuOpen(false);
              }}
              aria-label="Toggle search"
              aria-expanded={mobileSearchOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#1F1D1B] transition-colors hover:bg-[#EFEAE2] lg:hidden"
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </button>

            <Link
              to="/cart"
              aria-label={`Cart with ${cartCount} item${cartCount === 1 ? '' : 's'}`}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#1F1D1B] px-3.5 text-sm font-medium text-[#FAF8F4] whitespace-nowrap shrink-0 transition-colors hover:bg-[#C24E1E]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Cart</span>
              <span className="tabular-nums text-[#E5DFD5]">({cartCount})</span>
            </Link>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen((v) => !v);
                setMobileSearchOpen(false);
              }}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#1F1D1B] transition-colors hover:bg-[#EFEAE2] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Collapsible mobile/tablet search bar */}
        {mobileSearchOpen && (
          <div className="border-t border-[#E5DFD5] bg-[#FAF8F4] px-4 py-3 lg:hidden">
            <form onSubmit={handleSearchSubmit} role="search" className="flex gap-2">
              <div className="flex flex-1 items-center rounded-lg border border-[#E5DFD5] bg-white px-3 py-2 focus-within:border-[#C24E1E]">
                <Search className="h-4 w-4 shrink-0 text-[#766F66]" aria-hidden="true" />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dishes, cuisines, or kitchens"
                  aria-label="Search dishes, cuisines, or kitchens"
                  className="w-full bg-transparent pl-2 text-sm text-[#1F1D1B] placeholder:text-[#8E867B] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-[#C24E1E] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#A63F15]"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#E5DFD5] bg-[#FAF8F4] px-4 py-3 md:hidden"
          >
            <div className="flex flex-col divide-y divide-[#ECE6DC]">
              <Link
                to="/"
                className="py-3 text-base font-medium text-[#1F1D1B] hover:text-[#C24E1E]"
              >
                Home
              </Link>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="flex items-center justify-between py-3 text-base font-medium text-[#1F1D1B] hover:text-[#C24E1E]"
                >
                  <span>{link.label}</span>
                  {link.to === '/orders' && orders.length > 0 && (
                    <span className="text-xs text-[#766F66] tabular-nums">{orders.length}</span>
                  )}
                </Link>
              ))}
              <Link
                to="/policy"
                className="py-3 text-base font-medium text-[#5C5750] hover:text-[#C24E1E]"
              >
                Cancellation & Refund Policy
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="mt-20 border-t border-[#E5DFD5] bg-[#F2EEE7]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <Link
                to="/"
                className="font-display text-2xl font-medium tracking-tight text-[#1F1D1B]"
              >
                Lets Eat It
              </Link>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5C5750]">
                A calm, considered food delivery storefront spotlighting independent neighbourhood
                kitchens, honest pricing in ₹, and transparent order tracking.
              </p>
              <p className="mt-4 text-xs leading-relaxed text-[#766F66]">
                This is a demo website built for demonstration purposes. No real orders are placed,
                no payments are charged, and no food is delivered.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
              <div>
                <h2 className="text-sm font-semibold text-[#1F1D1B]">Explore</h2>
                <ul className="mt-3 space-y-2.5 text-sm text-[#5C5750]">
                  <li>
                    <Link to="/" className="transition-colors hover:text-[#C24E1E]">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link to="/restaurants" className="transition-colors hover:text-[#C24E1E]">
                      Restaurants
                    </Link>
                  </li>
                  <li>
                    <Link to="/cart" className="transition-colors hover:text-[#C24E1E]">
                      Your Cart
                    </Link>
                  </li>
                  <li>
                    <Link to="/orders" className="transition-colors hover:text-[#C24E1E]">
                      My Orders
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-sm font-semibold text-[#1F1D1B]">Company</h2>
                <ul className="mt-3 space-y-2.5 text-sm text-[#5C5750]">
                  <li>
                    <Link to="/about" className="transition-colors hover:text-[#C24E1E]">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="transition-colors hover:text-[#C24E1E]">
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link to="/policy" className="transition-colors hover:text-[#C24E1E]">
                      Cancellation & Refunds
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h2 className="text-sm font-semibold text-[#1F1D1B]">Demo Coupons</h2>
                <ul className="mt-3 space-y-2 text-sm text-[#5C5750]">
                  <li className="tabular-nums">
                    <span className="font-semibold text-[#1F1D1B]">WELCOME15</span> — 15% off
                  </li>
                  <li className="tabular-nums">
                    <span className="font-semibold text-[#1F1D1B]">FEAST100</span> — ₹100 off
                  </li>
                  <li>
                    <span className="font-semibold text-[#1F1D1B]">FREEDEL</span> — Free delivery
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-[#E0D8CB] pt-6 text-xs text-[#766F66] sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Lets Eat It. Demo site — no real orders are delivered.</p>
            <p>All cart and order data is stored locally in your browser.</p>
          </div>
        </div>
      </footer>

      {/* Kitchen-switch confirmation modal */}
      {pendingSwitch && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1D1B]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="switch-kitchen-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E5DFD5] bg-white p-6 shadow-lift animate-fade-up">
            <h2
              id="switch-kitchen-title"
              className="font-display text-2xl font-medium text-[#1F1D1B]"
            >
              Start a new basket?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5C5750]">
              Your cart currently has items from{' '}
              <span className="font-semibold text-[#1F1D1B]">{cartRestaurantName}</span>. Adding{' '}
              <span className="font-semibold text-[#1F1D1B]">{pendingSwitch.dish.name}</span> from{' '}
              <span className="font-semibold text-[#1F1D1B]">{pendingSwitch.restaurant.name}</span>{' '}
              will replace your current basket so your order stays fresh from one kitchen.
            </p>
            <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={cancelSwitchKitchen}
                className="rounded-lg border border-[#D4CBBD] bg-white px-4 py-2.5 text-sm font-medium text-[#1F1D1B] transition-colors hover:bg-[#F2EEE7]"
              >
                Keep current basket
              </button>
              <button
                type="button"
                onClick={confirmSwitchKitchen}
                className="rounded-lg bg-[#C24E1E] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#A63F15]"
              >
                Replace & add item
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle toast notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-5 z-50 flex max-w-sm items-center gap-3 rounded-xl bg-[#1F1D1B] px-4 py-3 text-sm text-[#FAF8F4] shadow-lift animate-fade-up"
        >
          {toast.tone === 'success' && (
            <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2C6B45] text-white">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          )}
          <span className="leading-snug">{toast.message}</span>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="ml-auto text-[#B9B0A4] transition-colors hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
