import React, { useState, useEffect } from 'react';
import { PageId, ThemeMode } from '../types';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { MobileMenuDrawer } from './MobileMenuDrawer';
import { motion } from 'motion/react';

interface HeaderProps {
  activePage: PageId;
  onPageChange: (page: PageId) => void;
  onSearchShipment: (id: string) => void;
  isLoggedIn?: boolean;
  userName?: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  onPageChange,
  onSearchShipment,
  isLoggedIn = false,
  userName = '',
  theme,
  onToggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Prevent background scrolling on mobile when drawer is active
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [mobileMenuOpen]);

  const handleMobileNav = (id: PageId) => {
    onPageChange(id);
    setMobileMenuOpen(false);
  };

  // Main Desktop Navigation Links Array
  const allMenuItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'What We Do' },
    { id: 'tracking', label: 'Track Your Goods' },
    { id: 'rates', label: 'Prices' },
    { id: 'capabilities', label: 'How We Help' },
    { id: 'support', label: 'Get Help' },
    { id: 'about', label: 'About Us' },
    { id: 'news', label: 'Shipping News' }
  ];

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border-subtle bg-bg-app/90 backdrop-blur-xl supports-[backdrop-filter]:bg-bg-app/78">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8 2xl:px-12">
          <div className="flex h-20 items-center justify-between sm:h-24">

            {/* Brand Logo Container */}
            <button
              onClick={() => handleMobileNav('home')}
              className="group flex min-h-12 items-center gap-3.5 rounded-lg text-left sm:gap-4"
              id="header-logo-btn"
              aria-label="BiGSAM Global Logistics home"
            >
              <span className="brand-logo-shell relative grid h-12 w-12 shrink-0 place-items-center rounded-full border p-0.5 transition-all duration-300 sm:h-16 sm:w-16 md:h-[4.5rem] md:w-[4.5rem]">
                <img
                  alt="BiGSAM Global Logistics logo"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                  src="/brand/bigsam-logo-192.png"
                  width="192"
                  height="192"
                  fetchPriority="high"
                />
              </span>
              <div>
                <span className="block font-display text-sm font-extrabold leading-none tracking-[0.08em] text-text-primary sm:text-[0.9375rem] md:text-base">
                  BiGSAM
                </span>
                <span className="mt-1 block font-sans text-[0.5625rem] font-medium tracking-[0.19em] text-text-secondary sm:text-[0.625rem]">
                  GLOBAL LOGISTICS
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden items-center gap-1.5 xl:flex 2xl:gap-2" aria-label="Main navigation">
              {allMenuItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <motion.button
                    key={item.id}
                    id={`nav-link-${item.id}`}
                    onClick={() => onPageChange(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    whileTap={{ scale: 0.97 }}
                    className={`relative isolate rounded-xl px-3.5 py-3 text-[13px] font-semibold tracking-wide 2xl:px-4 ${isActive
                        ? 'text-text-on-primary'
                        : 'text-text-secondary hover:text-text-primary hover:bg-bg-surface-muted'
                      }`}
                  >
                    {isActive && (
                      <motion.span layoutId="active-navigation" className="absolute inset-0 -z-10 rounded-xl bg-btn-primary" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                    )}
                    <span className="relative">{item.label}</span>
                  </motion.button>
                );
              })}
            </nav>

            {/* Desktop Account Panel — aesthetic text, no heavy button */}
            <div className="hidden xl:flex items-center gap-4">
              <button
                type="button"
                onClick={onToggleTheme}
                className="icon-button"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
              </button>
              {isLoggedIn ? (
                /* Logged-in: name with live indicator */
                <button
                  onClick={() => onPageChange('dashboard')}
                  id="header-profile-btn"
                  className="flex items-center gap-2 cursor-pointer group"
                >
                  <span
                    className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0"
                    aria-label="Online"
                  />
                  <span className="text-sm font-semibold text-text-primary group-hover:text-text-secondary transition-colors max-w-[140px] truncate tracking-wide">
                    {userName}
                  </span>
                </button>
              ) : (
                /* Logged-out: simple text Login link */
                <button
                  onClick={() => onPageChange('dashboard')}
                  id="header-login-btn"
                  className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors cursor-pointer tracking-wide"
                >
                  Log in
                </button>
              )}
            </div>

            {/* Mobile — only the hamburger menu toggle (no quote button) */}
            <div className="flex items-center gap-2 xl:hidden">
              <button
                type="button"
                onClick={onToggleTheme}
                className="icon-button"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 text-text-secondary hover:text-text-primary rounded-xl transition-all min-h-[44px] min-w-[44px] flex items-center justify-center ${mobileMenuOpen ? 'bg-bg-surface-muted ring-1 ring-border-subtle' : ''
                  }`}
                id="mobile-menu-toggle"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Dynamic Mobile Panel Drawer */}
        <MobileMenuDrawer
          isOpen={mobileMenuOpen}
          activePage={activePage}
          isLoggedIn={isLoggedIn}
          userName={userName}
          onNavigate={handleMobileNav}
          onClose={() => setMobileMenuOpen(false)}
        />
      </header>
    </>
  );
};
