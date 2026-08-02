import React from 'react';
import { PageId } from '../types';
import { ArrowRight, User, Globe, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface MobileMenuDrawerProps {
  isOpen: boolean;
  activePage: PageId;
  isLoggedIn: boolean;
  userName: string;
  onNavigate: (id: PageId) => void;
  onClose: () => void;
}

export const MobileMenuDrawer: React.FC<MobileMenuDrawerProps> = ({
  isOpen,
  activePage,
  isLoggedIn,
  userName,
  onNavigate,
  onClose,
}) => {
  // Primary operational pathways
  const coreItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'What We Do' },
    { id: 'tracking', label: 'Track Your Goods' },
    { id: 'rates', label: 'Prices' },
    { id: 'capabilities', label: 'How We Help' }
  ];

  // Secondary sub-grid resources
  const utilityItems: { id: PageId; label: string }[] = [
    { id: 'support', label: 'Get Help' },
    { id: 'about', label: 'About Us' },
    { id: 'news', label: 'Shipping News' }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            type="button"
            aria-label="Close navigation menu"
            className="fixed inset-x-0 bottom-0 top-20 z-30 bg-black/70 backdrop-blur-sm sm:top-24 xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, y: -12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={{ type: 'spring', stiffness: 420, damping: 38 }}
            className="absolute left-0 top-full z-40 max-h-[calc(100dvh-80px)] w-full overflow-y-auto border-b border-border-subtle bg-bg-app text-text-primary shadow-2xl sm:max-h-[calc(100dvh-96px)] xl:hidden"
          >
      <div className="mx-auto max-w-2xl px-4 py-5 space-y-6 sm:px-6 sm:py-7">
        
        {/* 1. Primary Channels */}
        <div className="space-y-1">
          <span className="block font-mono text-[9px] text-text-tertiary uppercase tracking-widest font-bold px-3 mb-2">
            Main Menu
          </span>
          {coreItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold tracking-wide transition-all active:scale-[0.98] min-h-[46px] select-none ${
                  isActive
                    ? 'bg-btn-primary text-text-on-primary shadow-md font-bold'
                    : 'text-text-primary bg-bg-surface border border-border-subtle mb-1 active:bg-bg-surface-muted'
                }`}
              >
                <span>{item.label}</span>
                {isActive ? (
                  <span className="h-1.5 w-1.5 rounded-full bg-text-on-primary" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-text-tertiary" />
                )}
              </button>
            );
          })}
        </div>

        {/* 2. Structured Resource Grid */}
        <div>
          <span className="block font-mono text-[9px] text-text-tertiary uppercase tracking-widest font-bold px-3 mb-2">
            More Information
          </span>
          <div className="grid grid-cols-2 gap-2">
            {utilityItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`text-left px-4 py-3 rounded-xl text-xs font-medium tracking-wide transition-all active:scale-[0.97] min-h-[42px] truncate ${
                    isActive
                      ? 'bg-btn-primary text-text-on-primary font-bold'
                      : 'bg-bg-surface text-text-secondary active:bg-bg-surface-muted'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Authentication Profile Row Controls */}
        <div className="pt-4 border-t border-border-subtle">
          {isLoggedIn ? (
            <div className="flex items-center justify-between bg-bg-surface p-3 rounded-xl border border-border-subtle">
              <div className="flex items-center space-x-2.5 min-w-0">
                <div className="h-8 w-8 rounded-lg bg-bg-surface-muted flex items-center justify-center text-text-primary shrink-0">
                  <User className="h-4 w-4" />
                </div>
                <div className="text-left min-w-0">
                  <p className="text-[10px] font-mono font-bold text-text-tertiary uppercase tracking-wider leading-none">Signed in as</p>
                  <p className="text-xs font-bold text-text-primary truncate mt-0.5">{userName || 'Client Profile'}</p>
                </div>
              </div>
              <button
                onClick={() => onNavigate('dashboard')}
                className="bg-btn-primary text-text-on-primary text-xs font-bold px-3 py-2 rounded-lg active:scale-95 transition-transform flex items-center space-x-1 whitespace-nowrap shadow-sm"
              >
                <span>My Page</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => onNavigate('dashboard')}
              className="w-full flex items-center justify-center space-x-2 bg-bg-surface border border-border-subtle text-text-primary py-3 rounded-xl font-semibold text-xs uppercase tracking-wider transition-all active:scale-[0.98] min-h-[46px]"
            >
              <Globe className="h-4 w-4 text-text-tertiary" />
              <span>Customer account</span>
            </button>
          )}
        </div>

      </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
