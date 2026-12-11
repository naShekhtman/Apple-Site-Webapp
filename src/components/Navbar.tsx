import React, { useState } from 'react';
import { ShoppingBag, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
  onJumpToPreorder: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  bagCount,
  onOpenBag,
  onJumpToPreorder,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#lineup', label: 'Explore Lineup' },
    { href: '#compare', label: 'Compare Models' },
    { href: '#history', label: 'History & Evolution' },
    { href: '#preorder', label: 'Pre-Order' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/[0.08] bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2 text-[#1D1D1F] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded-md px-1"
          aria-label="iPhone Home"
        >
          <svg
            viewBox="0 0 24 28"
            className="h-5 w-4 fill-current"
            aria-hidden="true"
          >
            <path d="M19.66 14.84c-.03-3.11 2.54-4.61 2.66-4.68-1.45-2.12-3.71-2.41-4.51-2.45-1.91-.19-3.75 1.13-4.72 1.13-.98 0-2.49-1.11-4.1-1.08-2.1.03-4.05 1.22-5.13 3.11-2.2 3.81-.56 9.44 1.56 12.52 1.04 1.5 2.28 3.19 3.91 3.13 1.57-.06 2.17-1.01 4.07-1.01 1.89 0 2.44 1.01 4.09.98 1.69-.03 2.76-1.53 3.79-3.04 1.2-1.75 1.69-3.45 1.72-3.54-.04-.02-3.33-1.28-3.36-5.07zM16.57 5.71c.87-1.06 1.46-2.52 1.3-3.99-1.25.05-2.77.83-3.67 1.88-.8.92-1.5 2.42-1.31 3.85 1.4.11 2.81-.69 3.68-1.74z" />
          </svg>
          <span className="font-display text-[17px] font-semibold tracking-tight">
            iPhone
          </span>
        </a>

        {/* Zone 2: 5 Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#424245]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#1D1D1F] hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://www.apple.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 whitespace-nowrap shrink-0 py-1 text-[#0071E3] transition-colors duration-150 hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] rounded"
          >
            <span>apple.com</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>

        {/* Zone 3: Primary Action + Bag Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="relative flex h-9 items-center gap-1.5 rounded-full px-2.5 text-[13px] font-medium text-[#1D1D1F] transition-colors hover:bg-black/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={`Shopping bag with ${bagCount} items`}
          >
            <ShoppingBag className="h-4 w-4 stroke-[1.75]" />
            <span className="tabular-nums text-xs font-semibold">{bagCount}</span>
          </button>

          <button
            type="button"
            onClick={onJumpToPreorder}
            className="rounded-full bg-[#0071E3] px-4 py-1.5 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-[#0077ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pre-Order
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#1D1D1F] hover:bg-black/[0.05] md:hidden cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Links */}
      {mobileMenuOpen && (
        <div className="border-t border-black/[0.06] bg-white px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3 text-sm font-medium text-[#1D1D1F]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-[#0071E3]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://www.apple.com"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-1 py-1.5 text-[#0071E3]"
            >
              <span>Visit apple.com</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
