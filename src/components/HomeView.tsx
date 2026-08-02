import React, { useState, useEffect } from 'react';
import { PageId } from '../types';
import { INSIGHTS_DATA } from '../data/siteContent';
import { fetchShippingNews, type NewsArticle } from '../lib/news';
import PLANE_IMG from '../assets/images/cargo_airplane.jpg';
import {
  ArrowRight,
  Layers,
  Zap,
  Leaf,
  Plane,
  Ship,
  Warehouse,
  Shield,
  BarChart3,
  Globe,
  Cpu,
  ArrowUpRight,
  Award,
  CircleCheck,
  Newspaper
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Rating } from './Rating';

interface HomeViewProps {
  onPageChange: (page: PageId) => void;
  onSearchShipment: (id: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onPageChange, onSearchShipment }) => {
  const [latestNews, setLatestNews] = useState<NewsArticle[]>([]);
  const WHATSAPP_NUMBER = '2349060004771';
  const [activePartnerTab, setActivePartnerTab] = useState<'portal' | 'security' | 'analytics' | 'reach'>('portal');

  useEffect(() => {
    const controller = new AbortController();
    void fetchShippingNews(controller.signal)
      .then((feed) => setLatestNews(feed.items.slice(0, 3)))
      .catch(() => setLatestNews([]));
    return () => controller.abort();
  }, []);

  // Tab details mapping
  const partnerTabContent = {
    portal: {
      title: 'Everything in One Place',
      description: 'See your bookings, papers, and delivery updates on one simple page.',
      metric: 'Easy to use',
      features: ['See your bookings', 'Upload customs papers', 'Share updates with your team']
    },
    security: {
      title: 'We Keep Your Goods Safe',
      description: 'We pack your goods well and help you follow them from pickup to delivery.',
      metric: 'Safe packing and storage',
      features: ['Locked container storage', 'Constant location updates', 'Secure billing records']
    },
    analytics: {
      title: 'We Choose a Good Route',
      description: 'We plan each trip carefully to reduce delays and move your goods safely.',
      metric: 'We work to avoid delays',
      features: ['Careful loading', 'Clear extra charges', 'Greener shipping choices']
    },
    reach: {
      title: 'Delivery to Many Places',
      description: 'We deliver through airports, sea ports, and cities in the UK, Nigeria, China, the US, Canada, and Europe.',
      metric: 'Many pickup and delivery points',
      features: ['Help with customs', 'Regular sea shipping', 'Delivery to your door']
    }
  };

  return (
    <div className="relative w-full overflow-hidden bg-bg-app text-text-primary selection:bg-btn-primary selection:text-text-on-primary">

      {/* SECTION 1: HERO CONTAINER */}
      <section
        className="group media-frame relative w-full pt-16 pb-16 md:pt-20 md:pb-36 overflow-hidden text-white"
        id="home-hero"
        style={{ backgroundColor: '#212529' }}
      >
        <div
          className="media-reveal absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${PLANE_IMG})` }}
          aria-hidden="true"
        />
        <div className="media-shade absolute inset-0 bg-gradient-to-r from-[#121413]/90 via-[#121413]/65 to-[#121413]/40" aria-hidden="true" />
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 lg:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">

            {/* Left Copy block */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6 space-y-8"
            >
              <div className="inline-flex items-center space-x-2.5 px-3 py-1 bg-black/40 rounded-full border border-white/10">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/20 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                </span>
                <span className="animate-pulse font-mono text-[10px] uppercase tracking-wider font-semibold text-[#cbe3db]">
                  GLOBAL SHIPPING ACTIVE
                </span>
              </div>

              <h1 className="page-title font-display font-bold text-white">
                Shipping <br />
                <span className="font-light italic text-[#cbe3db]">Made Simple.</span>
              </h1>

              <p className="page-lead text-white/85 font-sans">
                We make shipping easy. Send goods from the UK to Nigeria or bring goods in from China. We can pick them up, help with the papers, and deliver them safely at a fair price.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => onPageChange('services')}
                  className="bg-white hover:bg-slate-100 text-black text-xs font-semibold uppercase tracking-wider px-5 py-3 sm:px-8 sm:py-3.5 rounded-xl cursor-pointer transition-all flex items-center space-x-2 shadow-md active:scale-[0.98] min-h-[40px] sm:min-h-[44px]"
                >
                  <span>See What We Do</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => onPageChange('about')}
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-semibold uppercase tracking-wider px-5 py-3 sm:px-8 sm:py-3.5 rounded-xl cursor-pointer transition-all flex items-center space-x-2 active:scale-[0.98] min-h-[40px] sm:min-h-[44px]"
                >
                  <span>About Us</span>
                </button>
              </div>

              {/* Badges in Hero Footer */}
              <div className="pt-4 grid grid-cols-3 gap-3 border-t border-white/10 max-w-lg">
                <div className="space-y-0.5 text-left">
                  <p className="font-mono text-[9px] sm:text-[11px] text-white/50 tracking-wide uppercase">ENVIRONMENT</p>
                  <p className="font-semibold text-xs sm:text-sm text-white">Eco-Friendly</p>
                </div>
                <div className="space-y-0.5 text-left">
                  <p className="font-mono text-[9px] sm:text-[11px] text-white/50 tracking-wide uppercase">KEY MARKETS</p>
                  <p className="font-semibold text-xs sm:text-sm text-white">UK · NG · CN</p>
                </div>
                <div className="space-y-0.5 text-left">
                  <p className="font-mono text-[9px] sm:text-[11px] text-white/50 tracking-wide uppercase">UK BASE</p>
                  <p className="font-semibold text-xs sm:text-sm text-[#cbe3db]">Manchester HQ</p>
                </div>
              </div>
            </motion.div>

            {/* Right Graphic block */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="lg:col-span-6 relative aspect-[4/5] xs:aspect-[4/3] sm:aspect-[1.2] lg:aspect-square rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl bg-black/20 group touch-pan-y"
            >
              <img
                src="https://i.pinimg.com/736x/b8/8b/2f/b88b2fe49ea4b01ddb1557817b7c5ee2.jpg"
                alt="BiGSAM Global Logistics shipping route"
                className="media-reveal w-full h-full object-cover"
                referrerPolicy="no-referrer"
                fetchPriority="high"
                decoding="async"
              />

              <div className="media-shade absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20 sm:from-black/60 sm:via-transparent sm:to-black/5" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent pointer-events-none" />

              <div className="absolute top-3 right-3 sm:top-6 sm:right-6 bg-black/70 backdrop-blur-md px-3 py-2 sm:px-4 sm:py-3 rounded-xl sm:rounded-2xl border border-white/10 shadow-lg text-left max-w-[180px] sm:max-w-xs transition-all duration-300">
                <div className="flex items-center space-x-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-wider text-white/70 font-bold">LIVE STATUS FEED</span>
                </div>
                <p className="font-display font-bold text-[10px] sm:text-xs text-white mt-0.5 sm:map-mt-1">Sea Shipping</p>
                <p className="font-mono text-[8px] sm:text-[9px] text-[#cbe3db] mt-0.5 truncate">On route and moving on time</p>
              </div>

              <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8 text-left space-y-2 sm:space-y-3">
                <div className="flex items-center space-x-1.5 text-[#cbe3db] font-mono text-[8px] sm:text-[10px] uppercase tracking-wider">
                  <Globe className="h-3.5 w-3.5 sm:h-4.5 sm:w-4.5 text-[#cbe3db]" />
                  <span className="truncate">SAFE SHIPPING AND DELIVERY</span>
                </div>

                <h3 className="font-display font-medium text-white text-base xs:text-lg sm:text-2xl leading-snug max-w-[95%]">
                  Follow your goods from pickup to delivery.
                </h3>

                <div className="pt-2 flex items-center justify-between border-t border-white/20 space-x-2">
                  <p className="font-mono text-[8px] sm:text-[10px] text-white/70 truncate">BiGSAM Global Logistics</p>
                  <button
                    onClick={() => onPageChange('rates')}
                    className="text-[10px] sm:text-xs font-semibold text-[#cbe3db] hover:text-white active:text-white flex items-center space-x-1 uppercase tracking-wider cursor-pointer whitespace-nowrap group/btn transition-colors"
                  >
                    <span className='animate-bounce'>Check a Price</span>
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* SECTION 2: IMMERSIVE SERVICE STACKS */}
      <section className="relative w-full py-14 md:py-24 bg-bg-surface" id="immersive-services">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 lg:px-16 space-y-17 md:space-y-20">

          {/* Service Section Heading Row */}
          <div className="max-w-3xl space-y-4 text-left">
            <span className="font-mono text-xs uppercase tracking-widest font-semibold block opacity-70">
              HOW WE CAN HELP
            </span>
            <h2 className="section-title font-display font-bold text-text-primary">
              Simple Ways to Ship. <br />
              <span className="font-light italic text-text-secondary">We Make Every Step Clear.</span>
            </h2>
          </div>

          {/* Service Stacks Row 1: AIR FREIGHT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20 items-center">
            {/* Image Left */}
            <div className="media-frame lg:col-span-6 relative aspect-[4/3] lg:aspect-[1.1] rounded-2xl overflow-hidden shadow-xl bg-bg-surface group border border-border-subtle">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsl9mbM-x-5F9g53Wp4hDTa-XbWxIQJIibFmNWB5bNTGHq02AZyoC--V93UlyAKsl-CqBgvCQRjLhSfmE0pVoln8j1u2Mvds7hBRzzwzjyBcrBrzTTbaECMmc21ZkH2FZKZarB8HySZshODSim9oYP86zmPfFzqsWuM0AuwDTzDjM4NlpLTjCVRnMJr0EYOp-WuI4U1hIFdizhw684cdJtLodq8LkJ0oUJ_h1alOq4ipJSioHUY1e_z0OzPGyzviHJzPd0o56xUOA"
                alt="BiGSAM air shipping service"
                className="media-reveal w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
              <div className="media-shade absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 flex items-center space-x-2 px-3.5 py-1.5 bg-btn-primary text-text-on-primary rounded-lg font-mono text-[10px] tracking-wide uppercase">
                <Plane className="h-3.5 w-3.5" />
                <span>Fast Air Shipping</span>
              </div>
            </div>

            {/* Content Right */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <span className="font-mono text-xs uppercase tracking-widest font-semibold block opacity-70">
                Air Shipping
              </span>
              <h3 className="font-display font-bold text-3xl sm:text-4xl text-text-primary tracking-tight leading-tight">
                Fast Air Shipping Worldwide.
              </h3>
              <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
                Need your goods quickly? We send goods by air every week from the UK to Nigeria and other countries.
              </p>

              {/* Stats Grid inside Air */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="border-l-2 border-border-layout pl-4 py-1.5">
                  <p className="font-display font-bold text-2xl text-text-primary">Weekly</p>
                  <p className="font-mono text-[10px] text-text-tertiary uppercase mt-0.5">FLIGHT CONNECTIONS</p>
                </div>
                <div className="border-l-2 border-border-layout pl-4 py-1.5">
                  <p className="font-display font-bold text-2xl text-text-primary">Thursday</p>
                  <p className="font-mono text-[10px] text-text-tertiary uppercase mt-0.5">UK AIR DEPARTURES</p>
                </div>
              </div>

              <div className="pt-4 flex items-center flex-wrap gap-3">
                <button
                  onClick={() => onPageChange('services')}
                  className="bg-btn-primary hover:opacity-90 text-text-on-primary text-xs font-semibold uppercase tracking-wider px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg transition-all cursor-pointer flex items-center space-x-2 active:scale-[0.98] min-h-[40px] sm:min-h-[44px]"
                >
                  <span>Explore Air Shipping</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => onPageChange('rates')}
                  className="text-xs font-semibold uppercase tracking-wider text-text-primary hover:underline cursor-pointer flex items-center space-x-1 py-2"
                >
                  <span className='animate-bounce'>Check Air Price</span>
                </button>
              </div>
            </div>
          </div>

          {/* Service Stacks Row 2: OCEAN FREIGHT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20 items-center">
            {/* Content Left on Desktop */}
            <div className="lg:col-span-6 lg:order-1 order-2 space-y-6 text-left">
              <span className="font-mono text-xs uppercase tracking-widest font-semibold block opacity-70">
                Sea Shipping
              </span>
              <h3 className="font-display font-bold text-3xl sm:text-4xl text-text-primary tracking-tight leading-tight">
                Affordable Shipping by Sea.
              </h3>
              <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
                Save money when sending large goods. We load containers every week in Manchester. We help with customs and can deliver to your door in Nigeria.
              </p>

              {/* Stats Grid inside Ocean */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="border-l-2 border-border-layout pl-4 py-1.5">
                  <p className="font-display font-bold text-2xl text-text-primary">Shared</p>
                  <p className="font-mono text-[10px] text-text-tertiary uppercase mt-0.5">CONTAINER OPTIONS</p>
                </div>
                <div className="border-l-2 border-border-layout pl-4 py-1.5">
                  <p className="font-display font-bold text-2xl text-text-primary">Direct</p>
                  <p className="font-mono text-[10px] text-text-tertiary uppercase mt-0.5">PORTS AND DEPOTS</p>
                </div>
              </div>

              <div className="pt-4 flex items-center flex-wrap gap-3">
                <button
                  onClick={() => onPageChange('services')}
                  className="bg-btn-primary hover:opacity-90 text-text-on-primary text-xs font-semibold uppercase tracking-wider px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg transition-all cursor-pointer flex items-center space-x-2 active:scale-[0.98] min-h-[40px] sm:min-h-[44px]"
                >
                  <span>Explore Sea Shipping</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => onPageChange('rates')}
                  className="text-xs font-semibold uppercase tracking-wider text-text-primary hover:underline cursor-pointer flex items-center space-x-1 py-2"
                >
                  <span className='animate-bounce'>Check Sea Price</span>
                </button>
              </div>
            </div>

            {/* Image Right on Desktop */}
            <div className="media-frame lg:col-span-6 lg:order-2 order-1 relative aspect-[4/3] lg:aspect-[1.1] rounded-2xl overflow-hidden shadow-xl bg-bg-surface group border border-border-subtle">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9VRYkvpXgpyLRAqqp8vXWlm654YAAQv-hXjCq0fTKK1XQhsmbYMbKc_nWNYO_wFFsgXsvrNiLj8vwmEr7gkNH-_20hy06ZsclfCvBkJfadjragqbjcPhO0v3is1rHLPaccIabgiihFpMaPlFqzXYDaXHyhypxST6r3pvrccJMgJdZgUmkhfKubtWilRW_pecuhEt_NUg5vZTZO_n3hgOnLkROVnKuUK4ZThoPNNMrQemIU-wMrdSvVpJXo04Av7YAAnKz4Qd_J_c"
                alt="BiGSAM sea shipping vessel"
                className="media-reveal w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
              <div className="media-shade absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 flex items-center space-x-2 px-3.5 py-1.5 bg-btn-primary text-text-on-primary rounded-lg font-mono text-[10px] tracking-wide uppercase">
                <Ship className="h-3.5 w-3.5" />
                <span>Large Sea Containers</span>
              </div>
            </div>
          </div>

          {/* Service Stacks Row 3: WAREHOUSING */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20 items-center">
            {/* Image Left */}
            <div className="media-frame lg:col-span-6 relative aspect-[4/3] lg:aspect-[1.1] rounded-2xl overflow-hidden shadow-xl bg-bg-surface group border border-border-subtle">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaJmZ1zNGFjf7HqY3x7r2ZsgbaZMIc4ivug8mgYv_URi5AqnmW5qm0WwyY4eXjhEVU8dG1GnyIwt7-L2usDc-OE7bZuYSUK9frkHJ8T2dUaHc1kIX-3U4Gk7Z8omCDCj4_vJDiBb2P7ewWIOdzuIidsjMXonPYeZyk5Z9wuv9V5JgNw0gKbjrP-Gm0HngTjwYkECAzxDJzdPnhfHFxHaQad8H_1S1VTlpdUEQKcuM08hYzOugjGp9s86rF8t7wAmM-bOWP-FsyHls"
                alt="BiGSAM warehouse sorting"
                className="media-reveal w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
              <div className="media-shade absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 flex items-center space-x-2 px-3.5 py-1.5 bg-btn-primary text-text-on-primary rounded-lg font-mono text-[10px] tracking-wide uppercase">
                <Warehouse className="h-3.5 w-3.5" />
                <span>Our Warehouses</span>
              </div>
            </div>

            {/* Content Right */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <span className="font-mono text-xs uppercase tracking-widest font-semibold block opacity-70">
                Safe Warehouses
              </span>
              <h3 className="font-display font-bold text-3xl sm:text-4xl text-text-primary tracking-tight leading-tight">
                Safe Packing & Storage.
              </h3>
              <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
                We have safe storage in the UK, Nigeria, and China. We keep your goods safe, pack them well, and get them ready to ship.
              </p>

              {/* Stats Grid inside Warehousing */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="border-l-2 border-border-layout pl-4 py-1.5">
                  <p className="font-display font-bold text-2xl text-text-primary">Secure</p>
                  <p className="font-mono text-[10px] text-text-tertiary uppercase mt-0.5">WAREHOUSE SPACE</p>
                </div>
                <div className="border-l-2 border-border-layout pl-4 py-1.5">
                  <p className="font-display font-bold text-2xl text-text-primary">Location</p>
                  <a href="https://maps.app.goo.gl/2QCuZFKmyng1dHwA6?g_st=ic" className='animate-pulse font-mono text-[10px] text-text-tertiary uppercase mt-0.5'>google map link</a>
                  {/* <p className="font-mono text-[10px] text-text-tertiary uppercase mt-0.5">INVENTORY UPDATES</p> */}
                </div>
              </div>
              {/* 
              <div className="pt-4 flex items-center flex-wrap gap-3">
                <button
                  onClick={() => onPageChange('capabilities')}
                  className="bg-btn-primary hover:opacity-90 text-text-on-primary text-xs font-semibold uppercase tracking-wider px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg transition-all cursor-pointer flex items-center space-x-2 active:scale-[0.98] min-h-[40px] sm:min-h-[44px]"
                >
                  <span>Explore Our Tools</span>
                  <Cpu className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => onPageChange('about')}
                  className="text-xs font-semibold uppercase tracking-wider text-text-primary hover:underline cursor-pointer flex items-center space-x-1 py-2"
                >
                  <span className='animate-bounce'>View Warehouse details</span>
                </button>
              </div> */}
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: LIVE LOGISTICS NEWS */}
      <section className="relative w-full py-14 md:py-20 bg-bg-app" id="editorial-insights">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 lg:px-16 space-y-10">

          {/* Header row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 text-left">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-text-secondary">
                <Newspaper className="h-4 w-4" aria-hidden="true" />
                <span className="section-label">News and tips</span>
              </div>
              <h2 className="section-title font-display font-bold text-text-primary">
                Shipping News and Tips
              </h2>
              <p className="text-text-secondary text-sm">
                Read simple shipping updates. Open a card to visit the news website.
              </p>
            </div>
            <button
              onClick={() => onPageChange('news')}
              className="self-start md:self-auto inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text-primary hover:text-text-secondary group shrink-0 cursor-pointer border border-border-subtle px-4 py-2.5 rounded-xl hover:bg-bg-surface transition-colors"
            >
              <span>Latest shipping news</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestNews.map((article) => (
              <button
                type="button"
                key={article.id}
                onClick={() => onPageChange('news')}
                className="motion-card group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-bg-surface text-left"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-bg-surface-muted">
                  <img
                    src={article.imageUrl || PLANE_IMG}
                    alt=""
                    className="media-reveal w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(event) => {
                      event.currentTarget.src = PLANE_IMG;
                    }}
                  />
                  <div className="media-shade absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/65 px-3 py-1.5 backdrop-blur-md">
                    <span className="text-xs font-semibold text-white">{article.category}</span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-display text-lg font-bold text-white leading-tight">{article.source}</h3>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="mb-4 pb-4 border-b border-border-subtle">
                    <p className="text-xs font-semibold text-text-tertiary mb-2">Latest story</p>
                    <p className="text-sm font-semibold text-text-primary leading-snug group-hover:text-text-secondary transition-colors">
                      {article.title}
                    </p>
                  </div>
                  <p className="line-clamp-3 flex-grow text-xs leading-6 text-text-secondary">{article.summary}</p>
                  <div className="mt-5 pt-4 border-t border-border-subtle flex items-center justify-between">
                    <span className="text-[10px] font-mono text-text-tertiary uppercase tracking-wider">Read on BiGSAM News</span>
                    <div className="flex shrink-0 items-center gap-1 text-xs font-semibold text-text-primary">
                      Open <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </button>
            ))}
            {latestNews.length === 0 && (
              <div className="surface-card col-span-full p-8 text-center text-sm text-text-secondary">
                Fresh news is loading. Open the News page to try again.
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {Array.from(new Set(latestNews.map((article) => article.source))).map((source) => (
              <button
                type="button"
                key={source}
                onClick={() => onPageChange('news')}
                className="group flex items-center gap-2 rounded-full border border-border-subtle bg-bg-surface px-4 py-2 text-xs font-medium text-text-secondary transition-colors hover:border-border-layout hover:text-text-primary"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-text-tertiary" />
                {source}
              </button>
            ))}
          </div>

        </div>
      </section>


      {/* SECTION 3B: TRUSTED BY — Kinetic Marquee */}
      <section className="relative w-full py-14 bg-bg-surface border-y border-border-subtle overflow-hidden" id="trusted-by">

        {/* Subtle background grid texture */}
        <div className="theme-grid absolute inset-0 pointer-events-none opacity-[0.08]" />

        <div className="relative z-10 flex flex-col items-center gap-8">

          {/* Label */}
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-text-tertiary font-semibold">
            Shipping news websites we follow:
          </p>

          {/* ── Marquee viewport ── */}
          <div className="relative w-full overflow-hidden mask-fade py-4">
            {/* Decorative top line */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border-layout to-transparent" />
            {/* Decorative bottom line */}
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border-layout to-transparent" />

            {/* Scrolling track — two identical sets for seamless loop */}
            <div className="flex whitespace-nowrap animate-marquee items-center">
              {/* Set 1 */}
              {[
                { label: 'FreightWaves', url: 'https://www.freightwaves.com' },
                { label: "Lloyd's List", url: 'https://www.lloydslist.com' },
                { label: 'Air Cargo World', url: 'https://aircargoworld.com' },
                { label: 'Journal of Commerce', url: 'https://www.joc.com' },
                { label: 'Seatrade Maritime', url: 'https://www.seatrade-maritime.com' },
                { label: 'The Loadstar', url: 'https://theloadstar.com' },
                { label: 'Cargo Facts', url: 'https://cargofacts.com' },
                { label: 'Shipping Gazette', url: 'https://shippinggazette.com' },
              ].map((p, i) => (
                <a
                  key={`s1-${i}`}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 mx-12 group cursor-pointer select-none shrink-0"
                  title={p.label}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-text-tertiary transition-colors group-hover:bg-text-primary" />
                  {/* Publisher name */}
                  <span
                    className="font-display text-xl font-bold tracking-wide text-text-tertiary transition-colors duration-150 group-hover:text-text-primary"
                  >
                    {p.label}
                  </span>
                </a>
              ))}
              {/* Set 2 — exact duplicate for seamless loop */}
              {[
                { label: 'FreightWaves', url: 'https://www.freightwaves.com' },
                { label: "Lloyd's List", url: 'https://www.lloydslist.com' },
                { label: 'Air Cargo World', url: 'https://aircargoworld.com' },
                { label: 'Journal of Commerce', url: 'https://www.joc.com' },
                { label: 'Seatrade Maritime', url: 'https://www.seatrade-maritime.com' },
                { label: 'The Loadstar', url: 'https://theloadstar.com' },
                { label: 'Cargo Facts', url: 'https://cargofacts.com' },
                { label: 'Shipping Gazette', url: 'https://shippinggazette.com' },
              ].map((p, i) => (
                <a
                  key={`s2-${i}`}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 mx-12 group cursor-pointer select-none shrink-0"
                  title={p.label}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-text-tertiary transition-colors group-hover:bg-text-primary" />
                  <span
                    className="font-display text-xl font-bold tracking-wide text-text-tertiary transition-colors duration-150 group-hover:text-text-primary"
                  >
                    {p.label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Stats row below */}
          <div className="flex items-center gap-8 md:gap-16 pt-2">
            {[
              { value: '8+', label: 'News Websites' },
              { value: 'Checked', label: 'Trusted Sources' },
              { value: 'Many', label: 'Countries' },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <p className="font-display font-black text-lg text-text-primary leading-none">{stat.value}</p>
                <p className="font-mono text-[9px] uppercase tracking-widest text-text-tertiary mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* SECTION 4: ELITE PARTNERSHIP PROGRAM */}
      <section className="relative w-full py-14 md:py-24 bg-bg-surface" id="carrier-partnership">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-stretch">

            {/* Left side content controls */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left">
              <div className="space-y-6">
                <span className="font-mono text-xs uppercase tracking-widest font-semibold block opacity-70">
                  OUR PARTNERS
                </span>
                <h2 className="section-title font-display font-bold text-text-primary">
                  Ship With Us <br />More Often.
                </h2>
                <p className="text-text-secondary text-sm leading-relaxed">
                  Do you send goods often? Talk to us about regular shipping, joining packages together, and the routes we support.
                </p>

                {/* Micro benefit cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-bg-surface-muted p-5 rounded-xl border border-border-subtle space-y-2">
                    <div className="h-8 w-8 rounded-lg bg-bg-surface text-text-primary flex items-center justify-center border border-border-subtle">
                      <Warehouse className="h-4.5 w-4.5" />
                    </div>
                    <h4 className="font-display font-bold text-xs text-text-primary uppercase tracking-wide">Easy Booking</h4>
                    <p className="text-[11px] text-text-secondary leading-normal">Drop off packages at our local depots and track them easily.</p>
                  </div>
                  <div className="bg-bg-surface-muted p-5 rounded-xl border border-border-subtle space-y-2">
                    <div className="h-8 w-8 rounded-lg bg-bg-surface text-text-primary flex items-center justify-center border border-border-subtle">
                      <Award className="h-4.5 w-4.5" />
                    </div>
                    <h4 className="font-display font-bold text-xs text-text-primary uppercase tracking-wide">Clear Updates</h4>
                    <p className="text-[11px] text-text-secondary leading-normal">Get help choosing a route and simple updates about your goods.</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onPageChange('capabilities')}
                className="bg-btn-primary hover:opacity-90 text-text-on-primary text-xs font-semibold uppercase tracking-wider px-5 py-3 sm:px-8 sm:py-4 rounded-xl transition-all self-start flex items-center space-x-2.5 cursor-pointer active:scale-[0.98] min-h-[40px] sm:min-h-[44px]"
              >
                <span>Ask About Regular Shipping</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Right side interactive tab matrix */}
            <div className="lg:col-span-7 bg-bg-surface rounded-2xl lg:rounded-3xl border border-border-subtle p-5 sm:p-8 lg:p-10 shadow-lg flex flex-col justify-between gap-6 lg:gap-8">

              {/* Tab options rows */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 border-b border-border-subtle pb-6">
                {(['portal', 'security', 'analytics', 'reach'] as const).map((tab) => {
                  const label = tab === 'portal' ? 'My Page' : tab === 'security' ? 'Safe Storage' : tab === 'analytics' ? 'Plan a Trip' : 'Places We Serve';
                  const active = activePartnerTab === tab;
                  return (
                    <button
                      key={tab}
                      onClick={() => setActivePartnerTab(tab)}
                      className={`py-2.5 px-2 sm:py-3 sm:px-3 rounded-xl text-center text-[11px] sm:text-xs font-semibold transition-all cursor-pointer min-h-[38px] sm:min-h-[44px] flex items-center justify-center active:scale-95 ${active
                        ? 'bg-btn-primary text-text-on-primary shadow-sm'
                        : 'text-text-secondary hover:bg-bg-surface-muted hover:text-text-primary'
                        }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Dynamic info box */}
              <div className="flex-1 flex flex-col justify-center space-y-6 text-left">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePartnerTab}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="font-mono text-[10px] uppercase font-bold text-text-primary tracking-wider">
                        {partnerTabContent[activePartnerTab].metric}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-2xl text-text-primary">
                      {partnerTabContent[activePartnerTab].title}
                    </h3>

                    <p className="text-text-secondary text-sm leading-relaxed max-w-xl">
                      {partnerTabContent[activePartnerTab].description}
                    </p>

                    <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {partnerTabContent[activePartnerTab].features.map((feat, i) => (
                        <div key={i} className="flex items-center space-x-2 text-xs">
                          <CircleCheck className="h-4.5 w-4.5 text-text-primary shrink-0" />
                          <span className="font-sans font-medium text-text-primary">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Security signature footer */}
              <div className="pt-6 border-t border-border-subtle flex items-center justify-between text-left font-mono text-[10px] text-text-tertiary">
                <span>Shipping Status: Active</span>
                <span>Our Offices Work Together</span>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: FINAL HERO BANNER TO CALL ACTION */}
      <section className="relative w-full py-16 md:py-32 bg-btn-primary text-text-on-primary overflow-hidden" id="final-cta">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 text-center space-y-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <span className="font-mono text-xs uppercase tracking-widest font-semibold block opacity-70">
              GET STARTED
            </span>
            <span className="font-display font-bold text-3xl sm:text-5xl md:text-6xl tracking-tight leading-tight sm:leading-none">
              Start Shipping Today.
            </span>
            <p className="font-sans text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto opacity-80">
              See your options and ask our team to help you choose a clear shipping plan.
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3 pt-4">
            <button
              onClick={() => onPageChange('rates')}
              className="bg-bg-surface hover:opacity-95 text-text-primary text-xs font-semibold uppercase tracking-wider px-6 py-3 sm:px-8 sm:py-4 rounded-xl transition-all cursor-pointer shadow-md shadow-black/10 hover:scale-[1.01] min-h-[40px] sm:min-h-[44px]"
            >
              Check a Price
            </button>
            <button
              onClick={() => onPageChange('services')}
              className="bg-transparent text-text-on-primary/80 hover:text-text-on-primary border border-text-on-primary/30 hover:border-text-on-primary hover:bg-text-on-primary/10 text-xs font-semibold uppercase tracking-wider px-6 py-3 sm:px-8 sm:py-4 rounded-xl transition-all cursor-pointer hover:scale-[1.01] min-h-[40px] sm:min-h-[44px]"
            >
              What We Do
            </button>
          </div>
        </div>
      </section>

      {/* ── WHATSAPP FLOATING BUTTON ─────────────────────────── */}
      <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3">
        {/* Tooltip label */}
        <div
          className="bg-[#111] text-white text-[11px] font-semibold px-3 py-1.5 rounded-full shadow-lg whitespace-nowrap pointer-events-none"
          style={{ border: '1px solid rgba(255,255,255,0.08)' }}
        >
          Chat with us on WhatsApp
        </div>
        <motion.a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with BiGSAM on WhatsApp"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
          className="relative h-14 w-14 rounded-full flex items-center justify-center shadow-2xl cursor-pointer"
          style={{ backgroundColor: '#25D366' }}
        >
          {/* Pulse ring */}
          <span
            className="absolute inset-0 rounded-full animate-ping pointer-events-none"
            style={{ backgroundColor: '#25D366', opacity: 0.35 }}
          />
          {/* WhatsApp SVG */}
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.659 1.438 5.168L2 22l4.979-1.418A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"
              fill="white"
            />
            <path
              d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.296-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.149-.174.199-.298.298-.497.1-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.199 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"
              fill="#25D366"
            />
          </svg>
        </motion.a>
      </div>


    </div>
  );
};
