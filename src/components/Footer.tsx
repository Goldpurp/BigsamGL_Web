import React from 'react';
import { ArrowRight, BellRing, MapPin, PackageSearch, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { PageId } from '../types';

interface FooterProps {
  onPageChange: (page: PageId) => void;
  showCta?: boolean;
}

const linkGroups: Array<{ title: string; links: Array<{ label: string; page: PageId }> }> = [
  {
    title: 'Ship',
    links: [
      { label: 'What we do', page: 'services' },
      { label: 'Prices and calculator', page: 'rates' },
      { label: 'Track your goods', page: 'tracking' },
      { label: 'My page', page: 'dashboard' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'How we can help', page: 'capabilities' },
      { label: 'About BiGSAM', page: 'about' },
      { label: 'Shipping news', page: 'news' },
      { label: 'Get help', page: 'support' },
    ],
  },
];

export const Footer: React.FC<FooterProps> = ({ onPageChange, showCta = true }) => (
  <footer className="mt-auto border-t border-border-subtle bg-bg-app text-text-secondary">
    {showCta && (
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-labelledby="footer-cta-title">
        <div className="footer-cta relative -translate-y-8 overflow-hidden rounded-3xl border p-6 sm:-translate-y-12 sm:p-10 lg:p-12">
          <div className="relative z-10 max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-text-tertiary">Ship with us</span>
            <h2 id="footer-cta-title" className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Send your goods without the stress.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              Check your shipping options, see an estimated price, and speak with our team before you book.
            </p>
            <div className="mt-7 flex flex-col gap-3 xs:flex-row">
              <motion.button whileTap={{ scale: 0.98 }} className="button-primary" onClick={() => onPageChange('rates')}>
                Check a price <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
              <motion.button whileTap={{ scale: 0.98 }} className="button-secondary" onClick={() => onPageChange('support')}>
                Ask for help
              </motion.button>
            </div>
          </div>
        </div>
      </section>
    )}

    <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${showCta ? 'pb-8' : 'py-12'}`}>
      <div className="grid gap-10 border-b border-border-subtle pb-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <button className="flex min-h-12 items-center gap-3 text-left" onClick={() => onPageChange('home')} aria-label="BiGSAM Global Logistics home">
            <span className="brand-logo-shell grid h-14 w-14 shrink-0 place-items-center rounded-full border p-0.5">
              <img
                src="/brand/bigsam-logo-192.png"
                alt="BiGSAM Global Logistics logo"
                width="192"
                height="192"
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </span>
            <span>
              <span className="block font-display text-xl font-bold tracking-wide text-text-primary">BiGSAM</span>
              <span className="block font-mono text-xs uppercase tracking-[0.18em] text-text-tertiary">Global Logistics</span>
            </span>
          </button>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-text-secondary sm:text-base">
            We move goods by sea, air, and road. We also help with customs papers and safe storage.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <button className="button-secondary min-h-11 px-4 text-xs" onClick={() => onPageChange('tracking')}>
              <PackageSearch className="h-4 w-4" aria-hidden="true" /> Track goods
            </button>
            <button className="button-secondary min-h-11 px-4 text-xs" onClick={() => onPageChange('support')}>
              <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Ask for help
            </button>
          </div>
        </div>

        {linkGroups.map((group) => (
          <nav key={group.title} className="md:col-span-2" aria-label={`${group.title} links`}>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-text-tertiary">{group.title}</h3>
            <ul className="mt-4 space-y-1">
              {group.links.map((item) => (
                <li key={item.label}>
                  <button className="min-h-11 py-2 text-left text-sm text-text-secondary transition-colors hover:text-text-primary" onClick={() => onPageChange(item.page)}>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="md:col-span-3">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-text-tertiary">Stay informed</h3>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary">Read shipping news, price changes, and simple tips.</p>
          <button className="button-primary mt-5 w-full sm:w-auto" onClick={() => onPageChange('news')}>
            <BellRing className="h-4 w-4" aria-hidden="true" /> Read shipping news
          </button>
          <p className="mt-6 flex items-start gap-2 text-sm text-text-secondary">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            1 Kay St, Manchester M11 2DX
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 pt-6 text-xs text-text-tertiary sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} BiGSAM Global Logistics. All rights reserved.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <button className="min-h-10 hover:text-text-primary" onClick={() => onPageChange('support')}>Privacy & terms</button>
          <button className="min-h-10 hover:text-text-primary" onClick={() => onPageChange('about')}>Manchester HQ</button>
        </div>
      </div>
    </div>
  </footer>
);
