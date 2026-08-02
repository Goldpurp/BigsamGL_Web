import React, { useState } from 'react';
import { PageId } from '../types';
import { LEADERSHIP_DATA } from '../data/siteContent';
import {
  Landmark,
  Award,
  Calendar,
  ChevronRight,
  CheckCircle2,
  UserCheck,
  ArrowRight,
  AlertTriangle,
  Compass,
  Globe,
  RefreshCw,
  ShieldAlert,
  Layers,
  Heart,
  Activity,
  History,
  Building
} from 'lucide-react';

const COMPANY_HERO = 'https://res.cloudinary.com/diovckpyb/image/upload/q_auto,f_auto/v1781199165/WhatsApp_Image_2026-06-08_at_12.44.17_pm_1_jwzgjd.jpg';

interface AboutViewProps {
  onPageChange: (page: PageId) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onPageChange }) => {
  const [selectedLeaderIdx, setSelectedLeaderIdx] = useState<number>(0);

  // Interactive illustration states
  const [telemetryResolved, setTelemetryResolved] = useState<boolean>(false);
  const [resolving, setResolving] = useState<boolean>(false);

  const handleResolveTelemetry = () => {
    setResolving(true);
    setTimeout(() => {
      setTelemetryResolved(true);
      setResolving(false);
    }, 1200);
  };

  return (
    <div className="space-y-20 pb-20 fade-in bg-bg-app text-text-primary">

      {/* 1. Large Hero Header showing Company Front View */}
      <section
        className="group media-frame relative w-full h-[480px] md:h-[540px] flex items-center justify-start overflow-hidden text-white"
        style={{ backgroundColor: '#212529' }}
      >
        <div
          className="media-reveal absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${COMPANY_HERO})` }}
          aria-hidden="true"
        />
        <div className="media-shade absolute inset-0 bg-gradient-to-r from-[#121413]/85 via-[#121413]/45 to-[#121413]/20" aria-hidden="true" />
        {/* Subtle grid overlay to fit high-tech telemetry theme */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 w-full relative z-10 text-left">
          <div className="max-w-2xl bg-black/60 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/10 space-y-6">
            <span className="font-mono text-xs text-[#cbe3db] tracking-widest font-semibold flex items-center space-x-2">
              <Building className="h-4 w-4 text-[#cbe3db]" />
              <span>BiGSAM GLOBAL LOGISTICS</span>
            </span>
            <h1 className="page-title font-display font-semibold">
              We Move Your Cargo Worldwide
            </h1>
            <p className="page-lead text-gray-300">
              We help people and businesses send boxes, heavy goods, and large orders. We move your goods safely by air or sea and help you at every step.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Asymmetric Editorial Grid: Our Journey & Bridging the Gap */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Column: Our Journey Timeline & Content */}
          <div className="lg:col-span-7 space-y-10 text-left">
            <div className="space-y-4">
              <span className="font-mono text-xs text-btn-primary tracking-widest uppercase font-semibold flex items-center space-x-2">
                <History className="h-4 w-4 text-btn-primary" />
                <span>Our Journey</span>
              </span>
              <h2 className="section-title font-display font-semibold text-text-primary">
                We Started with One Package
              </h2>
            </div>

            <div className="relative pl-6 border-l-2 border-border-layout space-y-6">
              <div className="absolute top-0 -left-[5px] h-2.5 w-2.5 bg-btn-primary rounded-full" />
              <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
                We started when someone needed help sending an important package from the UK to Nigeria.
              </p>
              <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
                At first, we only wanted to help our community. More people heard about us and asked for help. Our small Manchester service grew into a shipping company that now serves many countries.
              </p>
            </div>

            {/* Timeline Process Flow Arrows */}
            <div className="p-5 bg-bg-surface border border-border-subtle rounded-2xl flex items-center justify-between font-mono text-[9px] text-text-secondary">
              <div className="text-center flex-1">
                <p className="font-bold text-text-primary">UK to Nigeria</p>
                <p className="text-[8px] mt-0.5">First Delivery</p>
              </div>
              <ArrowRight className="h-4 w-4 text-btn-primary animate-pulse" />
              <div className="text-center flex-1">
                <p className="font-bold text-text-primary">Manchester Base</p>
                <p className="text-[8px] mt-0.5">Our First Base</p>
              </div>
              <ArrowRight className="h-4 w-4 text-btn-primary animate-pulse" />
              <div className="text-center flex-1">
                <p className="font-bold text-btn-primary">More Countries</p>
                <p className="text-[8px] mt-0.5 font-bold">More shipping routes</p>
              </div>
            </div>
          </div>

          {/* Right Column: Bridging the Gap card & Image */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-bg-surface-muted border border-border-subtle text-text-primary rounded-3xl p-8 shadow-md space-y-6 text-left relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-btn-primary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />

              <div className="space-y-4 relative z-10">
                <span className="font-mono text-[9px] text-text-secondary tracking-widest font-bold uppercase block">
                  WHY WE GREW
                </span>
                <h3 className="font-display font-medium text-2xl leading-tight text-text-primary">
                  Shipping Should Be Easier
                </h3>
                <p className="text-text-secondary text-xs leading-relaxed font-sans">
                  We saw that sending goods to another country was too hard and too expensive for many people and businesses.
                </p>
                <p className="text-text-secondary text-xs leading-relaxed font-sans font-semibold">
                  People needed a reliable shipping company that they could trust, that worked fast, and that kept their promises.
                </p>
              </div>
            </div>

            <div className="media-frame group relative aspect-[1.5] rounded-3xl overflow-hidden shadow-sm border border-border-subtle">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaJmZ1zNGFjf7HqY3x7r2ZsgbaZMIc4ivug8mgYv_URi5AqnmW5qm0WwyY4eXjhEVU8dG1GnyIwt7-L2usDc-OE7bZuYSUK9frkHJ8T2dUaHc1kIX-3U4Gk7Z8omCDCj4_vJDiBb2P7ewWIOdzuIidsjMXonPYeZyk5Z9wuv9V5JgNw0gKbjrP-Gm0HngTjwYkECAzxDJzdPnhfHFxHaQad8H_1S1VTlpdUEQKcuM08hYzOugjGp9s86rF8t7wAmM-bOWP-FsyHls"
                alt="BiGSAM warehouse cargo sorting"
                className="media-reveal w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
              <div className="media-shade absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 bg-black/60 text-white font-mono text-[9px] px-2.5 py-0.5 rounded">
                Our Warehouse
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Showcase Banner: BiGSAM Today */}
      <section className="bg-btn-primary text-text-on-primary py-20 relative">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="font-mono text-xs uppercase tracking-widest font-semibold block opacity-70">
              MORE THAN 13 YEARS OF SHIPPING
            </span>
            <h2 className="section-title font-display font-semibold">
              BiGSAM Today
            </h2>
            <div className="space-y-4 text-xs sm:text-sm leading-relaxed opacity-85">
              <p>
                More than 13 years later, BiGSAM is a leading, African-owned shipping company.
              </p>
              <p>
                While we started by shipping between the UK and West Africa, we now ship packages, boxes, and containers worldwide — including the USA, Canada, Africa, Europe, and Asia.
              </p>
              <p className="font-semibold">
                We help people and businesses ship their goods with peace of mind.
              </p>
            </div>
          </div>

          <div className="media-frame group lg:col-span-5 relative aspect-[1.3] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            <img
              src="https://res.cloudinary.com/diovckpyb/image/upload/v1781199165/WhatsApp_Image_2026-06-08_at_12.49.04_pm_jeuzuc.jpg"
              alt="BiGSAM trans-ocean cargo ship"
              className="media-reveal w-full h-full object-cover"
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
            />
            <div className="media-shade absolute inset-0 bg-gradient-to-t from-[#121413]/70 to-transparent pointer-events-none" />
          </div>
        </div>
      </section>

      {/* 5. Strategic Framework Side-by-Side Panels */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="font-mono text-[10px] text-btn-primary tracking-widest uppercase font-semibold block">WHAT WE BELIEVE</span>
          <h2 className="font-display font-medium text-3xl text-text-primary">Our Promise</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Our Mission */}
          <div className="motion-card bg-bg-surface border border-border-subtle rounded-3xl p-8 space-y-6 text-left flex flex-col justify-between">
            <div className="space-y-4">
              <div className="p-3 bg-btn-primary/10 text-text-primary rounded-2xl w-fit">
                <Compass className="h-6 w-6 animate-spin" style={{ animationDuration: '60s' }} />
              </div>
              <h3 className="font-display font-bold text-text-primary text-lg">What We Do</h3>
              <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
                To provide simple, reliable, and friendly shipping services that make it easy for both families and businesses to send items across the world.
              </p>
            </div>

            {/* Visual process flow line */}
            <div className="pt-6 border-t border-border-subtle flex items-center space-x-2 text-[10px] font-mono text-text-secondary">
              <span>Buy</span>
              <ChevronRight className="h-3 w-3" />
              <span>Join Packages</span>
              <ChevronRight className="h-3 w-3" />
              <span className="text-btn-primary font-bold">Deliver</span>
            </div>
          </div>

          {/* Our Vision */}
          <div className="motion-card bg-bg-surface border border-border-subtle rounded-3xl p-8 space-y-6 text-left flex flex-col justify-between">
            <div className="space-y-4">
              <div className="p-3 bg-btn-primary/10 text-text-primary rounded-2xl w-fit">
                <Globe className="h-6 w-6 animate-pulse" />
              </div>
              <h3 className="font-display font-bold text-text-primary text-lg">What We Want</h3>
              <p className="text-text-secondary text-xs sm:text-sm leading-relaxed">
                To be the most trusted international shipping company, setting the standard for fast deliveries and great customer service.
              </p>
            </div>

            {/* Visual process flow line */}
            <div className="pt-6 border-t border-border-subtle flex items-center space-x-2 text-[10px] font-mono text-text-secondary">
              <span>Care</span>
              <ChevronRight className="h-3 w-3" />
              <span>Trust</span>
              <ChevronRight className="h-3 w-3" />
              <span className="text-btn-primary font-bold">Pride</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Asymmetrical Corporate Leadership Portal */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 space-y-12">
        <div className="text-left space-y-2">
          <span className="font-mono text-xs text-btn-primary tracking-widest uppercase font-semibold block">MEET OUR TEAM</span>
          <h2 className="font-display font-medium text-3xl text-text-primary">Our Team</h2>
          <p className="text-text-secondary text-xs sm:text-sm max-w-lg leading-relaxed">
            Our team plans each trip, helps with customs papers, and works to deliver your goods safely.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Left Column: Board positions sidebar list selector */}
          <div className="lg:col-span-4 flex flex-col justify-start space-y-3">
            {LEADERSHIP_DATA.map((leader, idx) => {
              const isSelected = selectedLeaderIdx === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedLeaderIdx(idx)}
                  className={`w-full text-left p-5 rounded-2xl transition-all duration-300 border cursor-pointer flex justify-between items-center active:scale-[0.99] min-h-[44px] ${isSelected
                      ? 'border-btn-primary bg-bg-surface-muted shadow-md ring-1 ring-btn-primary/20'
                      : 'border-transparent bg-transparent hover:bg-bg-surface-muted/50'
                    }`}
                >
                  <div className="space-y-1">
                    <p className="font-mono text-[9px] text-text-secondary font-bold uppercase">{leader.role}</p>
                    <h4 className="font-display font-bold text-text-primary text-md">{leader.name}</h4>
                  </div>
                  <ChevronRight className={`h-4.5 w-4.5 transition-transform duration-300 ${isSelected ? 'translate-x-1 text-btn-primary' : 'text-text-secondary'
                    }`} />
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Board Portrait & Bio card */}
          <div className="lg:col-span-8 bg-bg-surface border border-border-subtle rounded-3xl p-8 sm:p-10 shadow-lg flex flex-col justify-between space-y-8 relative">
            <div className="absolute top-0 right-0 w-36 h-36 bg-bg-surface-muted rounded-full blur-xl pointer-events-none" />

            <div className="flex flex-col sm:flex-row items-start justify-between gap-6 pb-6 border-b border-border-subtle relative z-10">
              <div className="space-y-3 text-left">
                <span className="font-mono text-[9px] bg-btn-primary/10 text-text-primary px-2.5 py-1 rounded font-bold uppercase tracking-wider">
                  {LEADERSHIP_DATA[selectedLeaderIdx].role}
                </span>
                <h3 className="font-display font-bold text-text-primary text-2xl sm:text-3xl leading-none pt-1">
                  {LEADERSHIP_DATA[selectedLeaderIdx].name}
                </h3>
                <p className="text-text-secondary text-xs sm:text-sm leading-relaxed font-sans pt-1">
                  "{LEADERSHIP_DATA[selectedLeaderIdx].bio}"
                </p>
              </div>

              {/* Monochromatic Profile Silhouette */}
              <div className="h-24 w-24 rounded-2xl bg-bg-surface-muted flex items-end justify-center overflow-hidden shrink-0 border border-border-subtle shadow-inner">
                <span className="text-text-primary font-display text-4xl font-bold uppercase select-none opacity-40 -translate-y-1">
                  {LEADERSHIP_DATA[selectedLeaderIdx].name.charAt(0)}
                </span>
              </div>
            </div>

            {/* Core focus strengths log */}
            <div className="space-y-3 text-left relative z-10">
              <span className="font-mono text-[9px] text-text-secondary font-bold tracking-wider block uppercase">WHAT THEY HELP WITH</span>
              <div className="flex flex-wrap gap-2.5">
                {LEADERSHIP_DATA[selectedLeaderIdx].strengths.map((str, idx) => (
                  <span
                    key={idx}
                    className="flex items-center space-x-1.5 px-3.5 py-1.5 bg-bg-surface-muted border border-border-subtle rounded-xl text-[10px] font-mono text-text-secondary font-semibold"
                  >
                    <UserCheck className="h-3 w-3 text-btn-primary" />
                    <span>{str}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 text-left relative z-10">
              <button
                onClick={() => onPageChange('support')}
                className="bg-btn-primary hover:opacity-90 text-text-on-primary py-3.5 px-6 rounded-xl text-xs font-mono font-bold tracking-wider cursor-pointer flex items-center space-x-2 w-fit transition-all shadow min-h-[44px] active:scale-[0.98]"
              >
                <span>Get Help & Ask Questions</span>
                <ArrowRight className="h-4 w-4 text-text-on-primary/70" />
              </button>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
